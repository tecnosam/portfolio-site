/**
 * Generates public/samuel-abolo-resume.pdf from src/lib/data.ts, so the resume and the site never disagree.
 * Run: npm run resume
 */
import path from "path";
import fs from "fs";
import { jsPDF } from "jspdf";
import {
  profile,
  yearsClaims,
  experience,
  earlierWork,
  ventures,
  projects,
  skills,
  education,
  certifications,
  siteUrl,
} from "../src/lib/data";

const doc = new jsPDF({ unit: "mm", format: "a4" });
const PW = 210, PH = 297, ML = 17, MR = 17, MT = 16, MB = 15;
const CW = PW - ML - MR;
let y = MT;

type RGB = [number, number, number];
const INK: RGB = [28, 25, 22];
const BODY: RGB = [55, 51, 46];
const MID: RGB = [100, 94, 86];
const ACCENT: RGB = [168, 66, 28];
const RULE: RGB = [215, 210, 202];

const need = (h: number) => {
  if (y + h > PH - MB) { doc.addPage(); y = MT; }
};

const text = (t: string, x: number, opts: { bold?: boolean; size?: number; color?: RGB; align?: "left" | "right" } = {}) => {
  doc.setFont("helvetica", opts.bold ? "bold" : "normal");
  doc.setFontSize(opts.size ?? 9.5);
  doc.setTextColor(...(opts.color ?? BODY));
  doc.text(t, x, y, { align: opts.align ?? "left" });
};

const wrap = (t: string, indent = 0, size = 9.3, color: RGB = BODY, leading = 4.4) => {
  doc.setFont("helvetica", "normal");
  doc.setFontSize(size);
  const lines = doc.splitTextToSize(t, CW - indent) as string[];
  need(lines.length * leading);
  doc.setTextColor(...color);
  doc.text(lines, ML + indent, y);
  y += lines.length * leading;
};

const bullet = (t: string) => {
  doc.setFontSize(9.3);
  const lines = doc.splitTextToSize(t, CW - 4) as string[];
  need(lines.length * 4.4);
  doc.setFillColor(...ACCENT);
  doc.circle(ML + 1, y - 1.2, 0.55, "F");
  wrap(t, 4);
  y += 0.8;
};

const section = (title: string) => {
  need(14);
  y += 3.5;
  text(title.toUpperCase(), ML, { bold: true, size: 8.5, color: ACCENT });
  y += 1.8;
  doc.setDrawColor(...RULE);
  doc.setLineWidth(0.3);
  doc.line(ML, y, PW - MR, y);
  y += 4.6;
};

// Header
text(profile.name, ML, { bold: true, size: 21, color: INK });
y += 6.5;
text(`${profile.title}  |  ${profile.role}`, ML, { size: 10.5, color: MID });
y += 5;
text(`${profile.locationLine.replace(/·/g, "|")}`, ML, { size: 8.8, color: MID });
y += 4.3;
text(
  [profile.email, siteUrl.replace("https://", ""), "linkedin.com/in/samuel-abolo-24431a176", "github.com/tecnosam"].join("  |  "),
  ML,
  { size: 8.8, color: MID },
);
y += 2;

section("Summary");
wrap(
  `I turn AI strategy into production AI platforms. I helped build Boostr's AI agent platform from zero on Google Cloud (Vertex AI, Gemini, Google ADK), and on Tripadvisor's AI Platforms Engineering team delivered 90% lower inference latency and took ML services from 2 weeks to under 30 minutes to deploy. ${yearsClaims.software}. ${yearsClaims.ml}.`,
);

section("Experience");
experience.forEach((r, i) => {
  need(16);
  const name = r.employer ? `${r.employer}  |  Client: ${r.client}${r.clientLocation ? ` (${r.clientLocation})` : ""}` : r.company;
  text(name, ML, { bold: true, size: 9.8, color: INK });
  text(r.period, PW - MR, { size: 8.8, color: MID, align: "right" });
  y += 4.6;
  text(`${r.role}${r.contract ? " (Contract)" : ""}${r.location ? `  |  ${r.location}` : ""}`, ML, { size: 9.2, color: MID });
  y += 4.8;
  r.highlights.forEach(bullet);
  if (i < experience.length - 1) y += 2;
});

y += 2;
need(10);
text(earlierWork.title, ML, { bold: true, size: 9.8, color: INK });
y += 4.8;
earlierWork.items.forEach((e) => bullet(e.year ? `${e.year}: ${e.text}` : e.text));

section("Founder work (part-time)");
ventures.forEach((v) => {
  need(12);
  text(`${v.name}  |  ${v.role}`, ML, { bold: true, size: 9.8, color: INK });
  text(v.period, PW - MR, { size: 8.8, color: MID, align: "right" });
  y += 4.6;
  wrap(v.description);
  y += 1.5;
});

section("Open source");
projects.forEach((p) => {
  need(10);
  text(`${p.name}  (${p.tags.join(", ")})`, ML, { bold: true, size: 9.5, color: INK });
  y += 4.4;
  wrap(`${p.description}${p.badge ? ` ${p.badge}.` : ""} ${p.href.replace("https://", "")}`);
  y += 1.2;
});

section("Skills");
skills.forEach((s) => {
  wrap(`${s.category}: ${s.items.join(", ")}`);
  y += 0.8;
});

section("Education and credentials");
education.forEach((e) => wrap(`${e.degree}, ${e.institution}, ${e.period}`));
certifications.forEach((c) => wrap(c));

const total = doc.getNumberOfPages();
for (let p = 1; p <= total; p++) {
  doc.setPage(p);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.5);
  doc.setTextColor(...MID);
  doc.text(`${siteUrl.replace("https://", "")}  |  page ${p} of ${total}`, PW / 2, PH - 7, { align: "center" });
}

const out = path.join(process.cwd(), "public", "samuel-abolo-resume.pdf");
fs.writeFileSync(out, Buffer.from(doc.output("arraybuffer")));
console.log("Written:", out, `(${total} page${total > 1 ? "s" : ""})`);
