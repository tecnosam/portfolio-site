// Shared by the navbar, the footer and the home page.
// Gallery and Communities are hidden until they have real content. Blog lives in the footer
// until it has at least three posts Samuel wrote himself.

export const navLinks = [
  { href: "/#work", label: "Work" },
  { href: "/#experience", label: "Experience" },
  { href: "/open-source", label: "Open source" },
  { href: "/contact", label: "Contact" },
];

export const footerLinks = [
  { href: "/work/boostr-agent-platform", label: "Boostr case study" },
  { href: "/work/tripadvisor-ml-platform", label: "Tripadvisor case study" },
  { href: "/open-source", label: "Open source" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

// Ordered for the readers who use them most: non-technical visitors first, then recruiters.
export const aiTools = [
  {
    href: "/ask-sam",
    title: "Ask About Sam",
    audience: "For anyone",
    desc: "Ask a question in plain words and get a straight answer about what I have built and what I am looking for.",
  },
  {
    href: "/jd-analyzer",
    title: "JD Analyzer",
    audience: "For recruiters",
    desc: "Paste or upload a job description. Get a fit score from 1 to 100, strengths, gaps and a resume tailored to that role.",
  },
  {
    href: "/refer-me",
    title: "Refer Me",
    audience: "For referrers",
    desc: "Enter a role or upload a JD and get a referral kit: a tailored pitch, key strengths and achievements.",
  },
  {
    href: "/how-can-i-help",
    title: "How Can I Help?",
    audience: "For founders",
    desc: "Share your business context and stack. Get a specific, honest view of where I would add value.",
  },
];
