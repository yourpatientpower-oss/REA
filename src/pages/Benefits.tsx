import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Disclaimer, ErrorNote, IndexCard, PageHead, PrivacyNote, Spinner, Term } from "../components/ui";
import { estimateCost, money, type CostInput } from "../lib/calc";
import { askHelper, HelperError } from "../lib/api";
import type { BenefitsSummary } from "../../shared/schemas";
import { useLang, useT } from "../prefs";

const COPY = {
  en: {
    title: "Understand my benefits",
    lead: "Health insurance has its own language. Here's what the main words mean, and a calculator to see what a bill will cost you.",
    basics: "The basics",
    explainers: [
      { id: "deductible", title: "Deductible", body: "What you pay each year before your plan starts sharing the cost. It resets every plan year.", example: "Deductible $1,500 → you pay the first $1,500 of covered care." },
      { id: "copay", title: "Copay", body: "A set price for a visit or prescription, like $30. You pay it even if you haven't met your deductible, on most plans.", example: "Specialist $50 → you hand over $50 at the front desk." },
      { id: "coinsurance", title: "Coinsurance", body: "Your percentage share of a bill after the deductible. Your plan pays the rest.", example: "20% of a $500 bill → you pay $100, the plan pays $400." },
      { id: "out-of-pocket-maximum", title: "Out-of-pocket maximum", body: "The most you'll pay for covered, in-network care in one year. After that, the plan pays 100%.", example: "Max $6,000 → a $40,000 surgery can't cost you more than $6,000 that year." },
      { id: "in-network", title: "In-network vs. out-of-network", body: "In-network providers have agreed to your plan's prices. Out-of-network care costs more, or may not be covered at all.", example: "Same MRI: $250 in-network, $1,100 out-of-network." },
      { id: "prior-authorization", title: "Prior authorization", body: "Some care needs your plan's OK before you get it. Skip it, and the plan may refuse to pay.", example: "MRIs, surgeries and some medicines often need it." },
      { id: "preventive-care", title: "Preventive care", body: "Many checkups, screenings and shots must cost you $0 when you see an in-network provider.", example: "Yearly physical, flu shot, many cancer screenings: $0." },
    ],
    calcH: "What will I pay?",
    calcP: "Change the numbers to match your plan. We'll walk you through each step, so you can see where the money goes.",
    yourNumbers: "Your numbers",
    fields: {
      bill: [<>Bill amount (the <Term id="allowed-amount">allowed amount</Term>)</>, "Use the allowed amount from your EOB if you have it."],
      deductible: [<>Your yearly <Term id="deductible">deductible</Term></>, "On your insurance card or plan summary."],
      deductibleMet: ["Already paid toward your deductible this year", "Check your insurer's website or app."],
      coinsurance: [<>Your <Term id="coinsurance">coinsurance</Term></>, "The percent you pay after the deductible. Often 20%."],
      oopMax: [<>Your <Term id="out-of-pocket-maximum">out-of-pocket maximum</Term></>, "Leave at 0 if you don't know it."],
      oopSpent: ["Already paid toward that maximum this year", "Includes deductible, copays and coinsurance."],
    } as Record<keyof CostInput, [React.ReactNode, string]>,
    calcNote: "This is an estimate for one in-network bill. Copays, out-of-network care and plan rules can change the real number.",
    forBill: (b: string) => `For this ${b} bill`,
    youPay: "You pay about",
    planPays: "Your plan pays",
    youPct: (n: number) => `You ${n}%`,
    planPct: (n: number) => `Plan ${n}%`,
    barLabel: (y: number) => `You pay ${y} percent, your plan pays ${100 - y} percent`,
    sbcH: "Get your plan explained",
    sbcP: "Paste text from your plan's Summary of Benefits and Coverage. You'll get the key numbers in plain words, and questions worth asking.",
    pasteTitle: "Paste from your plan",
    pasteLabel: <>Text from your <Term id="summary-of-benefits-and-coverage">Summary of Benefits and Coverage</Term></>,
    pastePh: "Paste the cost table from your plan's Summary of Benefits here…",
    tryExample: "Try it with an example plan",
    tooShort: "Paste a bit more text from your plan, at least a few lines.",
    generic: "Something went wrong. Please try again.",
    reading: "Reading your plan…",
    explain: "Explain my plan",
    planTitle: (pt: string) => `Your plan in plain English${pt ? ` · ${pt}` : ""}`,
    good: "Good to know",
    watch: "Watch out for",
    ask: "Questions to ask your plan",
    empty: "Your plain-English summary will show up here: the key costs, what's covered well, and what to watch out for.",
    next: "Next: explain a claim",
  },
  es: {
    title: "Entender mis beneficios",
    lead: "El seguro médico tiene su propio idioma. Aquí le explicamos las palabras principales y le damos una calculadora para ver cuánto le costará una factura.",
    basics: "Lo básico",
    explainers: [
      { id: "deductible", title: "Deducible", body: "Lo que usted paga cada año antes de que su plan empiece a compartir el costo. Se reinicia cada año del plan.", example: "Deducible de $1,500 → usted paga los primeros $1,500 de la atención cubierta." },
      { id: "copay", title: "Copago", body: "Un precio fijo por una visita o una receta, como $30. En la mayoría de los planes lo paga aunque no haya cubierto su deducible.", example: "Especialista $50 → usted paga $50 en la recepción." },
      { id: "coinsurance", title: "Coseguro", body: "Su porcentaje de una factura después del deducible. Su plan paga el resto.", example: "20% de una factura de $500 → usted paga $100 y el plan paga $400." },
      { id: "out-of-pocket-maximum", title: "Máximo de gastos de bolsillo", body: "Lo máximo que pagará en un año por atención cubierta dentro de la red. Después, el plan paga el 100%.", example: "Máximo de $6,000 → una cirugía de $40,000 no le puede costar más de $6,000 ese año." },
      { id: "in-network", title: "Dentro y fuera de la red", body: "Los proveedores dentro de la red aceptaron los precios de su plan. La atención fuera de la red cuesta más o quizá no esté cubierta.", example: "La misma resonancia: $250 dentro de la red, $1,100 fuera de la red." },
      { id: "prior-authorization", title: "Autorización previa", body: "Cierta atención necesita la aprobación de su plan antes de recibirla. Si no la pide, el plan puede negarse a pagar.", example: "Las resonancias, cirugías y algunos medicamentos suelen necesitarla." },
      { id: "preventive-care", title: "Cuidado preventivo", body: "Muchos chequeos, pruebas y vacunas deben costarle $0 con un proveedor dentro de la red.", example: "Chequeo anual, vacuna contra la gripe, muchas pruebas de cáncer: $0." },
    ],
    calcH: "¿Cuánto voy a pagar?",
    calcP: "Cambie los números para que coincidan con su plan. Le explicamos cada paso para que vea a dónde va el dinero.",
    yourNumbers: "Sus números",
    fields: {
      bill: [<>Monto de la factura (la <Term id="allowed-amount">cantidad permitida</Term>)</>, "Use la cantidad permitida de su EOB si la tiene."],
      deductible: [<>Su <Term id="deductible">deducible</Term> anual</>, "Está en su tarjeta del seguro o en el resumen del plan."],
      deductibleMet: ["Lo que ya pagó de su deducible este año", "Revise el sitio web o la app de su aseguradora."],
      coinsurance: [<>Su <Term id="coinsurance">coseguro</Term></>, "El porcentaje que paga después del deducible. Suele ser 20%."],
      oopMax: [<>Su <Term id="out-of-pocket-maximum">máximo de gastos de bolsillo</Term></>, "Déjelo en 0 si no lo sabe."],
      oopSpent: ["Lo que ya pagó de ese máximo este año", "Incluye deducible, copagos y coseguro."],
    } as Record<keyof CostInput, [React.ReactNode, string]>,
    calcNote: "Este es un cálculo aproximado para una factura dentro de la red. Los copagos, la atención fuera de la red y las reglas del plan pueden cambiar el número real.",
    forBill: (b: string) => `Para esta factura de ${b}`,
    youPay: "Usted paga unos",
    planPays: "Su plan paga",
    youPct: (n: number) => `Usted ${n}%`,
    planPct: (n: number) => `Plan ${n}%`,
    barLabel: (y: number) => `Usted paga el ${y} por ciento y su plan paga el ${100 - y} por ciento`,
    sbcH: "Que le expliquen su plan",
    sbcP: "Pegue texto del Resumen de Beneficios y Cobertura de su plan. Recibirá los números clave en palabras sencillas y preguntas que vale la pena hacer.",
    pasteTitle: "Pegue el texto de su plan",
    pasteLabel: <>Texto de su <Term id="summary-of-benefits-and-coverage">Resumen de Beneficios y Cobertura</Term></>,
    pastePh: "Pegue aquí la tabla de costos del Resumen de Beneficios de su plan…",
    tryExample: "Pruébelo con un plan de ejemplo",
    tooShort: "Pegue un poco más de texto de su plan, al menos unas líneas.",
    generic: "Algo salió mal. Inténtelo de nuevo.",
    reading: "Leyendo su plan…",
    explain: "Explicar mi plan",
    planTitle: (pt: string) => `Su plan en palabras sencillas${pt ? ` · ${pt}` : ""}`,
    good: "Bueno saber",
    watch: "Tenga cuidado con",
    ask: "Preguntas para su plan",
    empty: "Aquí aparecerá su resumen en palabras sencillas: los costos clave, lo que está bien cubierto y lo que debe vigilar.",
    next: "Siguiente: explicar un reclamo",
  },
};

