/**
 * Regenerates public/Samuel_Abolo_Personal_Profile.pdf from structured content.
 * Run with: npx tsx scripts/generate-personal-profile.ts
 */
import path from "path";
import { createRequire } from "module";
import { personalProfile as sections } from "../src/content/knowledge/personal-profile";

const jspdf = createRequire(path.join(process.cwd(), "__dummy__"))("jspdf");
const { jsPDF } = jspdf;

function generate() {
  const doc = new jsPDF({ unit: "mm", format: "a4" });

  const PW = 210, PH = 297;
  const ML = 18, MR = 18, MT = 16, MB = 16;
  const CW = PW - ML - MR;
  let y = MT;

  const C_PRIMARY:  [number,number,number] = [79, 43, 188];
  const C_DARK:     [number,number,number] = [15, 23, 42];
  const C_MID:      [number,number,number] = [71, 85, 105];
  const C_LIGHT:    [number,number,number] = [100, 116, 139];
  const C_SUBTLE:   [number,number,number] = [226, 232, 240];
  const C_BODY:     [number,number,number] = [51, 65, 85];

  const need = (h: number) => {
    if (y + h > PH - MB) { doc.addPage(); y = MT; }
  };

  const wrap = (text: string, indent = 0, size = 9, color = C_BODY, leading = 5): void => {
    const lines: string[] = doc.splitTextToSize(text, CW - indent);
    need(lines.length * leading);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(size);
    doc.setTextColor(...color);
    doc.text(lines, ML + indent, y);
    y += lines.length * leading;
  };

  // ── Header ────────────────────────────────────────
  doc.setFont("helvetica", "bold");
  doc.setFontSize(26);
  doc.setTextColor(...C_DARK);
  doc.text("Samuel Abolo", ML, y);
  y += 2;
  doc.setDrawColor(...C_PRIMARY);
  doc.setLineWidth(1.8);
  doc.line(ML, y + 1, PW - MR, y + 1);
  y += 6;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10.5);
  doc.setTextColor(...C_MID);
  doc.text("Personal Profile", ML, y);
  y += 5;

  doc.setFontSize(8.5);
  doc.setTextColor(...C_LIGHT);
  doc.text("Lagos, Nigeria  ·  ikabolo59@gmail.com  ·  +234 706 379 6022", ML, y);
  y += 4.5;
  doc.text("github.com/tecnosam  ·  linkedin.com/in/samuel-abolo-24431a176", ML, y);
  y += 9;

  // ── Sections ──────────────────────────────────────
  for (const sec of sections) {
    if (sec.heading) {
      need(14);
      doc.setFillColor(...C_PRIMARY);
      doc.rect(ML, y, 2, 5.5, "F");
      doc.setFont("helvetica", "bold");
      doc.setFontSize(8);
      doc.setTextColor(...C_PRIMARY);
      doc.text(sec.heading, ML + 4, y + 4);
      y += 5.5;
      doc.setDrawColor(...C_SUBTLE);
      doc.setLineWidth(0.2);
      doc.line(ML + 4, y + 0.5, PW - MR, y + 0.5);
      y += 5;
    }

    // Render paragraph by paragraph so blank-line separators work
    const paragraphs = sec.body.split("\n\n").map((p) => p.trim()).filter(Boolean);
    for (const para of paragraphs) {
      wrap(para);
      y += 2;
    }
    y += 3;
  }

  // ── Footer ────────────────────────────────────────
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const total: number = (doc.internal as any).getNumberOfPages();
  for (let p = 1; p <= total; p++) {
    doc.setPage(p);
    doc.setFont("helvetica", "italic");
    doc.setFontSize(7);
    doc.setTextColor(...C_SUBTLE);
    doc.text("samuelabolo.dev", PW / 2, PH - 7, { align: "center" });
  }

  const outPath = path.join(process.cwd(), "public", "Samuel_Abolo_Personal_Profile.pdf");
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const fs = createRequire(path.join(process.cwd(), "__dummy__"))("fs") as any;
  fs.writeFileSync(outPath, Buffer.from(doc.output("arraybuffer")));
  console.log("Written:", outPath);
}

generate();
