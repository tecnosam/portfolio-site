// Retrieval without a vector store. The documents are small, so every request sends all passages
// plus the visitor's input to a preflight model call. The preflight copies out the exact spans that
// matter, we check each span really exists in its passage, and those highlights become the context
// for the main prompt.

import { createHash } from "crypto";
import { getModel, generateWithRetry } from "@/lib/gemini";
import { googleSweResume } from "@/content/knowledge/google-swe-resume";
import { personalProfile } from "@/content/knowledge/personal-profile";
import { stripDashes } from "@/lib/profile-knowledge";
import {
  profile,
  yearsClaims,
  experience,
  earlierWork,
  ventures,
  projects,
  leadership,
  skills,
  education,
  certifications,
} from "@/lib/data";

type Source = "resume" | "site" | "personal";
export type Passage = { id: string; source: Source; label?: string; text: string };

const SOURCE_NAME: Record<Source, string> = {
  resume: "Resume (authoritative)",
  site: "Website profile",
  personal: "Personal profile",
};

// ── Documents ────────────────────────────────────────────────────────────────

const resumePassages: Passage[] = googleSweResume.map((l, i) => ({ id: `R${i + 1}`, source: "resume", ...l }));

function siteLines(): { label?: string; text: string }[] {
  const lines: { label?: string; text: string }[] = [
    { label: "Identity", text: `${profile.name}, ${profile.title} (${profile.role}). Based in ${profile.location}, currently working from ${profile.workingFrom}. Remote-native, open to relocation.` },
    { label: "Availability", text: `${profile.availability}. Book a 30 minute call: ${profile.bookingHref}` },
    { label: "Contact", text: `Email ${profile.email}. LinkedIn ${profile.socials.linkedin}. GitHub ${profile.socials.github}. X ${profile.socials.twitter}.` },
    { label: "Years of experience", text: `${yearsClaims.software} (freelance and contract first, then full-time roles). ${yearsClaims.ml} (ML in production since 2019).` },
  ];
  for (const r of experience) {
    const label = `${r.employer ? `${r.employer}, client ${r.client}` : r.company}. ${r.role}${r.contract ? " (Contract)" : ""}, ${r.period}`;
    for (const h of r.highlights) lines.push({ label, text: h });
  }
  for (const e of earlierWork.items) lines.push({ label: earlierWork.title, text: e.year ? `${e.year}: ${e.text}` : e.text });
  for (const v of ventures) lines.push({ label: `Founder work (part-time). ${v.name}, ${v.role}, ${v.period}`, text: v.description });
  for (const p of projects) lines.push({ label: `Open source: ${p.name} (${p.tags.join(", ")})`, text: `${p.description}${p.badge ? ` ${p.badge}.` : ""} ${p.demoHref ?? p.href}` });
  for (const l of leadership) lines.push({ label: `Leadership: ${l.title}`, text: l.text });
  for (const s of skills) lines.push({ label: `Skills: ${s.category}`, text: s.items.join(", ") });
  lines.push({ label: "Education", text: education.map((e) => `${e.degree}, ${e.institution}, ${e.period}`).join("; ") });
  lines.push({ label: "Certifications", text: certifications.join("; ") });
  return lines;
}

const sitePassages: Passage[] = siteLines().map((l, i) => ({ id: `S${i + 1}`, source: "site", ...l }));

const personalPassages: Passage[] = personalProfile
  .flatMap((sec) =>
    sec.body
      .split("\n\n")
      .map((t) => t.trim())
      .filter(Boolean)
      .map((text) => ({ label: sec.heading ? titleCase(sec.heading) : "About", text: stripDashes(text) })),
  )
  .map((l, i) => ({ id: `P${i + 1}`, source: "personal" as const, ...l }));

export const PASSAGES: Passage[] = [...resumePassages, ...sitePassages, ...personalPassages];
const byId = new Map(PASSAGES.map((p) => [p.id, p]));

// Changes whenever any document changes, so cached AI answers built on old facts are dropped.
export const KNOWLEDGE_VERSION = createHash("sha256")
  .update(PASSAGES.map((p) => `${p.id}|${p.label ?? ""}|${p.text}`).join("\n"))
  .digest("hex")
  .slice(0, 12);

