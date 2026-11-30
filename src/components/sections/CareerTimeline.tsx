import { experience, earlierWork, ventures } from "@/lib/data";

// A year ruler from 2018 to now. It makes the years claims checkable at a glance:
// dated roles are bars, contracts are hatched, part-time founder work is outlined,
// and year-only early work is a dot.

const START = 2018;
const MONTHS: Record<string, number> = { Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5, Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11 };

function toIndex(label: string, now: Date) {
  if (label === "Present") return (now.getFullYear() - START) * 12 + now.getMonth() + 1;
  const [m, y] = label.split(" ");
  return (Number(y) - START) * 12 + MONTHS[m];
}

function range(period: string, now: Date) {
  const [from, to] = period.split(" to ");
  return [toIndex(from, now), toIndex(to, now) + 1] as const;
}

type Row = { label: string; from: number; to: number; kind: "role" | "contract" | "venture" };

export default function CareerTimeline() {
  const now = new Date();
  const endYear = now.getFullYear();
  const total = (endYear - START + 1) * 12;
  const years = Array.from({ length: endYear - START + 1 }, (_, i) => START + i);
  const pct = (n: number) => `${(n / total) * 100}%`;

  const rows: Row[] = [
    ...experience.map((r) => {
      const [from, to] = range(r.period, now);
      return { label: r.company, from, to, kind: r.contract ? ("contract" as const) : ("role" as const) };
    }),
    ...ventures.map((v) => {
      const [from, to] = range(v.period, now);
      return { label: v.name, from, to, kind: "venture" as const };
    }),
  ].sort((a, b) => b.from - a.from);

  return (
    <figure className="rounded-2xl border hairline p-4 sm:p-6">
      <figcaption className="sr-only">
        Career timeline from {START} to {endYear}, showing each role, contract and venture with its dates.
      </figcaption>
      <div className="grid grid-cols-[5.5rem_1fr] sm:grid-cols-[7.5rem_1fr] gap-x-3">
        {/* year axis */}
        <div />
        <div className="relative h-5">
          {years.map((y, i) => (
            <span
              key={y}
              className="absolute top-0 font-mono text-[10px] text-base-content/55 -translate-x-1/2 first:translate-x-0"
              style={{ left: pct(i * 12) }}
            >
              {i % 2 === 0 || years.length < 8 ? `'${String(y).slice(2)}` : ""}
            </span>
          ))}
        </div>

        {rows.map((r) => (
          <Track key={r.label} label={r.label} years={years} pct={pct}>
            <span
              className={`absolute top-1/2 h-2.5 -translate-y-1/2 rounded-full ${
                r.kind === "role" ? "bg-primary" : r.kind === "contract" ? "hatch border border-primary/60" : "border border-primary bg-base-100"
              }`}
              style={{ left: pct(r.from), width: `max(6px, ${pct(r.to - r.from)})` }}
            />
          </Track>
        ))}

        <Track label="Earlier work" years={years} pct={pct}>
          {earlierWork.items.filter((e) => e.year).map((e, i) => (
            <span
              key={i}
              title={`${e.year}: ${e.text}`}
              className="absolute top-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-base-content/70 ring-2 ring-base-100"
              style={{ left: pct((Number(e.year) - START) * 12 + 6 + (i % 2) * 2) }}
            />
          ))}
        </Track>
      </div>

      <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-base-content/55">
        <li className="flex items-center gap-2"><span className="h-2.5 w-5 rounded-full bg-primary" /> Full-time</li>
        <li className="flex items-center gap-2"><span className="hatch h-2.5 w-5 rounded-full border border-primary/60" /> Contract</li>
        <li className="flex items-center gap-2"><span className="h-2.5 w-5 rounded-full border border-primary" /> Founder work, part-time</li>
        <li className="flex items-center gap-2"><span className="size-2.5 rounded-full bg-base-content/70" /> Earlier work, by year</li>
      </ul>
    </figure>
  );
}

function Track({ label, years, pct, children }: { label: string; years: number[]; pct: (n: number) => string; children: React.ReactNode }) {
  return (
    <>
      <span className="truncate py-1.5 text-xs sm:text-sm">{label}</span>
      <div className="relative">
        {years.map((_, i) => (
          <span key={i} aria-hidden className="absolute inset-y-0 w-px bg-base-content/10" style={{ left: pct(i * 12) }} />
        ))}
        {children}
      </div>
    </>
  );
}
