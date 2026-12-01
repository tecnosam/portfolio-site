import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Hero from "@/components/home/Hero";
import Portrait from "@/components/home/Portrait";
import WorkList, { type Work } from "@/components/home/WorkList";
import ExperienceList from "@/components/home/ExperienceList";
import ToolGrid from "@/components/home/ToolGrid";
import CareerTimeline from "@/components/sections/CareerTimeline";
import ScrollWords from "@/components/motion/ScrollWords";
import VelocityMarquee from "@/components/motion/VelocityMarquee";
import Counter from "@/components/motion/Counter";
import Magnetic from "@/components/motion/Magnetic";
import { Reveal, LineReveal } from "@/components/motion/Reveal";
import DownloadResumeLink from "@/components/ui/DownloadResumeLink";
import {
  profile,
  metrics,
  yearsClaims,
  skills,
  experience,
  earlierWork,
  ventures,
  projects,
  leadership,
  education,
  certifications,
  proofNames,
} from "@/lib/data";
import { caseStudies } from "@/lib/case-studies";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const featuredProjects: Work[] = projects.map((p) => ({
  name: p.name,
  description: p.description,
  tags: p.tags,
  stars: p.name === "pydongo" ? 33 : 0,
  href: p.href,
  demoHref: p.demoHref,
}));

// Approved metric wording. Numeric leads count up; phrase leads are set in the same type.
const stats = [
  { counter: { value: 90, suffix: "%" }, lead: metrics.latency.lead, label: metrics.latency.rest, note: metrics.latency.company },
  { lead: metrics.deploy.lead, label: metrics.deploy.rest, note: metrics.deploy.company },
  { lead: metrics.pipeline.lead, label: metrics.pipeline.rest, note: metrics.pipeline.company },
  { counter: { value: 10000, suffix: "+" }, lead: metrics.vehicles.lead, label: metrics.vehicles.rest, note: metrics.vehicles.company },
];

const services = [
  {
    title: "Stand up your AI platform",
    plain: "From your first agent to a multi-tenant production system on Google Cloud, with evals, observability and cost control built in.",
    proof: "Done from zero at Boostr: 4 production agents on one platform.",
  },
  {
    title: "Make existing ML faster and cheaper to ship",
    plain: "Serving, CI/CD and pipeline work that takes waiting out of the path from a model to a product.",
    proof: "At Tripadvisor: AI responses went from 15 minutes to about a minute, and deploys from 2 weeks to under 30 minutes.",
  },
];

const marqueeTop = ["AI agent platforms", "Multi-agent systems", "RAG pipelines", "Model serving", "ML infrastructure", "Real-time telemetry"];
const marqueeBottom = ["Python", "Go", "Vertex AI", "Gemini", "Google ADK", "pgvector", "Ray", "Snowflake", "Kafka", "Kubernetes", "Terraform", "FastAPI"];

const intro =
  "I turn AI strategy into production AI platforms. I helped build [[Boostr's agent platform from zero]] on Google Cloud, and at Tripadvisor delivered [[90% lower inference latency]] and took ML services from [[2 weeks to under 30 minutes to deploy.]]";

function SectionHead({ index, eyebrow, title, aside }: { index: string; eyebrow: string; title: React.ReactNode; aside?: React.ReactNode }) {
  return (
    <div className="mb-14 md:mb-20 flex flex-wrap items-end justify-between gap-6">
      <div>
        <Reveal><p className="eyebrow mb-5">({index}) {eyebrow}</p></Reveal>
        <h2 className="text-[clamp(2.4rem,5.5vw,4.75rem)] font-light leading-[1] tracking-[-0.035em]">
          <LineReveal inView lines={Array.isArray(title) ? title : [title]} />
        </h2>
      </div>
      {aside && <Reveal delay={0.2}>{aside}</Reveal>}
    </div>
  );
}

