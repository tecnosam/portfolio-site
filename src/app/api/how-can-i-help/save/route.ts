import { NextRequest, NextResponse } from "next/server";
import { appendRow } from "@/lib/sheets";

export async function POST(req: NextRequest) {
  const { businessInfo, analysis } = await req.json();

  if (!businessInfo || !analysis) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  try {
    const id = await appendRow("help_inquiries", {
      business_info: businessInfo,
      headline: (analysis as { headline?: string }).headline ?? "",
      analysis,
    });
    return NextResponse.json({ id });
  } catch (error) {
    console.error("Help inquiry save error:", error);
    return NextResponse.json({ error: "Failed to save inquiry" }, { status: 500 });
  }
}
