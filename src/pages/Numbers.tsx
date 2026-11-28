import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Bar, BarChart, Cell, LabelList, ResponsiveContainer, XAxis, YAxis } from "recharts";
import { IndexCard, PageHead } from "../components/ui";
import { SOURCES, type Source } from "../data/stats";
import { useT } from "../prefs";

/* Chart colours come from the theme tokens so they follow light and dark mode. */
const C = { bar: "var(--color-enamel-ink)", track: "var(--color-enamel-soft)", ink: "var(--color-ink)" };

const COPY = {
  en: {
    title: "The numbers",
    lead: "Insurers turn down a lot of claims, and very few people push back. When people do push back, it often works.",
    source: "Source:",
    denialsT: "Denials are common",
    oneIn5: "1 in 5",
    denialsP: "in-network claims were denied by insurers on HealthCare.gov plans in 2023. That's about 19% of 425 million claims.",
    gridLabel: "19 out of 100 squares filled: about 19 of every 100 in-network claims were denied.",
    nobodyT: "Almost nobody appeals",
    nobodyP: [<>Of those denied claims, people appealed </>, "fewer than 1 in 100", <>. Most simply pay, or go without care.</>],
    workT: "But appeals often work",
    workP: "Share of people who got a yes, at least in part, after pushing back. Results depend on the plan and the reason for the denial.",
    maP: "In Medicare Advantage, more than 8 in 10 appeals of prior authorization denials won at least in part in 2023. Yet only about 12% of those denials were ever appealed.",
    note: "The people who asked usually got somewhere.",
    bars: ["Medicare Advantage", "HealthCare.gov plans", "Disputed a bill"],
    barsLabel: "Bar chart. Medicare Advantage prior authorization appeals: 82% overturned. HealthCare.gov plan appeals: 44% overturned. People who disputed a medical bill: 38% had it reduced or removed.",
    legend: [
      ["Medicare Advantage:", "appeals of prior authorization denials, partly or fully overturned (2023)."],
      ["HealthCare.gov plans:", "internal appeals where the insurer did not uphold its denial (2023)."],
      ["Disputed a bill:", "insured adults who challenged a bill or denial and had it reduced or removed (2023 survey)."],
    ],
    overpayT: "How much do people overpay?",
    overpay: [
      <>Honestly, no one knows the exact total. There's no reliable national count of money people paid that they didn't owe, and we won't make one up. Here's what the research does show.</>,
      <>People in the US owed at least <strong className="tabular text-2xl text-rule-deep">$220 billion</strong> in medical debt at the end of 2021, and about 20 million adults owed some of it.</>,
      <>Mistakes are part of the problem. Estimates of how many bills or claims contain an error range from about <strong className="tabular">7%</strong> (American Medical Association claim data, 2013) to <strong className="tabular">80%</strong> (an industry estimate from billing advocates, who are paid to find errors). Every estimate says it's worth checking yours.</>,
      <>And many people pay without knowing they could push back: <strong className="tabular text-2xl text-rule-deep">69%</strong> of people with a denied claim didn't know they had a legal right to appeal, and 85% never filed one.</>,
    ],
    checkTab: "Check your own",
    checkT: "The surest way to know if you overpaid is to check your own paperwork.",
    checkClaim: "Explain a claim",
    checkClaimP: "We'll flag duplicates, surprise bills and preventive care that should have been free.",
    checkCalc: "Work out what you should owe",
    checkCalcP: "Compare the calculator's answer with what you were billed.",
    ctaT: "Appeals work more often than people think. It's worth asking.",
    ctaP: "Start with your paperwork. We'll help you see whether something's wrong.",
    cta: "Explain my claim",
    fine: "Figures come from the sources listed and may have been updated since. Check the source for the latest numbers. HealthCare.gov figures cover plans sold on the federal marketplace only, not employer plans or state marketplaces.",
  },
  es: {
    title: "Las cifras",
    lead: "Las aseguradoras niegan muchos reclamos y muy poca gente reclama. Cuando la gente sí reclama, muchas veces funciona.",
    source: "Fuente:",
    denialsT: "Las negaciones son comunes",
    oneIn5: "1 de cada 5",
    denialsP: "reclamos dentro de la red fueron negados por las aseguradoras en los planes de HealthCare.gov en 2023. Eso es cerca del 19% de 425 millones de reclamos.",
    gridLabel: "19 de 100 cuadros llenos: cerca de 19 de cada 100 reclamos dentro de la red fueron negados.",
    nobodyT: "Casi nadie apela",
    nobodyP: [<>De esos reclamos negados, la gente apeló </>, "menos de 1 de cada 100", <>. La mayoría simplemente paga o se queda sin la atención.</>],
    workT: "Pero apelar muchas veces funciona",
    workP: "Porcentaje de personas que obtuvieron un sí, al menos en parte, después de reclamar. Los resultados dependen del plan y del motivo de la negación.",
    maP: "En Medicare Advantage, más de 8 de cada 10 apelaciones de negaciones de autorización previa ganaron al menos en parte en 2023. Aun así, solo cerca del 12% de esas negaciones se apelaron.",
    note: "Quienes preguntaron casi siempre lograron algo.",
    bars: ["Medicare Advantage", "Planes de HealthCare.gov", "Disputaron una factura"],
    barsLabel: "Gráfica de barras. Apelaciones de autorización previa en Medicare Advantage: 82% revertidas. Apelaciones en planes de HealthCare.gov: 44% revertidas. Personas que disputaron una factura médica: al 38% se la redujeron o eliminaron.",
    legend: [
      ["Medicare Advantage:", "apelaciones de negaciones de autorización previa, revertidas total o parcialmente (2023)."],
      ["Planes de HealthCare.gov:", "apelaciones internas en las que la aseguradora no mantuvo su negación (2023)."],
      ["Disputaron una factura:", "adultos asegurados que impugnaron una factura o negación y se la redujeron o eliminaron (encuesta de 2023)."],
    ],
    overpayT: "¿Cuánto paga la gente de más?",
    overpay: [
      <>La verdad, nadie sabe el total exacto. No hay un conteo nacional confiable del dinero que la gente pagó sin deberlo, y no vamos a inventar uno. Esto es lo que sí muestran los estudios.</>,
      <>A finales de 2021, la gente en EE. UU. debía al menos <strong className="tabular text-2xl text-rule-deep">$220 mil millones</strong> en deudas médicas, y unos 20 millones de adultos debían parte de esa cantidad.</>,
      <>Los errores son parte del problema. Los cálculos de cuántas facturas o reclamos tienen un error van desde cerca del <strong className="tabular">7%</strong> (datos de reclamos de la Asociación Médica Estadounidense, 2013) hasta el <strong className="tabular">80%</strong> (un cálculo de la industria hecho por defensores de facturación, a quienes se les paga por encontrar errores). Todos dicen que vale la pena revisar la suya.</>,
      <>Y mucha gente paga sin saber que podía reclamar: el <strong className="tabular text-2xl text-rule-deep">69%</strong> de las personas con un reclamo negado no sabía que tenía el derecho legal de apelar, y el 85% nunca apeló.</>,
    ],
    checkTab: "Revise lo suyo",
    checkT: "La forma más segura de saber si pagó de más es revisar sus propios papeles.",
    checkClaim: "Explicar un reclamo",
    checkClaimP: "Le avisamos de cobros duplicados, facturas sorpresa y cuidado preventivo que debió ser gratis.",
    checkCalc: "Calcular lo que debería deber",
    checkCalcP: "Compare el resultado de la calculadora con lo que le cobraron.",
    ctaT: "Apelar funciona más de lo que la gente cree. Vale la pena preguntar.",
    ctaP: "Empiece con sus papeles. Le ayudamos a ver si algo está mal.",
    cta: "Explicar mi reclamo",
    fine: "Las cifras vienen de las fuentes indicadas y pueden haberse actualizado. Revise la fuente para ver los números más recientes. Las cifras de HealthCare.gov solo incluyen los planes del mercado federal, no los planes del trabajo ni los mercados estatales.",
  },
};

