// Single source of truth for every fact on the site, the resume PDF and the AI tools.
// Do not add a fact, number, title, client, date or outcome here that Samuel has not confirmed.
// Where anything here disagrees with src/content/knowledge/google-swe-resume.ts, the resume wins.
// Copy rules: no em or en dashes, outcome first, metric wording must come from `metrics`.

export const siteUrl = "https://samuelabolo.dev";

// Set NEXT_PUBLIC_BOOKING_URL to a Google Calendar appointment page or a Cal.com link.
// Until it is set, the booking CTA opens a pre-filled email instead of a broken link.
const BOOKING_URL = process.env.NEXT_PUBLIC_BOOKING_URL || "";

export const profile = {
  name: "Samuel Abolo",
  title: "AI Platform Engineer",
  role: "Senior Software Engineer, Agentic AI Platform",
  headline: "I turn AI strategy into production AI platforms.",
  subline:
    "Senior AI Platform Engineer. Built Boostr's agent platform from zero on Google Cloud. Previously cut AI latency 90% at Tripadvisor.",
  description:
    "I build production AI agent platforms on Google Cloud. Built Boostr's agent platform from zero; cut AI latency 90% at Tripadvisor.",
  location: "Lagos, Nigeria",
  workingFrom: "Nairobi, Kenya",
  locationLine: "Lagos / Nairobi · Remote · Open to relocation",
  openTo: "Open to relocation",
  availability: "Open to senior and staff roles and select advisory work",
  responseTime: "I usually reply within 48 hours.",
  email: "ikabolo59@gmail.com",
  // Private: only used by the admin application wizard, never rendered publicly.
  phone: "+234 706 379 6022",
  socials: {
    linkedin: "https://linkedin.com/in/samuel-abolo-24431a176",
    github: "https://github.com/tecnosam",
    twitter: "https://twitter.com/samuel_abolo",
  },
  resumeUrl: "/samuel-abolo-resume.pdf",
  bookingUrl: BOOKING_URL,
  bookingConfigured: BOOKING_URL.length > 0,
  bookingHref:
    BOOKING_URL ||
    "mailto:ikabolo59@gmail.com?subject=" + encodeURIComponent("Booking a 30 min call"),
};

// The two approved years claims. Never state a different total anywhere.
export const yearsClaims = {
  software: "Shipping software since 2018",
  ml: "5+ years building ML and AI systems",
};

// Approved metric wording. Reuse these strings; do not rephrase.
export const metrics = {
  latency: { lead: "90%", rest: "lower inference latency", company: "Tripadvisor" },
  deploy: { lead: "2 weeks to under 30 minutes", rest: "to deploy", company: "Tripadvisor" },
  pipeline: { lead: "hours to under 40 seconds", rest: "for pipeline queries", company: "Tripadvisor" },
  vehicles: { lead: "10,000+", rest: "vehicles tracked in real time", company: "NovaTrack" },
} as const;

export const metricText = (m: { lead: string; rest: string }) => `${m.lead} ${m.rest}`;

export type Role = {
  company: string;
  employer?: string;
  client?: string;
  clientLocation?: string;
  role: string;
  period: string;
  start: string;
  location: string;
  contract?: boolean;
  current: boolean;
  highlights: string[];
};

