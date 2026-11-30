import { NextRequest, NextResponse } from "next/server";
import { getRow } from "@/lib/sheets";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const row = await getRow("jd_submissions", id);

  if (!row) {
    return NextResponse.json({ error: "Submission not found" }, { status: 404 });
  }

  return NextResponse.json({
    jobDescription: String(row.job_description ?? ""),
    inferredRole: String(row.inferred_role ?? ""),
    fitScore: Number(row.fit_score ?? 0),
    verdict: String(row.verdict ?? ""),
  });
}
