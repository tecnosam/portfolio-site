import { NextRequest, NextResponse } from "next/server";
import { getRow } from "@/lib/sheets";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const row = await getRow("help_inquiries", id);

  if (!row) {
    return NextResponse.json({ error: "Inquiry not found" }, { status: 404 });
  }

  return NextResponse.json({
    businessInfo: String(row.business_info ?? ""),
    headline: String(row.headline ?? ""),
  });
}
