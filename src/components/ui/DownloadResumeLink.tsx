"use client";

import { track } from "@vercel/analytics/react";
import { FileText, ExternalLink } from "lucide-react";
import { profile } from "@/lib/data";

type Props = {
  source: string;
  variant?: "outline" | "primary" | "link";
  children?: React.ReactNode;
};

// A direct link to the resume PDF in /public, generated from src/lib/data.ts by `npm run resume`.
export default function DownloadResumeLink({ source, variant = "outline", children }: Props) {
  const cls =
    variant === "primary"
      ? "btn btn-primary w-full gap-2"
      : variant === "link"
      ? "btn btn-outline btn-sm gap-2"
      : "btn btn-outline gap-2";

  return (
    <a
      href={profile.resumeUrl}
      download="Samuel_Abolo_Resume.pdf"
      onClick={() => track("resume_downloaded", { source })}
      className={cls}
    >
      {variant === "link" ? <ExternalLink size={14} /> : <FileText size={16} />}
      {children ?? "Download resume (PDF)"}
    </a>
  );
}
