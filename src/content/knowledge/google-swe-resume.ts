// Text of "Samuel Abolo Google SWE.pdf", Samuel's authoritative resume.
// Any fact elsewhere on the site or in the AI tools that contradicts this document is discarded.
// One passage per line item. `label` carries the role, so a highlighted line keeps its context.
// The phone number is left out on purpose: this text can be quoted by the public AI tools.

const ZAZMIC_BOOSTR = "Zazmic Inc (Google Cloud Premier Partner), Remote. Senior Software Engineer, Agentic AI Platform (Client: Boostr), Nov 2025 to Present";
const ZAZMIC_TRIPADVISOR = "Zazmic Inc (Google Cloud Premier Partner), Remote. Software Engineer II, AI Platforms Engineering (Client: Tripadvisor), Oct 2024 to Nov 2025";

export type ResumeLine = { label?: string; text: string };

export const googleSweResume: ResumeLine[] = [
  { text: "Samuel Abolo. AI Platform Engineer. Lagos, Nigeria. Open to relocation. ikabolo59@gmail.com | https://samuelabolo.dev | https://github.com/tecnosam | https://linkedin.com/in/samuel-abolo-24431a176" },
  { text: "Summary: AI platform engineer building production agent systems and ML infrastructure on Google Cloud in Python and Go. Cut AI inference latency by 90% and ML deployment time from 2 weeks to under 30 minutes at Tripadvisor, and now the main engineer on Boostr's production ad trafficking agent." },

  { label: ZAZMIC_BOOSTR, text: "Automated ad trafficking for media companies, taking campaign changes from email request to live AdsWizz and Google Ad Manager updates, by building the Trafficking Agent, where Gemini plans changes and validated code executes them." },
  { label: ZAZMIC_BOOSTR, text: "Made the agent sellable to multiple clients with full isolation of each client's credentials and config by designing an event-driven, multi-tenant GCP architecture (Cloud Functions, Pub/Sub, Secret Manager, dead-letter queues)." },
  { label: ZAZMIC_BOOSTR, text: "Removing LLM-invented values from production writes, verified by zero-regression parity tests on live ad accounts, by migrating the revision path to a Google ADK workflow graph with a read-only, validated LLM planner." },
  { label: ZAZMIC_BOOSTR, text: "Shipped a first production feature within one week of joining by building multi-agent media-buying decisioning pipelines on Vertex AI and Gemini with tool calling and pgvector RAG." },

  { label: ZAZMIC_TRIPADVISOR, text: "Cut AI inference latency by 90% (median 15 minutes to about 62 seconds) by refactoring a generative AI OCR service on FastAPI and EKS." },
  { label: ZAZMIC_TRIPADVISOR, text: "Cut ML service deployment time by 99.5% (2 weeks to under 30 minutes) by building an internal CI/CD and infrastructure automation platform with GitHub Actions and Terraform." },
  { label: ZAZMIC_TRIPADVISOR, text: "Cut ML pipeline query runtime from hours to under 40 seconds by migrating pipelines and the offline feature store from Spark on EKS (Kubeflow) to Snowflake and Ray on Anyscale." },
  { label: ZAZMIC_TRIPADVISOR, text: "Let multiple business verticals serve models on shared infrastructure by architecting a Ray Serve model-serving platform with Prometheus, Grafana and Loki observability." },

  { label: "NovaTrack. Software Engineer, Real-time Systems (Contract), Sep 2025 to Nov 2025", text: "Tracked 10,000+ vehicles in real time with streaming anomaly and maintenance-risk detection by building a Go telemetry platform on MQTT, Server-Sent Events, PostgreSQL and Redis." },
  { label: "Credrails. Software Engineer, Nairobi, Kenya, Apr 2024 to Sep 2024", text: "Cut client onboarding time by about 70% by building the backend of a client onboarding platform in Django and Django REST Framework." },
  { label: "Credrails. Software Engineer, Nairobi, Kenya, Apr 2024 to Sep 2024", text: "Improved ledger consistency and reconciliation accuracy by shipping an LLM-powered feature that extracts transaction references." },
  { label: "Quibble. ML Engineer (Contract), Nov 2022 to Aug 2023", text: "Improved dataset reliability by 40% by designing ETL pipelines for property data, feeding an ML price recommendation system that forecasts nightly rates over a 365-day horizon." },
  { text: "Earlier, 2018 to 2024: contract and freelance backend and ML engineering for Andela, Prunedge, VG Platform and ExcelMind." },

  { text: "Project: Tailwise (Go, OpenTelemetry, NATS): flags likely wrong LLM agent answers for review, benchmarked on recall and AUROC, by scoring agent traces and forwarding kept traces to any OTLP backend. https://tailwise.samuelabolo.dev" },
  { text: "Project: pydongo (Python, MongoDB): Pydantic-based ORM for MongoDB with typed models and schema validation, published on PyPI. https://github.com/tecnosam/pydongo" },
  { text: "Project: Paperkite (Electron, Go, MCP): a browser with a chat room for every webpage and AI agent support over MCP. https://github.com/tecnosam/paperkite" },

  { text: "Venture (part-time): Bookclinic, Cofounder and CTO, Dec 2025 to Present: booking platform for healthcare providers in Nigeria." },
  { text: "Venture (part-time): Remllo, Founding Engineer, Jul 2025 to Present: fintech fraud detection." },

  { text: "Skills. Languages: Python, Go, SQL. AI and ML: Large language models, generative AI, AI agents, Google ADK, Vertex AI, Gemini, RAG, pgvector, Ray, Ray Serve, model inference." },
  { text: "Skills. Cloud and infrastructure: Google Cloud Platform (Cloud Functions, Pub/Sub, Secret Manager, Cloud Storage), Kubernetes, Docker, Terraform, CI/CD, GitHub Actions. Data: PostgreSQL, Redis, Apache Kafka, Snowflake. Observability: OpenTelemetry, Prometheus, Grafana, Loki." },
  { text: "Education: B.Sc. Software Engineering, Babcock University, Nigeria, 2024. Google Machine Learning Bootcamp, Sub-Saharan Africa, 2022. TensorFlow Developer Certificate, Google." },
];
