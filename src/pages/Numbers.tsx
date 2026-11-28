import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Bar, BarChart, Cell, LabelList, Pie, PieChart, ResponsiveContainer, XAxis, YAxis } from "recharts";
import { IndexCard, PageHead } from "../components/ui";
import { SOURCES, type Source } from "../data/stats";

const C = { rule: "#c8423a", enamel: "#1e5b4c", soft: "#d6e6dd", ink: "#1c2723", inkSoft: "#46554f", mustard: "#e0aa2a" };

function Cite({ s }: { s: Source }) {
  return (
    <p className="mt-4 border-t border-dashed border-line pt-3 text-[0.8rem] text-ink-soft">
      Source:{" "}
      <a href={s.url} target="_blank" rel="noreferrer" className="underline hover:text-enamel">
        {s.label}
      </a>
    </p>
  );
}

function Big({ value, color = "text-ink" }: { value: string; color?: string }) {
  return <p className={`font-typed tabular text-[3.2rem] leading-none font-bold sm:text-6xl ${color}`}>{value}</p>;
}

/* 100 squares: how few denied claims get appealed. */
function HundredGrid({ filled, label }: { filled: number; label: string }) {
  return (
    <div role="img" aria-label={label} className="grid w-full max-w-[15rem] grid-cols-10 gap-1">
      {Array.from({ length: 100 }, (_, i) => (
        <span key={i} className={`aspect-square rounded-[2px] ${i < filled ? "bg-rule" : "bg-enamel-soft"}`} />
      ))}
    </div>
  );
}

const SUCCESS = [
  { name: "Medicare Advantage prior-auth appeals", short: "Medicare Advantage", value: 82, fill: C.enamel },
  { name: "HealthCare.gov plan appeals", short: "HealthCare.gov plans", value: 44, fill: C.enamel },
  { name: "People who disputed a bill", short: "Disputed a bill", value: 38, fill: C.enamel },
];