export const experience: Role[] = [
  {
    company: "Boostr",
    employer: "Zazmic Inc",
    client: "Boostr",
    clientLocation: "New York",
    role: "Senior Software Engineer, Agentic AI Platform",
    period: "Nov 2025 to Present",
    start: "2025-11",
    location: "Remote",
    current: true,
    highlights: [
      "Helped establish Boostr's AI agent platform from zero, building 2 of its 4 production agents (Trafficking, Media Buying) and the patterns the other 2 reused, on GCP with Vertex AI, Gemini and Google ADK.",
      "Shipped the media-buying decisioning agent in time for a CES 2026 demo, about 2 months after joining, with multi-agent pipelines on Vertex AI and Gemini, tool calling and pgvector RAG. First production feature shipped within week one.",
      "Main engineer on the Trafficking Agent: automates ad trafficking from an email request to live AdsWizz and Google Ad Manager changes. Gemini plans the changes and validated code executes them.",
      "Wrote the event-driven architecture design doc for the chief architect, then built it on Cloud Functions and Pub/Sub with retries and dead-letter queues.",
      "Designed and shipped multi-tenancy so the agent could be sold to multiple clients, with full isolation of each client's credentials and config (Secret Manager, versioned config). Led the technical and security review of that design.",
      "Leading the migration of the revision path to a Google ADK workflow graph with a read-only, validated LLM planner, removing LLM-invented values from production writes, verified by zero-regression parity tests on live ad accounts.",
      "Interviews candidates for a Senior Backend / Platform Engineer role and mentors a junior engineer on the project.",
    ],
  },
  {
    company: "Tripadvisor",
    employer: "Zazmic Inc",
    client: "Tripadvisor",
    clientLocation: "Needham, MA",
    role: "Software Engineer II, AI Platforms Engineering",
    period: "Oct 2024 to Nov 2025",
    start: "2024-10",
    location: "Remote",
    current: false,
    highlights: [
      "90% lower inference latency (median 15 minutes to about 62 seconds) by refactoring a generative AI OCR service on FastAPI and EKS.",
      "2 weeks to under 30 minutes to deploy an ML service (99.5% less time) with an internal CI/CD and infrastructure automation platform (GitHub Actions, Terraform).",
      "Hours to under 40 seconds for pipeline queries by migrating ML pipelines and the offline feature store from Spark on EKS (Kubeflow) to Snowflake and Ray on Anyscale.",
      "Architected a Ray Serve model-serving platform shared across business verticals, with Prometheus, Grafana and Loki observability.",
    ],
  },
  {
    company: "NovaTrack",
    role: "Software Engineer, Real-time Systems",
    period: "Sep 2025 to Nov 2025",
    start: "2025-09",
    location: "",
    contract: true,
    current: false,
    highlights: [
      "10,000+ vehicles tracked in real time, with streaming anomaly and maintenance-risk detection, on a Go telemetry platform (MQTT, Server-Sent Events, PostgreSQL, Redis).",
    ],
  },
  {
    company: "Credrails",
    role: "Software Engineer",
    period: "Apr 2024 to Sep 2024",
    start: "2024-04",
    location: "Nairobi, Kenya",
    current: false,
    highlights: [
      "Cut client onboarding time by about 70% by building the backend of a client onboarding platform in Django and DRF.",
      "Shipped an LLM-powered feature that extracts transaction references, improving ledger consistency and reconciliation accuracy.",
    ],
  },
  {
    company: "Quibble",
    role: "ML Engineer",
    period: "Nov 2022 to Aug 2023",
    start: "2022-11",
    location: "",
    contract: true,
    current: false,
    highlights: [
      "Improved dataset reliability by 40% by designing ETL pipelines for property data, feeding an ML price recommendation system that forecasts nightly rates over a 365-day horizon.",
    ],
  },
];

export const earlierWork = {
  title: "Earlier, 2018 to 2024",
  items: [
    { year: "2018", text: "Freelance Python development" },
    { year: "", text: "Andela: contract backend and ML engineering" },
    { year: "2019", text: "ML apprenticeship at Sidmach Technologies: exam performance model on Azure" },
    { year: "2023", text: "Backend at Prunedge: notifications, auth and wallet APIs" },
    { year: "2024", text: "Backend at VG Platform: health-tech on Azure" },
    { year: "2024", text: "AI engineer at ExcelMind: RAG explanation system" },
  ],
};

