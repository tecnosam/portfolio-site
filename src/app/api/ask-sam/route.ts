import { NextRequest, NextResponse } from "next/server";
import { getModel, generateWithRetry } from "@/lib/gemini";
import { selectContext } from "@/lib/knowledge";
import { checkGlobalRateLimit } from "@/lib/rate-limit";
import { AI_RULES } from "@/lib/profile-knowledge";

export type Recommendation = {
  feature: "jd-analyzer" | "how-can-i-help" | "refer-me";
  reason: string;
};

export type AskSamAPIResponse = {
  response: string;
  uncertain: boolean;
  hiring: boolean;
  recommendations: Recommendation[];
};

type HistoryItem = { role: string; content: string };

// ── Main handler ──────────────────────────────────────────────────────────────
export async function POST(req: NextRequest) {
  const { message, history } = await req.json();

  if (!message?.trim()) {
    return NextResponse.json({ error: "Message is required" }, { status: 400 });
  }

  // ── Global rate limit (Supabase, no PII) ─────────────────────────────────
  try {
    const result = await checkGlobalRateLimit();
    if (!result.allowed) {
      return NextResponse.json({ rateLimited: true }, { status: 429 });
    }
  } catch (err) {
    console.error("Rate limit check error:", err);
  }

  const historyItems: HistoryItem[] = history ?? [];
  const model = getModel("gemini-2.5-flash");

  // Step 1: preflight. Highlight the parts of Samuel's documents this question needs.
  const recent = historyItems.slice(-4).map((h) => `${h.role}: ${h.content}`).join("\n");
  const { context } = await selectContext(recent ? `${recent}\nuser: ${message}` : message, {
    task: "Answer the visitor's latest question about Samuel in 2 to 4 conversational sentences.",
  });

  // Step 2: main response, grounded only in the highlighted excerpts
  const systemPrompt = `You are an AI assistant on Samuel Abolo's personal website. You know Samuel well and answer questions about him in third person: "He", "Sam", "Samuel". You speak warmly and knowledgeably, like a close colleague who has worked alongside him.

${AI_RULES}

${context}


Conversation so far:
${historyItems.map((h) => `${h.role}: ${h.content}`).join("\n") || "None"}

Question: ${message}

Respond with a JSON object in EXACTLY this format:
{
  "response": "<your answer: third person only, never 'I' or 'me', conversational, 2-4 sentences.>",
  "hiring": <true if the visitor seems to be hiring or has a role, project or opportunity for Sam (recruiter, hiring manager, founder, client)>,
  "uncertain": <true if you genuinely don't have confident specific information, or if this is better answered directly by Samuel, e.g. salary expectations, personal future plans, specific opinions he hasn't publicly shared>,
  "recommendations": [<zero, one, or two recommendation objects, only include if genuinely relevant>]
}

Recommendation object format: { "feature": "<feature-id>", "reason": "<one short sentence why this is relevant>" }

Feature IDs and when to recommend them:
- "jd-analyzer": user is asking about fit for a specific role, whether Sam matches a job, or how he'd do in an interview
- "how-can-i-help": user describes a business or technical problem and wonders if/how Sam could help solve it
- "refer-me": user wants to refer Sam to someone, needs referral content, or is asking about how to introduce him

Rules:
- Always refer to Samuel in third person: "He", "Sam", "Samuel", never "I" or "me"
- Be conversational and direct. No bullet-point essays.
- If asked how many years of experience Samuel has, answer with exactly: "Shipping software since 2018" and "5+ years building ML and AI systems".
- Never use em dashes or en dashes.
- Never include links, URLs, email addresses or phone numbers in "response". When the visitor is hiring, say Samuel would be glad to talk and that they can reach him through the contact option below; the page shows it.
- Never say "the provided details mention" or "based on the document"
- Don't oversell: his real track record is strong enough
- CRITICAL: Never state personal details (hobbies, interests, personality traits, lifestyle) that are not explicitly present in the excerpts above. If asked about something personal that isn't in the context, set uncertain: true and say so honestly rather than guessing or inferring.`;

  try {
    const raw = await generateWithRetry(model, systemPrompt, { json: true });
    const parsed: AskSamAPIResponse = JSON.parse(raw);
    // Safety net: the contact card replaces links, so drop any the model still writes.
    parsed.response = (parsed.response ?? "")
      .replace(/\[([^\]]+)\]\((?:mailto:|https?:)[^)]*\)/g, "$1")
      .replace(/:?\s*(?:mailto:|https?:\/\/)\S+/g, "")
      .replace(/\s+([.,])/g, "$1")
      .trim();
    parsed.hiring = Boolean(parsed.hiring);
    return NextResponse.json(parsed);
  } catch (error) {
    const isRateLimit =
      error instanceof Error &&
      (error.message.includes("429") ||
        error.message.includes("Resource has been exhausted") ||
        error.message.includes("quota"));
    if (isRateLimit) {
      return NextResponse.json({ rateLimited: true }, { status: 429 });
    }
    console.error("Gemini error:", error);
    return NextResponse.json({ error: "Failed to get response. Please try again." }, { status: 500 });
  }
}
