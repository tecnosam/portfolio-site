import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { caseStudies, getCaseStudy } from "@/lib/case-studies";
import { profile } from "@/lib/data";

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};
  return {
    title: study.title,
    description: study.summary,
    alternates: { canonical: `/work/${study.slug}` },
    openGraph: { title: study.title, description: study.summary, type: "article", url: `/work/${study.slug}` },
  };
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();
  const other = caseStudies.find((c) => c.slug !== study.slug);

  return (
    <article className="mx-auto max-w-6xl px-5 md:px-8 pt-10 pb-24 md:pt-16 md:pb-32">
      <Link href="/#work" className="eyebrow hover:text-primary">← All work</Link>

      <header className="mt-8 grid gap-10 md:grid-cols-12">
        <div className="md:col-span-8">
          <p className="eyebrow mb-4">{study.eyebrow}</p>
          <h1 className="text-[clamp(2.2rem,5.5vw,4rem)] font-light leading-[1.05]">{study.title}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-base-content/55">{study.summary}</p>
        </div>
        <dl className="md:col-span-4 md:pt-10 space-y-4 text-sm">
          <div>
            <dt className="eyebrow">Role</dt>
            <dd className="mt-1">{study.role}</dd>
          </div>
          <div>
            <dt className="eyebrow">When</dt>
            <dd className="mt-1">{study.period}</dd>
          </div>
          <div>
            <dt className="eyebrow">Stack</dt>
            <dd className="mt-1 text-base-content/55">{study.stack.join(", ")}</dd>
          </div>
        </dl>
      </header>

      <ul className="mt-14 grid border-y border-base-content/15 sm:grid-cols-3">
        {study.atAGlance.map((s, i) => (
          <li key={s.label} className={`py-6 sm:px-6 ${i > 0 ? "border-t sm:border-t-0 sm:border-l hairline" : ""} sm:first:pl-0`}>
            <p className="font-display text-3xl md:text-4xl leading-tight">{s.value}</p>
            <p className="mt-2 text-sm text-base-content/55">{s.label}</p>
          </li>
        ))}
      </ul>

      <div className="mt-16 md:mt-20 space-y-16">
        {study.sections.map((sec) => (
          <section key={sec.heading} className="grid gap-6 md:grid-cols-12">
            <h2 className="md:col-span-4 text-2xl md:text-3xl font-light">{sec.heading}</h2>
            <div className="md:col-span-8 space-y-5">
              {sec.paragraphs?.map((p) => (
                <p key={p} className="text-base md:text-lg leading-relaxed">{p}</p>
              ))}
              {sec.points && (
                <ul className="space-y-6">
                  {sec.points.map((pt) => (
                    <li key={pt.text} className="border-l-2 border-primary pl-5">
                      {pt.title && <p className="font-medium">{pt.title}</p>}
                      <p className={`leading-relaxed ${pt.title ? "mt-1 text-base-content/55" : ""}`}>{pt.text}</p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        ))}
      </div>

      <aside className="mt-20 rounded-3xl border border-base-content/15 p-7 md:p-10 grid gap-6 md:grid-cols-12 md:items-center">
        <div className="md:col-span-8">
          <h2 className="text-2xl md:text-3xl font-light">Need this kind of work done?</h2>
          <p className="mt-2 text-base-content/55">{profile.availability}. {profile.responseTime}</p>
        </div>
        <div className="md:col-span-4 flex flex-wrap gap-3 md:justify-end">
          <a href={profile.bookingHref} target="_blank" rel="noopener noreferrer" className="btn btn-primary">Book a 30 min call</a>
          {other && (
            <Link href={`/work/${other.slug}`} className="btn btn-ghost">Next: {other.shortTitle}</Link>
          )}
        </div>
      </aside>
    </article>
  );
}
