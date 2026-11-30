import { NextRequest, NextResponse } from "next/server";
import { appendRow } from "@/lib/sheets";

export async function POST(req: NextRequest) {
  const { jobDescription, inferredRole, fitScore, verdict } = await req.json();

  try {
    const id = await appendRow("jd_submissions", {
      job_description: jobDescription ?? "",
      inferred_role: inferredRole ?? "",
      fit_score: fitScore ?? 0,
      verdict: verdict ?? "",
    });
    return NextResponse.json({ id });
  } catch (error) {
    console.error("JD submission save error:", error);
    return NextResponse.json({ error: "Failed to save submission" }, { status: 500 });
  }
}
