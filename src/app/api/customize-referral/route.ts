import { NextRequest, NextResponse } from "next/server";
import { getModel, generateWithRetry } from "@/lib/gemini";
import { checksum, getCached, setCached } from "@/lib/cache";
import { selectContext } from "@/lib/knowledge";
import { AI_RULES, BOOKING_RULE } from "@/lib/profile-knowledge";
import { skills } from "@/lib/data";

async function extractTextFromFile(file: File): Promise<string> {
  const buffer = await file.arrayBuffer();
  const bytes = new Uint8Array(buffer);

  if (file.type === "text/plain" || file.name.endsWith(".txt")) {
    return new TextDecoder().decode(bytes);
  }

  const model = getModel("gemini-2.5-flash");
  const base64 = Buffer.from(bytes).toString("base64");
  const result = await model.generateContent([
    { inlineData: { data: base64, mimeType: file.type || "application/pdf" } },
    "Extract all text from this document. Return only the raw text.",
  ]);
  return result.response.text();
}

export async function POST(req: NextRequest) {
  const contentType = req.headers.get("content-type") || "";

  let jobTitle = "";
  let jobDescription = "";

  if (contentType.includes("multipart/form-data")) {
    const formData = await req.formData();
    jobTitle = (formData.get("jobTitle") as string) || "";
    const jdText = (formData.get("jobDescription") as string) || "";
    const file = formData.get("file") as File | null;
    jobDescription = file ? await extractTextFromFile(file) : jdText;
  } else {
    const body = await req.json();
    jobTitle = body.jobTitle || "";
    jobDescription = body.jobDescription || "";
  }

  if (!jobTitle && !jobDescription) {
    return NextResponse.json({ error: "Job title or description is required" }, { status: 400 });
  }

  const cacheKey = `refer:${checksum(jobTitle, jobDescription)}`;
  const cached = await getCached(cacheKey);
  if (cached) return NextResponse.json(cached);

  // Preflight: highlight the parts of Samuel's documents that matter for this role.
  const { context: ragContext } = await selectContext([jobTitle, jobDescription].filter(Boolean).join("\n\n"), {
    task: "Write a referral kit for Samuel tailored to this role: pitch, strengths, achievements, relevant experience and skills.",
    breadth: "broad",
  });

  const roleContext = jobDescription
    ? `Job Description:\n${jobDescription}`
    : `Target Job Title: ${jobTitle}`;

  const model = getModel("gemini-2.5-flash");

  const prompt = `You are helping someone refer Samuel Abolo for a specific role. Generate a customized referral kit tailored to this specific position.

${AI_RULES}
${BOOKING_RULE}

${ragContext}

TARGET ROLE CONTEXT:
${roleContext}

Generate a customized referral kit in JSON format (return ONLY valid JSON, no markdown):
{
  "inferredRole": "<what role/title you inferred from the context>",
  "elevatorPitch": "<3-4 sentence elevator pitch tailored specifically to this role - mention Sam's most relevant achievements>",
  "keyStrengths": [
    "<use **bold** for key technologies, metrics, or achievements. One tight sentence most relevant to this role with specific evidence.>",
    "<strength 2>",
    "<strength 3>",
    "<strength 4>",
    "<strength 5>"
  ],
  "whyNow": "<1-2 sentences on why Sam is an especially timely hire for this type of role. End with the booking link.>",
  "topAchievements": [
    { "achievement": "<specific quantified achievement>", "relevance": "<why it matters for this role>" }
  ],
  "suggestedSubject": "<suggested email subject line for the referral>",
  "relevantExperience": [
    {
      "company": "<company name from Samuel's background>",
      "role": "<exact role title>",
      "period": "<period>",
      "highlights": [
        "<action verb + what was built + tech used + quantified result. No clause explaining relevance to the role. No 'directly,' 'crucial for,' 'demonstrating,' 'precisely aligning.' No em dashes.>",
        "<bullet 2, same format>",
        "<bullet 3>"
      ]
    }
  ],
  "relevantSkills": [
    {
      "category": "<must be exactly one of: ${skills.map((s) => s.category).join(", ")}>",
      "items": ["<most relevant skills from that category for this role>"]
    }
  ]
}

For relevantExperience: select 2-3 roles most relevant to the target role with highlights tailored to demonstrate fit.
For relevantSkills: select 3-4 categories most relevant to the target role with only the pertinent skills within each.`;

  try {
    const text = await generateWithRetry(model, prompt, { json: true });
    const result = JSON.parse(text);
    await setCached(cacheKey, result);
    return NextResponse.json(result);
  } catch (error) {
    console.error("Gemini error:", error);
    return NextResponse.json({ error: "Customization failed. Please try again." }, { status: 500 });
  }
}
