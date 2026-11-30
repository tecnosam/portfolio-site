// Case studies. Every fact here comes from src/lib/data.ts; nothing is added beyond it.

import { metrics, metricText } from "@/lib/data";

export type CaseSection = { heading: string; paragraphs?: string[]; points?: { title?: string; text: string }[] };

export type CaseStudy = {
  slug: string;
  eyebrow: string;
  title: string;
  shortTitle: string;
  summary: string; // plain language, for the 20 second reader
  role: string;
  period: string;
  stack: string[];
  atAGlance: { value: string; label: string }[];
  sections: CaseSection[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "boostr-agent-platform",
    eyebrow: "Case study · Boostr, via Zazmic Inc",
    title: "Building an AI agent platform from zero at Boostr",
    shortTitle: "Boostr agent platform",
    summary:
      "Boostr had an AI strategy and no agent platform. I helped build one from zero on Google Cloud. It now runs 4 production agents: I built 2 of them, and the other 2 reuse the patterns I set.",
    role: "Senior Software Engineer, Agentic AI Platform",
    period: "Nov 2025 to Present",
    stack: ["Google ADK", "Vertex AI", "Gemini", "pgvector", "Cloud Functions", "Pub/Sub"],
    atAGlance: [
      { value: "4", label: "production agents on the platform, 2 built by me" },
      { value: "Week 1", label: "first production feature shipped" },
      { value: "~2 months", label: "from joining to a CES 2026 demo" },
    ],
    sections: [
      {
        heading: "The problem",
        paragraphs: [
          "Boostr wanted AI agents that do real ad operations work: taking a request that arrives by email and turning it into live changes in AdsWizz and Google Ad Manager. There was no agent platform to build on, and the work had to be safe enough to touch live ad accounts and sellable to more than one client.",
        ],
      },
      {
        heading: "What I built",
        points: [
          { title: "Media Buying agent", text: "A decisioning agent shipped in time for a CES 2026 demo, about 2 months after I joined. Multi-agent pipelines on Vertex AI and Gemini, with tool calling and pgvector RAG." },
          { title: "Trafficking Agent", text: "I am the main engineer. It automates ad trafficking from an email request to live AdsWizz and Google Ad Manager changes. Gemini plans the changes and validated code executes them." },
          { title: "Shared patterns", text: "The patterns from these 2 agents were reused by the other 2 production agents on the platform." },
        ],
      },
      {
        heading: "Key decisions",
        points: [
          {
            title: "A validated planner instead of a free-writing LLM",
            text: "The model plans; validated code writes. I am leading the migration of the revision path to a Google ADK workflow graph with a read-only, validated LLM planner. This removes LLM-invented values from production writes, and it is verified by zero-regression parity tests on live ad accounts.",
          },
          {
            title: "An event-driven pipeline",
            text: "I wrote the event-driven architecture design doc for the chief architect, then built it on Cloud Functions and Pub/Sub with retries and dead-letter queues.",
          },
          {
            title: "Multi-tenancy from the design up",
            text: "I designed and shipped multi-tenancy so the agent could be sold to multiple clients, with per-tenant secrets and versioned config. I led the technical and security review of that design.",
          },
        ],
      },
      {
        heading: "Results",
        points: [
          { text: "An AI agent platform established from zero, with 4 production agents." },
          { text: "The Media Buying agent shipped in time for the CES 2026 demo." },
          { text: "A multi-tenant agent that can be sold to more than one client." },
          { text: "Production writes moving to a validated planner, checked by zero-regression parity tests on live ad accounts." },
        ],
      },
      {
        heading: "Beyond the code",
        paragraphs: [
          "I interview candidates for a Senior Backend / Platform Engineer role and mentor a junior engineer on the project.",
        ],
      },
    ],
  },
  {
    slug: "tripadvisor-ml-platform",
    eyebrow: "Case study · Tripadvisor, via Zazmic Inc",
    title: "Making ML faster and cheaper to ship at Tripadvisor",
    shortTitle: "Tripadvisor ML platform",
    summary:
      "On Tripadvisor's AI Platforms Engineering team, I made AI responses come back in about a minute instead of 15 minutes, and cut the time to put a new ML service live from 2 weeks to under 30 minutes.",
    role: "Software Engineer II, AI Platforms Engineering",
    period: "Oct 2024 to Nov 2025",
    stack: ["FastAPI", "EKS", "Ray Serve", "Anyscale", "Snowflake", "Terraform", "GitHub Actions"],
    atAGlance: [
      { value: metrics.latency.lead, label: metrics.latency.rest },
      { value: metrics.deploy.lead, label: metrics.deploy.rest },
      { value: metrics.pipeline.lead, label: metrics.pipeline.rest },
    ],
    sections: [
      {
        heading: "The problem",
        paragraphs: [
          "Machine learning work was slow at every step that mattered to the business: a generative AI service took a median of 15 minutes to respond, a new ML service took 2 weeks to deploy, and pipeline queries ran for hours.",
        ],
      },
      {
        heading: "What I did",
        points: [
          { title: metricText(metrics.latency), text: "Median 15 minutes to about 62 seconds, by refactoring a generative AI OCR service on FastAPI and EKS." },
          { title: metricText(metrics.deploy), text: "99.5% less time, with an internal CI/CD and infrastructure automation platform built on GitHub Actions and Terraform." },
          { title: metricText(metrics.pipeline), text: "By migrating ML pipelines and the offline feature store from Spark on EKS (Kubeflow) to Snowflake and Ray on Anyscale." },
          { title: "A shared model-serving platform", text: "I architected a Ray Serve platform shared across business verticals, with Prometheus, Grafana and Loki observability." },
        ],
      },
      {
        heading: "Why it matters",
        paragraphs: [
          "Each of these removes waiting from the loop between an ML idea and a working product. Faster responses help the people using the service, faster deploys help the teams shipping models, and a shared serving platform means each vertical does not rebuild the same thing.",
        ],
      },
    ],
  },
];

export const getCaseStudy = (slug: string) => caseStudies.find((c) => c.slug === slug);