const DEFAULTS: CostInput = { bill: 2000, deductible: 1500, deductibleMet: 500, coinsurance: 20, oopMax: 6000, oopSpent: 500 };
const FIELD_ORDER: { key: keyof CostInput; prefix?: string; suffix?: string }[] = [
  { key: "bill", prefix: "$" },
  { key: "deductible", prefix: "$" },
  { key: "deductibleMet", prefix: "$" },
  { key: "coinsurance", suffix: "%" },
  { key: "oopMax", prefix: "$" },
  { key: "oopSpent", prefix: "$" },
];

function Calculator() {
  const t = useT(COPY);
  const lang = useLang();
  const [values, setValues] = useState<Record<keyof CostInput, string>>(
    Object.fromEntries(Object.entries(DEFAULTS).map(([k, v]) => [k, String(v)])) as Record<keyof CostInput, string>,
  );
  const nums = useMemo(
    () => Object.fromEntries(Object.entries(values).map(([k, v]) => [k, parseFloat(v.replace(/[$,%\s]/g, "")) || 0])) as CostInput,
    [values],
  );
  const result = useMemo(() => estimateCost(nums, lang), [nums, lang]);
  const yourPct = nums.bill > 0 ? Math.round((result.you / nums.bill) * 100) : 0;

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1.05fr]">
      <IndexCard title={t.yourNumbers} as="div">
        <form className="grid gap-5 sm:grid-cols-2" onSubmit={(e) => e.preventDefault()} aria-describedby="calc-note">
          {FIELD_ORDER.map((f) => {
            const [label, hint] = t.fields[f.key];
            return (
              <div key={f.key} className={f.key === "bill" ? "sm:col-span-2" : ""}>
                <label htmlFor={`calc-${f.key}`} className="label">{label}</label>
                <div className="relative">
                  {f.prefix && <span aria-hidden="true" className="absolute top-1/2 left-3 -translate-y-1/2 text-ink-soft">{f.prefix}</span>}
                  <input
                    id={`calc-${f.key}`}
                    inputMode="decimal"
                    className={`field tabular ${f.prefix ? "pl-7" : ""} ${f.suffix ? "pr-8" : ""}`}
                    value={values[f.key]}
                    onChange={(e) => setValues((v) => ({ ...v, [f.key]: e.target.value }))}
                  />
                  {f.suffix && <span aria-hidden="true" className="absolute top-1/2 right-3 -translate-y-1/2 text-ink-soft">{f.suffix}</span>}
                </div>
                <span className="hint">{hint}</span>
              </div>
            );
          })}
        </form>
        <p id="calc-note" className="mt-4 text-[0.85rem] text-ink-soft">{t.calcNote}</p>
      </IndexCard>

      <div aria-live="polite" className="grid content-start gap-4">
        <div className="index-card p-6">
          <p className="text-ink-soft">{t.forBill(money(nums.bill))}</p>
          <div className="mt-2 flex flex-wrap items-end gap-x-8 gap-y-3">
            <div>
              <p className="text-sm font-bold text-rule-deep">{t.youPay}</p>
              <p className="font-typed tabular text-5xl font-bold">{money(result.you)}</p>
            </div>
            <div>
              <p className="text-sm font-bold text-enamel-ink">{t.planPays}</p>
              <p className="font-typed tabular text-3xl font-bold text-enamel-ink">{money(result.plan)}</p>
            </div>
          </div>
          <div className="mt-5 flex h-4 overflow-hidden rounded-full bg-enamel-soft" role="img" aria-label={t.barLabel(yourPct)}>
            <div className="bg-rule transition-[width] duration-500" style={{ width: `${yourPct}%` }} />
            <div className="flex-1 bg-enamel-ink" />
          </div>
          <div className="mt-1.5 flex justify-between text-xs text-ink-soft tabular">
            <span>{t.youPct(yourPct)}</span>
            <span>{t.planPct(100 - yourPct)}</span>
          </div>
        </div>
        <ol className="grid gap-3">
          {result.steps.map((s, i) => (
            <li key={s.label} className="index-card flex gap-4 p-4">
              <span className="font-typed text-lg font-bold text-rule-deep">{i + 1}.</span>
              <div>
                <p className="font-bold">{s.label}</p>
                <p className="mt-1 text-[0.95rem] text-ink-soft">{s.note}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

const SAMPLE_SBC = `Evergreen Choice PPO - Summary of Benefits and Coverage
Overall deductible: $1,500 individual / $3,000 family (in-network). $3,000 / $6,000 out-of-network.
Out-of-pocket limit: $6,000 individual / $12,000 family in-network.
Primary care visit: $25 copay. Specialist visit: $50 copay.
Preventive care/screening/immunization: No charge in-network.
Diagnostic test (x-ray, blood work): 20% coinsurance.
Imaging (CT/PET scans, MRIs): 20% coinsurance. Preauthorization required or benefit reduced by 50%.
Emergency room care: $350 copay per visit, then 20% coinsurance.
Generic drugs: $10 copay. Preferred brand drugs: $45 copay.
Services your plan generally does NOT cover: cosmetic surgery, dental care (adult), long-term care.`;

function SummaryTool() {
  const t = useT(COPY);
  const lang = useLang();
  const [text, setText] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [error, setError] = useState("");
  const [result, setResult] = useState<BenefitsSummary | null>(null);

  async function run(e: React.FormEvent) {
    e.preventDefault();
    if (text.trim().length < 20) {
      setError(t.tooShort);
      setState("error");
      return;
    }
    setState("loading");
    try {
      setResult(await askHelper({ task: "benefits", text, lang }));
      setState("done");
    } catch (err) {
      setError(err instanceof HelperError ? err.message : t.generic);
      setState("error");
    }
  }

  const pt = result?.plan_type && !/not stated|no se indica/i.test(result.plan_type) ? result.plan_type : "";

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <IndexCard title={t.pasteTitle} as="div">
        <form onSubmit={run} className="grid gap-4">
          <div>
            <label htmlFor="sbc" className="label">{t.pasteLabel}</label>
            <textarea
              id="sbc"
              rows={10}
              className="field font-typed text-[0.85rem]"
              placeholder={t.pastePh}
              value={text}
              onChange={(e) => setText(e.target.value)}
              aria-invalid={state === "error" && text.trim().length < 20}
            />
            <button type="button" className="mt-2 text-[0.9rem] font-bold text-pen underline" onClick={() => setText(SAMPLE_SBC)}>
              {t.tryExample}
            </button>
          </div>
          <PrivacyNote />
          <div>
            <button type="submit" className="btn btn-primary" disabled={state === "loading"}>
              {state === "loading" ? <Spinner label={t.reading} /> : t.explain}
            </button>
          </div>
          {state === "error" && <ErrorNote>{error}</ErrorNote>}
        </form>
      </IndexCard>
      <div aria-live="polite">
        {state === "done" && result ? (
          <div className="grid gap-4">
            <IndexCard title={t.planTitle(pt)} className="deal-in">
              <p>{result.overview}</p>
              <dl className="mt-4 grid gap-3">
                {result.key_numbers.map((k) => (
                  <div key={k.label} className="grid gap-x-4 border-t border-dashed border-line pt-3 sm:grid-cols-[10rem_1fr]">
                    <dt className="font-bold">{k.label}</dt>
                    <dd>
                      <span className="font-typed font-bold text-rule-deep">{k.value}</span>
                      <span className="block text-[0.95rem] text-ink-soft">{k.meaning}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            </IndexCard>
            <div className="grid gap-4 sm:grid-cols-2">
              <IndexCard title={t.good} className="deal-in" style={{ animationDelay: "80ms" }}>
                <ul className="list-disc space-y-1.5 pl-5">{result.good_to_know.map((g) => <li key={g}>{g}</li>)}</ul>
              </IndexCard>
              <IndexCard title={t.watch} className="deal-in" style={{ animationDelay: "160ms" }}>
                <ul className="list-disc space-y-1.5 pl-5">{result.watch_out.map((g) => <li key={g}>{g}</li>)}</ul>
              </IndexCard>
            </div>
            <IndexCard title={t.ask} className="deal-in" style={{ animationDelay: "240ms" }}>
              <ul className="list-disc space-y-1.5 pl-5">{result.questions_to_ask.map((g) => <li key={g}>{g}</li>)}</ul>
            </IndexCard>
          </div>
        ) : (
          <div className="grid h-full min-h-60 place-items-center rounded-md border-2 border-dashed border-line-strong p-8 text-center text-ink-soft">
            <p className="max-w-xs">{t.empty}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export function Benefits() {
  const t = useT(COPY);
  return (
    <>
      <PageHead title={t.title} lead={t.lead} />
      <div className="mx-auto -mt-8 max-w-6xl px-4 sm:px-6">
        <section aria-labelledby="basics">
          <h2 id="basics" className="sr-only">{t.basics}</h2>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {t.explainers.map((e, i) => (
              <li key={e.id} className={i === 0 ? "sm:col-span-2" : ""}>
                <IndexCard title={e.title} as="div" className="h-full">
                  <p>{e.body}</p>
                  <p className="font-typed mt-3 text-[0.85rem] font-bold text-rule-deep">{e.example}</p>
                </IndexCard>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="calc" className="mt-16">
          <h2 id="calc" className="text-3xl sm:text-4xl">{t.calcH}</h2>
          <p className="mt-3 max-w-2xl text-lg text-ink-soft">{t.calcP}</p>
          <div className="mt-6"><Calculator /></div>
        </section>

        <section aria-labelledby="sbc-tool" className="mt-16">
          <h2 id="sbc-tool" className="text-3xl sm:text-4xl">{t.sbcH}</h2>
          <p className="mt-3 max-w-2xl text-lg text-ink-soft">{t.sbcP}</p>
          <div className="mt-6"><SummaryTool /></div>
        </section>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4">
          <Disclaimer className="max-w-3xl" />
          <Link to="/claim" className="btn btn-green">{t.next} <ArrowRight aria-hidden="true" className="size-4" /></Link>
        </div>
      </div>
    </>
  );
}
