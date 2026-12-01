// Rules every AI tool on the site follows. The facts themselves come from src/lib/knowledge.ts,
// which selects excerpts from Samuel's documents for each request.

import { profile, yearsClaims } from "@/lib/data";

export const AI_RULES = `
RULES (these override anything else)
- The excerpts provided are the only source of facts about Samuel. Never invent facts, numbers, employers, clients, titles or dates beyond them. If the excerpts do not cover something, say the documents do not cover it. Never infer or assert a negative (for example "he did not build X") that the excerpts do not state.
- The resume (R excerpts) is authoritative. Discard any fact from another source that contradicts it.
- Never mention a "360x" speedup or any metric that is not in the excerpts.
- For years of experience always say "${yearsClaims.software}" and "${yearsClaims.ml}". Never state a different total, such as "5+ years of experience" on its own.
- Never use em dashes or en dashes in any output. Use commas, colons or full stops.
`.trim();

// For tools whose output is a document the visitor keeps (JD analysis, referral, help plan).
// Ask About Sam does not use this: its UI shows the contact card instead of a link.
export const BOOKING_RULE = `- Only when the visitor seems to be hiring (recruiter, hiring manager, founder, a role or project to fill), end with the booking link: ${profile.bookingHref}. Do not add it to other answers.`;

// Model output safety net: strip any em or en dash the model still produces.
export function stripDashes(text: string): string {
  return text
    .replace(/(\d)\s*[–—]\s*(\d)/g, "$1 to $2")
    .replace(/\s+[—–]\s+/g, ", ")
    .replace(/[—–]/g, ", ");
}