export const ventures = [
  {
    name: "Bookclinic",
    role: "Cofounder and CTO",
    period: "Dec 2025 to Present",
    description:
      "Appointment and booking platform for healthcare providers in Nigeria. Owns architecture and product decisions; built the backend, provider tooling and patient booking flows.",
  },
  {
    name: "Remllo",
    role: "Founding Engineer",
    period: "Jul 2025 to Present",
    description: "Real-time transaction monitoring and fraud detection infrastructure for African fintech.",
  },
];

export const projects = [
  {
    name: "Tailwise",
    description:
      "Scores LLM agent traces and flags likely wrong final answers, so teams review the right traces instead of random samples. Forwards kept traces to Phoenix, Langfuse or any OTLP backend. Benchmarked on recall and AUROC.",
    tags: ["Go", "OpenTelemetry", "NATS"],
    badge: null as string | null,
    href: "https://github.com/tecnosam/tailwise",
    demoHref: "https://tailwise.samuelabolo.dev" as string | null,
  },
  {
    name: "pydongo",
    description: "Pydantic-based ORM for MongoDB with typed models and schema validation, published on PyPI.",
    tags: ["Python", "MongoDB"],
    badge: "33 GitHub stars",
    href: "https://github.com/tecnosam/pydongo",
    demoHref: null,
  },
  {
    name: "Paperkite",
    description:
      "A browser with a chat room for every webpage and AI agent support over MCP, with a self-hosted Go backend.",
    tags: ["Electron", "TypeScript", "Go", "MCP"],
    badge: null,
    href: "https://github.com/tecnosam/paperkite",
    demoHref: "https://paperkite.samuelabolo.dev",
  },
];

export const leadership = [
  { title: "Design docs and architecture reviews", text: "Wrote the event-driven architecture design doc for Boostr's chief architect, then built it." },
  { title: "Security review", text: "Led the technical and security review of the multi-tenancy design for Boostr's agent." },
  { title: "Hiring", text: "Interviews candidates for a Senior Backend / Platform Engineer role." },
  { title: "Mentoring", text: "Mentors a junior engineer on the Boostr project." },
  { title: "CTO, Bookclinic", text: "Cofounder. Owns architecture and product decisions." },
  { title: "Founding engineer, Remllo", text: "Real-time transaction monitoring and fraud detection for African fintech." },
];

export const skills = [
  { category: "AI agents and LLMs", icon: "", items: ["Large language models", "Generative AI", "AI agents", "Google ADK", "Vertex AI", "Gemini", "Tool calling", "RAG with pgvector", "Validated LLM planners"] },
  { category: "ML infrastructure", icon: "", items: ["Ray", "Ray Serve", "Anyscale", "Model inference", "Kubeflow", "Spark", "TensorFlow", "Offline feature stores", "CI/CD for ML"] },
  { category: "Backend and distributed systems", icon: "", items: ["Python", "Go", "SQL", "FastAPI", "Django REST Framework", "Server-Sent Events", "Event-driven design", "Multi-tenancy"] },
  { category: "Cloud (GCP first)", icon: "", items: ["GCP (Cloud Functions, Pub/Sub, Secret Manager, Cloud Storage, Vertex AI)", "AWS (EKS)", "Kubernetes", "Docker", "Terraform", "GitHub Actions"] },
  { category: "Data and messaging", icon: "", items: ["PostgreSQL", "pgvector", "Snowflake", "Redis", "Apache Kafka", "MongoDB", "Pub/Sub", "MQTT", "NATS"] },
  { category: "Observability", icon: "", items: ["OpenTelemetry", "Prometheus", "Grafana", "Loki", "Phoenix", "Langfuse"] },
];

export const education = [
  { institution: "Babcock University", degree: "B.Sc. Software Engineering", period: "2024" },
];

export const certifications = [
  "Google Machine Learning Bootcamp, Sub-Saharan Africa, 2022",
  "TensorFlow Developer Certificate, Google",
  "Deep Learning Specialization, DeepLearning.AI",
];

export const proofNames = ["Boostr", "Tripadvisor", "Zazmic (Google Cloud Premier Partner)", "Credrails", "Google ML Bootcamp"];
