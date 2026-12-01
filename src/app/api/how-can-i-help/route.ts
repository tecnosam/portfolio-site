import { NextRequest, NextResponse } from "next/server";
import { getModel, generateWithRetry } from "@/lib/gemini";
import { checksum, getCached, setCached } from "@/lib/cache";
import { selectContext } from "@/lib/knowledge";
import { AI_RULES, BOOKING_RULE } from "@/lib/profile-knowledge";

export async function POST(req: NextRequest) {
  const { businessInfo } = await req.json();

  if (!businessInfo?.trim()) {
    return NextResponse.json({ error: "Business information is required" }, { status: 400 });
  }

  const cacheKey = `help:${checksum(businessInfo)}`;
  const cached = await getCached(cacheKey);
  if (cached) return NextResponse.json(cached);

  // Preflight: highlight the parts of Samuel's documents relevant to this business.
  const { context: profileContext } = await selectContext(businessInfo, {
    task: "Explain specifically how Samuel could help this business: quick wins, strategic work, tech recommendations and engagement models.",
    breadth: "broad",
  });

  const model = getModel("gemini-2.5-flash");

  const prompt = `You are Samuel Abolo, an AI Platform Engineer. A business has shared their context with you. Generate a detailed, specific, and genuinely useful analysis of how YOU (Samuel) can help their business.

${AI_RULES}
${BOOKING_RULE}

${profileContext}

BUSINESS INFORMATION SHARED:
${businessInfo}

Generate a compelling analysis in JSON format (return ONLY valid JSON, no markdown):
{
  "headline": "<catchy one-liner about how Sam can help this specific business>",
  "summary": "<2-3 sentences: the core value Sam brings to this business specifically>",
  "immediateWins": [
    {
      "area": "<specific area>",
      "problem": "<problem you identified in their business>",
      "solution": "<specific thing Sam would do>",
      "impact": "<expected outcome. Only cite Samuel's past numbers from the excerpts; do not promise specific numbers for this business>",
      "timeframe": "<how quickly this could be delivered>"
    }
  ],
  "strategicValue": [
    {
      "initiative": "<strategic initiative>",
      "description": "<what Sam would build or design>",
      "whySam": "<why Sam specifically is positioned to do this>",
      "outcome": "<business outcome>"
    }
  ],
  "techRecommendations": [
    {
      "current": "<what they likely have or are doing>",
      "recommended": "<what Sam would recommend>",
      "reasoning": "<why this is better for their situation>"
    }
  ],
  "engagementModels": [
    { "type": "<Full-time / Contract / Advisory>", "description": "<what this would look like>", "bestFor": "<when this model makes sense>" }
  ],
  "callToAction": "<specific next step Sam recommends for this business, ending with the booking link>"
}`;

  try {
    const text = await generateWithRetry(model, prompt, { json: true });
    const analysis = JSON.parse(text);
    await setCached(cacheKey, analysis);
    return NextResponse.json(analysis);
  } catch (error) {
    console.error("Gemini error:", error);
    return NextResponse.json({ error: "Analysis failed. Please try again." }, { status: 500 });
  }
}