export function Numbers() {
  return (
    <>
      <PageHead
        title="The numbers"
        lead="Insurers turn down a lot of claims, and very few people push back. When people do push back, it often works."
      />
      <div className="mx-auto -mt-8 grid max-w-6xl gap-6 px-4 sm:px-6">
        {/* Row 1: denials and appeals */}
        <div className="grid gap-6 lg:grid-cols-[1.15fr_1fr]">
          <IndexCard title="Denials are common" as="div">
            <div className="grid items-center gap-6 sm:grid-cols-[auto_1fr]">
              <div>
                <Big value="1 in 5" color="text-rule-deep" />
                <p className="mt-3 max-w-xs">
                  in-network claims were denied by insurers on HealthCare.gov plans in 2023. That's about 19% of 425 million claims.
                </p>
              </div>
              <div className="flex justify-center sm:justify-end">
                <HundredGrid filled={19} label="19 out of 100 squares filled: about 19 of every 100 in-network claims were denied." />
              </div>
            </div>
            <Cite s={SOURCES.kffAca} />
          </IndexCard>
          <IndexCard title="Almost nobody appeals" as="div">
            <Big value="<1%" />
            <p className="mt-3">
              Fewer than 1 in 100 denied in-network claims on HealthCare.gov plans were appealed in 2023. Most people simply pay, or
              go without care.
            </p>
            <Cite s={SOURCES.kffAca} />
          </IndexCard>
        </div>

        {/* Row 2: appeals work */}
        <IndexCard title="But appeals often work" as="div">
          <div className="grid gap-8 lg:grid-cols-[1fr_1.3fr]">
            <div>
              <p className="max-w-md text-lg">
                Share of people who got a yes, at least in part, after pushing back. Results depend on the plan and the reason for the
                denial.
              </p>
              <div className="mt-6 flex items-center gap-5">
                <div className="relative size-36 shrink-0">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={[{ v: 81.7 }, { v: 18.3 }]} dataKey="v" innerRadius="68%" outerRadius="100%" startAngle={90} endAngle={-270} stroke="none" isAnimationActive={false}>
                        <Cell fill={C.enamel} />
                        <Cell fill={C.soft} />
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                  <span className="font-typed absolute inset-0 grid place-items-center text-2xl font-bold text-enamel">82%</span>
                </div>
                <p className="text-[0.95rem]">
                  of appealed prior authorization denials in Medicare Advantage were overturned in whole or in part in 2023. Yet only
                  about 12% of denials were appealed.
                </p>
              </div>
            </div>
            <div className="min-w-0">
              <div className="h-56 w-full" role="img" aria-label="Bar chart. Medicare Advantage prior authorization appeals: 82% overturned. HealthCare.gov plan appeals: 44% overturned. People who disputed a medical bill: 38% had it reduced or removed.">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={SUCCESS} layout="vertical" margin={{ top: 4, right: 48, bottom: 4, left: 0 }} barCategoryGap={14}>
                    <XAxis type="number" domain={[0, 100]} hide />
                    <YAxis type="category" dataKey="short" width={150} tickLine={false} axisLine={false} tick={{ fill: C.ink, fontSize: 14, fontFamily: "Atkinson Hyperlegible" }} />
                    <Bar dataKey="value" radius={[0, 4, 4, 0]} background={{ fill: C.soft, radius: 4 }} isAnimationActive={false}>
                      {SUCCESS.map((d) => <Cell key={d.name} fill={d.fill} />)}
                      <LabelList dataKey="value" position="right" formatter={(v: unknown) => `${v}%`} style={{ fill: C.ink, fontFamily: "Courier Prime", fontWeight: 700, fontSize: 16 }} />
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <ul className="mt-2 grid gap-1 text-[0.85rem] text-ink-soft">
                <li><strong className="text-ink">Medicare Advantage:</strong> appeals of prior authorization denials, partly or fully overturned (2023).</li>
                <li><strong className="text-ink">HealthCare.gov plans:</strong> internal appeals where the insurer did not uphold its denial (2023).</li>
                <li><strong className="text-ink">Disputed a bill:</strong> insured adults who challenged a bill or denial and had it reduced or removed (2023 survey).</li>
              </ul>
            </div>
          </div>
          <div className="mt-2 grid gap-x-6 sm:grid-cols-3">
            <Cite s={SOURCES.kffMa} />
            <Cite s={SOURCES.kffAca} />
            <Cite s={SOURCES.commonwealth} />
          </div>
        </IndexCard>

        {/* Row 3: knowledge and money */}
        <div className="grid gap-6 md:grid-cols-3">
          <IndexCard title="Most don't know their rights" as="div">
            <Big value="69%" color="text-rule-deep" />
            <p className="mt-3">of people with a denied claim didn't know they had a legal right to appeal. 85% never filed a formal appeal.</p>
            <Cite s={SOURCES.kffSurvey} />
          </IndexCard>
          <IndexCard title="What's at stake" as="div">
            <Big value="$220B" />
            <p className="mt-3">That's at least how much medical debt people in the US owed at the end of 2021. About 20 million adults owe some.</p>
            <Cite s={SOURCES.kffDebt} />
          </IndexCard>
          <IndexCard title="Billing mistakes happen" as="div">
            <p className="font-typed text-4xl leading-tight font-bold">7% to 80%</p>
            <p className="mt-3">
              Estimates of how many medical bills or claims contain an error vary widely, depending on who's counting and how. There's
              no single trusted number, but every estimate says it's worth checking yours.
            </p>
            <p className="mt-4 border-t border-dashed border-line pt-3 text-[0.8rem] text-ink-soft">
              The low end comes from American Medical Association claim data (2013). The high end is an industry estimate from medical
              billing advocates, who are paid to find errors.
            </p>
          </IndexCard>
        </div>

        <div className="index-card flex flex-wrap items-center justify-between gap-5 bg-white p-6 sm:p-8">
          <div className="max-w-xl">
            <h2 className="text-2xl sm:text-3xl">Appeals work more often than people think. It's worth asking.</h2>
            <p className="mt-2 text-ink-soft">Start with your paperwork. We'll help you see whether something's wrong.</p>
          </div>
          <Link to="/claim" className="btn btn-primary text-lg">Explain my claim <ArrowRight aria-hidden="true" className="size-5" /></Link>
        </div>

        <p className="max-w-3xl text-[0.9rem] text-ink-soft">
          Figures come from the sources listed and may have been updated since. Check the source for the latest numbers. HealthCare.gov
          figures cover plans sold on the federal marketplace only, not employer plans or state marketplaces.
        </p>
      </div>
    </>
  );
}