function Cite({ s }: { s: Source }) {
  const t = useT(COPY);
  return (
    <p className="mt-4 border-t border-dashed border-line pt-3 text-[0.8rem] text-ink-soft">
      {t.source}{" "}
      <a href={s.url} target="_blank" rel="noreferrer" className="underline hover:text-enamel-ink">
        {s.label}
      </a>
    </p>
  );
}

function Big({ value, color = "text-ink" }: { value: string; color?: string }) {
  return <p className={`tabular text-[3.2rem] leading-none font-bold tracking-tight sm:text-6xl ${color}`}>{value}</p>;
}

/* 100 squares: how many in-network claims get denied. */
function HundredGrid({ filled, label }: { filled: number; label: string }) {
  return (
    <div role="img" aria-label={label} className="grid w-full max-w-[15rem] grid-cols-10 gap-1">
      {Array.from({ length: 100 }, (_, i) => (
        <span key={i} className={`aspect-square rounded-[2px] ${i < filled ? "bg-rule" : "bg-enamel-soft"}`} />
      ))}
    </div>
  );
}

const VALUES = [82, 44, 38];

export function Numbers() {
  const t = useT(COPY);
  const data = t.bars.map((short, i) => ({ short, value: VALUES[i] }));
  return (
    <>
      <PageHead title={t.title} lead={t.lead} />
      <div className="mx-auto -mt-8 grid max-w-6xl gap-6 px-4 sm:px-6">
        {/* Row 1: denials and appeals */}
        <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
          <IndexCard title={t.denialsT} as="div">
            <div className="grid items-center gap-6 sm:grid-cols-[auto_1fr]">
              <div>
                <Big value={t.oneIn5} color="text-rule-deep" />
                <p className="mt-3 max-w-xs">{t.denialsP}</p>
              </div>
              <div className="flex justify-center sm:justify-end">
                <HundredGrid filled={19} label={t.gridLabel} />
              </div>
            </div>
            <Cite s={SOURCES.kffAca} />
          </IndexCard>
          <IndexCard title={t.nobodyT} as="div">
            <p className="text-lg">
              {t.nobodyP[0]}<strong className="tabular text-3xl">{t.nobodyP[1]}</strong>{t.nobodyP[2]}
            </p>
            <Cite s={SOURCES.kffAca} />
          </IndexCard>
        </div>

        {/* Row 2: appeals work */}
        <IndexCard title={t.workT} as="div">
          <div className="grid gap-8 lg:grid-cols-[1fr_1.3fr]">
            <div>
              <p className="max-w-md text-lg">{t.workP}</p>
              <p className="mt-4 max-w-md">{t.maP}</p>
              <p className="font-hand mt-4 max-w-sm text-xl leading-snug text-pen">{t.note}</p>
            </div>
            <div className="min-w-0">
              <div className="h-56 w-full" role="img" aria-label={t.barsLabel}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data} layout="vertical" margin={{ top: 4, right: 48, bottom: 4, left: 0 }} barCategoryGap={14}>
                    <XAxis type="number" domain={[0, 100]} hide />
                    <YAxis type="category" dataKey="short" width={160} tickLine={false} axisLine={false} tick={{ fill: C.ink, fontSize: 14, fontFamily: "Atkinson Hyperlegible" }} />
                    <Bar dataKey="value" radius={[0, 4, 4, 0]} background={{ fill: C.track, radius: 4 }} isAnimationActive={false}>
                      {data.map((d) => <Cell key={d.short} fill={C.bar} />)}
                      <LabelList dataKey="value" position="right" formatter={(v: unknown) => `${v}%`} style={{ fill: C.ink, fontFamily: "Atkinson Hyperlegible", fontWeight: 700, fontSize: 16 }} />
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <ul className="mt-2 grid gap-1 text-[0.85rem] text-ink-soft">
                {t.legend.map(([k, v]) => <li key={k}><strong className="text-ink">{k}</strong> {v}</li>)}
              </ul>
            </div>
          </div>
          <div className="mt-2 grid gap-x-6 sm:grid-cols-3">
            <Cite s={SOURCES.kffMa} />
            <Cite s={SOURCES.kffAca} />
            <Cite s={SOURCES.commonwealth} />
          </div>
        </IndexCard>

        {/* Row 3: the money question, told as prose with the figures inline */}
        <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
          <IndexCard title={t.overpayT} as="div">
            <div className="max-w-[62ch] space-y-4 text-[1.05rem]">
              {t.overpay.map((p, i) => <p key={i}>{p}</p>)}
            </div>
            <div className="grid gap-x-6 sm:grid-cols-2">
              <Cite s={SOURCES.kffDebt} />
              <Cite s={SOURCES.kffSurvey} />
            </div>
          </IndexCard>
          <div className="grid content-start gap-4">
            <span className="tab self-start bg-mustard">{t.checkTab}</span>
            <div className="index-card -mt-4 rounded-tl-none p-6">
              <p className="text-lg font-bold">{t.checkT}</p>
              <ul className="mt-4 grid gap-3">
                <li>
                  <Link to="/claim" className="font-bold text-enamel-ink underline">{t.checkClaim}</Link>
                  <span className="block text-[0.95rem] text-ink-soft">{t.checkClaimP}</span>
                </li>
                <li>
                  <Link to="/benefits" className="font-bold text-enamel-ink underline">{t.checkCalc}</Link>
                  <span className="block text-[0.95rem] text-ink-soft">{t.checkCalcP}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="index-card flex flex-wrap items-center justify-between gap-5 p-6 sm:p-8">
          <div className="max-w-xl">
            <h2 className="text-2xl sm:text-3xl">{t.ctaT}</h2>
            <p className="mt-2 text-ink-soft">{t.ctaP}</p>
          </div>
          <Link to="/claim" className="btn btn-primary text-lg">{t.cta} <ArrowRight aria-hidden="true" className="size-5" /></Link>
        </div>

        <p className="max-w-3xl text-[0.9rem] text-ink-soft">{t.fine}</p>
      </div>
    </>
  );
}
