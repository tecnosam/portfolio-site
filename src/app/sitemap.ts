import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/data";
import { caseStudies } from "@/lib/case-studies";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/open-source", "/contact", "/ask-sam", "/jd-analyzer", "/refer-me", "/how-can-i-help", "/blog"];
  return [
    ...pages.map((p) => ({ url: `${siteUrl}${p}`, priority: p === "" ? 1 : 0.6 })),
    ...caseStudies.map((c) => ({ url: `${siteUrl}/work/${c.slug}`, priority: 0.8 })),
  ];
}