// ── Preflight ────────────────────────────────────────────────────────────────

export type Highlight = { id: string; quote: string };
export type Breadth = "focused" | "broad";

const passageList = PASSAGES.map((p) => `[${p.id}] ${p.label ? `${p.label}: ` : ""}${p.text}`).join("\n");

function preflightPrompt(task: string, input: string, breadth: Breadth) {
  return `You are the retrieval step for an assistant that answers questions about Samuel Abolo.
Below are numbered passages from three documents:
- R passages: his resume. This is the authoritative source.
- S passages: his website profile.
- P passages: his personal profile (interests, background, how he works).

TASK THE NEXT STEP WILL PERFORM: ${task}

VISITOR INPUT:
"""
${input.slice(0, 8000)}
"""

Select the passages the next step needs to do the task well.
${breadth === "broad"
    ? "Be generous: include every role, metric, project, skill and credential that could be relevant, usually 12 to 35 passages."
    : "Be precise: include only what is needed, usually 2 to 10 passages. Return an empty list if nothing is relevant."}
For each selected passage, copy the relevant span word for word as "quote". The quote must be an exact substring of that passage's text (after the label). Never paraphrase or combine passages.
If an S or P passage contradicts an R passage, select only the R passage.

Respond with JSON only: {"highlights":[{"id":"R3","quote":"..."}]}

PASSAGES:
${passageList}`;
}

const norm = (s: string) => s.replace(/\s+/g, " ").trim().toLowerCase();

// Keep only highlights that point at a real passage; a quote that is not a verbatim span is
// replaced by the whole passage, so the model can never smuggle in invented text.
export function validateHighlights(raw: unknown): Highlight[] {
  const list = (raw as { highlights?: unknown })?.highlights;
  if (!Array.isArray(list)) return [];
  const out: Highlight[] = [];
  const seen = new Set<string>();
  for (const h of list) {
    const id = typeof h?.id === "string" ? h.id.trim().replace(/^\[|\]$/g, "") : "";
    const passage = byId.get(id);
    if (!passage) continue;
    const quote = typeof h?.quote === "string" ? h.quote.trim() : "";
    const verbatim = quote.length >= 12 && norm(passage.text).includes(norm(quote));
    const finalQuote = verbatim ? quote : passage.text;
    const key = `${id}|${norm(finalQuote)}`;
    if (seen.has(key)) continue;
    seen.add(key);
    out.push({ id, quote: finalQuote });
  }
  return out;
}

export function formatContext(highlights: Highlight[]): string {
  const lines = highlights.map(({ id, quote }) => {
    const p = byId.get(id)!;
    return `[${id}] (${SOURCE_NAME[p.source]})${p.label ? ` ${p.label}:` : ""} ${quote}`;
  });
  return `RELEVANT EXCERPTS FROM SAMUEL'S DOCUMENTS (selected for this request; R = resume, authoritative):\n${lines.join("\n")}`;
}

// The whole resume: the fallback when the preflight fails or finds nothing for a broad task.
const resumeFallback = (): Highlight[] => resumePassages.map((p) => ({ id: p.id, quote: p.text }));

export async function selectContext(
  input: string,
  { task, breadth = "focused" }: { task: string; breadth?: Breadth },
): Promise<{ context: string; highlights: Highlight[] }> {
  let highlights: Highlight[] = [];
  try {
    const raw = await generateWithRetry(getModel("gemini-2.5-flash"), preflightPrompt(task, input, breadth), {
      json: true,
      maxRetries: 2,
    });
    highlights = validateHighlights(JSON.parse(raw));
  } catch (err) {
    console.error("Preflight error, falling back to the full resume:", err);
    highlights = resumeFallback();
  }
  if (breadth === "broad" && highlights.length === 0) highlights = resumeFallback();
  return { context: highlights.length ? formatContext(highlights) : "RELEVANT EXCERPTS: none found for this request.", highlights };
}

function titleCase(s: string) {
  return s.toLowerCase().replace(/(^|[\s(&])([a-z])/g, (_, a, b) => a + b.toUpperCase());
}