export default function HomePage() {
  const [boostr, tripadvisor] = caseStudies;
  const decisions = boostr.sections.find((s) => s.heading === "Key decisions")?.points ?? [];

  return (
    <div className="overflow-x-clip">
      <Hero />

      {/* ── About ── */}
      <section className="mx-auto max-w-7xl px-5 md:px-8 py-28 md:py-44">
        <div className="grid gap-12 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-4">
            <Reveal><p className="eyebrow mb-6">(01) About</p></Reveal>
            <div className="max-w-xs md:max-w-none md:sticky md:top-28">
              <Portrait />
              <div className="mt-5 flex justify-between eyebrow">
                <span>Lagos / Nairobi</span>
                <span>{profile.openTo}</span>
              </div>
            </div>
          </div>
          <div className="md:col-span-8 md:pt-14">
            <ScrollWords
              text={intro}
              className="font-display text-[clamp(1.9rem,3.7vw,3.5rem)] font-light leading-[1.14] tracking-[-0.02em]"
            />
            <Reveal className="mt-14 grid gap-8 sm:grid-cols-2 max-w-2xl">
              <p className="text-base leading-relaxed text-base-content/55">
                {yearsClaims.software}. {yearsClaims.ml}. Right now I&apos;m the main engineer on Boostr&apos;s
                production ad trafficking agent, built on Vertex AI, Gemini and Google ADK.
              </p>
              <p className="text-base leading-relaxed text-base-content/55">
                I&apos;m comfortable anywhere from a model&apos;s serving path to the Kubernetes it runs on, and I
                care about the parts most people skip: evals and observability.
              </p>
            </Reveal>
          </div>
        </div>

        {/* Numbers */}
        <div className="mt-28 md:mt-40 grid grid-cols-2 lg:grid-cols-4 border-t hairline">
          {stats.map((s, i) => (
            <Reveal
              key={s.label}
              delay={i * 0.08}
              className={`py-8 pr-4 ${i % 2 ? "pl-5 border-l hairline" : ""} ${i > 1 ? "border-t hairline lg:border-t-0" : ""} lg:pl-6 lg:first:pl-0 ${i > 0 ? "lg:border-l" : ""}`}
            >
              {s.counter ? (
                <p className="font-display font-light tracking-[-0.04em] leading-none text-[clamp(2.75rem,5.5vw,5rem)]">
                  <Counter value={s.counter.value} />
                  <span className="text-primary">{s.counter.suffix}</span>
                </p>
              ) : (
                <p className="font-display font-light tracking-[-0.03em] leading-[1.02] text-[clamp(1.5rem,2.6vw,2.4rem)]">{s.lead}</p>
              )}
              <p className="mt-4 text-sm text-base-content/65">{s.label}</p>
              <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-base-content/35">{s.note}</p>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-6 eyebrow leading-relaxed">Worked with · {proofNames.join(" · ")}</Reveal>
      </section>

      {/* ── What I do for a business ── */}
      <section className="mx-auto max-w-7xl px-5 md:px-8 pb-28 md:pb-40">
        <SectionHead index="02" eyebrow="What I do for a business" title={["Two ways", <span key="h" className="text-base-content/40">I usually help</span>]} />
        <div className="grid gap-px overflow-hidden rounded-3xl border hairline bg-base-content/10 md:grid-cols-2">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08} className="bg-base-100">
              <article className="flex h-full flex-col p-7 md:p-10">
                <span className="font-mono text-xs text-base-content/30">0{i + 1}</span>
                <h3 className="mt-10 font-display text-3xl md:text-4xl font-light tracking-tight">{s.title}</h3>
                <p className="mt-4 max-w-md text-base leading-relaxed text-base-content/65">{s.plain}</p>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-base-content/45">{s.proof}</p>
                <a href={profile.bookingHref} target="_blank" rel="noopener noreferrer" className="group mt-8 flex items-center gap-2 self-start text-sm text-primary">
                  Talk about this <ArrowRight size={15} className="transition-transform duration-500 group-hover:translate-x-1" />
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── Featured case study ── */}
      <section id="work" className="mx-auto max-w-7xl px-5 md:px-8 pb-28 md:pb-40 scroll-mt-24">
        <SectionHead index="03" eyebrow="Featured work" title={["Building an AI agent platform", <span key="b" className="text-base-content/40">from zero at Boostr</span>]} />
        <Reveal>
          <article className="relative overflow-hidden rounded-3xl border hairline bg-base-200/60 p-7 md:p-12">
            <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 size-[34rem] rounded-full bg-primary/10 blur-[120px]" />
            <div className="relative grid gap-10 md:grid-cols-12">
              <div className="md:col-span-5">
                <p className="text-lg leading-relaxed text-base-content/75">{boostr.summary}</p>
                <ul className="mt-8 space-y-4 border-t hairline pt-6">
                  {boostr.atAGlance.map((g) => (
                    <li key={g.label} className="flex items-baseline gap-5">
                      <span className="w-28 shrink-0 font-display text-3xl font-light tracking-tight">{g.value}</span>
                      <span className="text-sm text-base-content/55">{g.label}</span>
                    </li>
                  ))}
                </ul>
                <Link href={`/work/${boostr.slug}`} className="btn btn-primary mt-10 gap-2">
                  Read the case study <ArrowRight size={16} />
                </Link>
              </div>
              <div className="md:col-span-7 md:pl-8 md:border-l hairline">
                <p className="eyebrow mb-6">Key decisions</p>
                <ol className="space-y-7">
                  {decisions.map((d, i) => (
                    <li key={d.title} className="grid grid-cols-[2.5rem_1fr]">
                      <span className="font-mono text-xs text-primary pt-1.5">0{i + 1}</span>
                      <div>
                        <p className="font-display text-2xl font-light tracking-tight">{d.title}</p>
                        <p className="mt-2 text-sm leading-relaxed text-base-content/55">{d.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </article>
        </Reveal>

        <Reveal delay={0.1}>
          <Link
            href={`/work/${tripadvisor.slug}`}
            className="card-lift group mt-6 grid gap-6 rounded-3xl border hairline p-7 md:p-10 md:grid-cols-12 md:items-center"
          >
            <div className="md:col-span-7">
              <p className="eyebrow mb-3">Second case study · Tripadvisor</p>
              <p className="font-display text-3xl md:text-4xl font-light tracking-tight transition-colors duration-500 group-hover:text-primary">
                {tripadvisor.title}
              </p>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-base-content/55">{tripadvisor.summary}</p>
            </div>
            <div className="md:col-span-5 flex items-end justify-between gap-6">
              <ul className="space-y-1.5 text-sm text-base-content/65">
                {tripadvisor.atAGlance.map((g) => (
                  <li key={g.label}><span className="text-base-content">{g.value}</span> {g.label}</li>
                ))}
              </ul>
              <ArrowUpRight size={22} className="shrink-0 text-base-content/30 transition-all duration-700 ease-out-expo group-hover:rotate-45 group-hover:text-primary" />
            </div>
          </Link>
        </Reveal>
      </section>

      {/* ── Marquee + stack ── */}
      <section className="border-y hairline py-10 md:py-14">
        <VelocityMarquee
          items={marqueeTop}
          baseVelocity={-1.6}
          className="font-display text-[clamp(3rem,8vw,7.5rem)] font-light leading-[1.05] tracking-[-0.03em]"
        />
        <VelocityMarquee
          items={marqueeBottom}
          baseVelocity={1.6}
          className="text-outline font-display text-[clamp(3rem,8vw,7.5rem)] font-light leading-[1.05] tracking-[-0.03em]"
        />
      </section>

      <section className="mx-auto max-w-7xl px-5 md:px-8 py-24 md:py-32">
        <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((group, i) => (
            <Reveal key={group.category} delay={(i % 3) * 0.08}>
              <p className="eyebrow mb-4 flex items-center gap-3">
                <span className="text-primary">0{i + 1}</span> {group.category}
              </p>
              <p className="text-base leading-[1.9] text-base-content/60">
                {group.items.join(" / ")}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── Experience ── */}
      <section id="experience" className="mx-auto max-w-7xl px-5 md:px-8 pb-28 md:pb-40 scroll-mt-24">
        <SectionHead
          index="04"
          eyebrow="Experience"
          title={["Where I've been", <span key="s" className="text-base-content/40">shipping</span>]}
          aside={
            <div className="flex flex-col items-start gap-3 md:items-end">
              <p className="text-sm text-base-content/55">{yearsClaims.software} · {yearsClaims.ml}</p>
              <DownloadResumeLink source="experience" variant="link">View resume</DownloadResumeLink>
            </div>
          }
        />
        <Reveal className="mb-12">
          <CareerTimeline />
        </Reveal>
        <ExperienceList roles={experience} />
        <Reveal className="grid grid-cols-12 gap-x-6 border-b hairline py-8">
          <p className="col-span-12 md:col-span-3 font-mono text-xs uppercase tracking-[0.12em] text-base-content/40 mb-3 md:mb-0">2018 to 2024</p>
          <div className="col-span-12 md:col-span-8">
            <p className="font-display text-3xl md:text-4xl leading-tight">{earlierWork.title}</p>
            <ul className="mt-5 space-y-2.5">
              {earlierWork.items.map((e) => (
                <li key={e.text} className="flex gap-4 text-base leading-relaxed text-base-content/65">
                  <span className="w-12 shrink-0 font-mono text-xs text-base-content/40 pt-1">{e.year || "·"}</span>
                  {e.text}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-base-content/45">
              {education.map((e) => `${e.degree}, ${e.institution}, ${e.period}`).join("; ")} · {certifications.join(" · ")}
            </p>
          </div>
        </Reveal>
      </section>

      {/* ── Leadership ── */}
      <section className="mx-auto max-w-7xl px-5 md:px-8 pb-28 md:pb-40">
        <SectionHead index="05" eyebrow="Leadership" title={["Beyond", <span key="c" className="text-base-content/40">writing the code</span>]} />
        <div className="grid gap-px overflow-hidden rounded-3xl border hairline bg-base-content/10 sm:grid-cols-2 lg:grid-cols-3">
          {leadership.map((l, i) => (
            <Reveal key={l.title} delay={(i % 3) * 0.06} className="bg-base-100">
              <div className="h-full p-7 md:p-9">
                <span className="font-mono text-xs text-base-content/30">0{i + 1}</span>
                <p className="mt-8 font-display text-2xl font-light tracking-tight">{l.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-base-content/55">{l.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── Founder work ── */}
      <section className="mx-auto max-w-7xl px-5 md:px-8 pb-28 md:pb-40">
        <SectionHead index="06" eyebrow="Founder work" title={["Part-time", <span key="v" className="text-base-content/40">ventures</span>]} />
        <div className="grid gap-6 md:grid-cols-2">
          {ventures.map((v, i) => (
            <Reveal key={v.name} delay={i * 0.08}>
              <article className="card-lift h-full rounded-3xl border hairline bg-base-200/60 p-7 md:p-10">
                <p className="eyebrow">{v.period}</p>
                <h3 className="mt-8 font-display text-4xl md:text-5xl font-light tracking-tight">{v.name}</h3>
                <p className="mt-2 text-sm text-primary">{v.role}</p>
                <p className="mt-4 text-base leading-relaxed text-base-content/60">{v.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── Open source ── */}
      <section className="mx-auto max-w-7xl px-5 md:px-8 pb-28 md:pb-40">
        <SectionHead
          index="07"
          eyebrow="Open source"
          title={["Built in the open"]}
          aside={
            <Link href="/open-source" className="group flex items-center gap-2 text-sm text-base-content/60 transition-colors hover:text-primary">
              All projects <ArrowRight size={15} className="transition-transform duration-500 group-hover:translate-x-1" />
            </Link>
          }
        />
        <WorkList items={featuredProjects} />
      </section>

      {/* ── AI tools ── */}
      <section id="tools" className="mx-auto max-w-7xl px-5 md:px-8 pb-28 md:pb-40 scroll-mt-24">
        <SectionHead
          index="08"
          eyebrow="Interactive"
          title={["Don't just read about me.", <span key="a" className="text-primary">Ask.</span>]}
          aside={
            <p className="max-w-xs text-sm leading-relaxed text-base-content/50">
              Four AI tools that answer from my resume and answer the question you actually came with.
            </p>
          }
        />
        <ToolGrid />
      </section>

      {/* ── Contact ── */}
      <section className="relative overflow-hidden border-t hairline">
        <div aria-hidden className="pointer-events-none absolute left-1/2 top-full size-[60rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/15 blur-[140px]" />
        <div className="relative mx-auto max-w-7xl px-5 md:px-8 py-32 md:py-48 text-center">
          <Reveal><p className="eyebrow mb-8">(09) Contact</p></Reveal>
          <h2 className="mx-auto max-w-5xl text-[clamp(3rem,8.5vw,8rem)] font-light leading-[0.95] tracking-[-0.045em]">
            <LineReveal inView lines={["Let's build something", <span key="t" className="text-base-content/40">that ships.</span>]} />
          </h2>
          <Reveal delay={0.3} className="mt-14 flex flex-col items-center gap-8">
            <Magnetic strength={0.45}>
              <a
                href={profile.bookingHref} target="_blank" rel="noopener noreferrer"
                data-cursor="Hello"
                className="flex size-40 md:size-44 flex-col items-center justify-center rounded-full bg-primary text-primary-content text-lg font-medium leading-tight transition-transform duration-700 ease-out-expo hover:scale-105"
              >
                Book a<br />30 min call
              </a>
            </Magnetic>
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 font-mono text-sm text-base-content/50">
              <a href={`mailto:${profile.email}`} className="transition-colors hover:text-primary">{profile.email}</a>
              <a href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-primary">LinkedIn</a>
              <Link href="/contact" className="transition-colors hover:text-primary">Send a message</Link>
            </div>
            <p className="text-sm text-base-content/45">{profile.responseTime}</p>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
