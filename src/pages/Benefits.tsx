import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Disclaimer, ErrorNote, IndexCard, PageHead, PrivacyNote, Spinner, Term } from "../components/ui";
import { estimateCost, money, type CostInput } from "../lib/calc";
import { askHelper, HelperError } from "../lib/api";
import type { BenefitsSummary } from "../../shared/schemas";

const EXPLAINERS = [
  {
    id: "deductible",
    title: "Deductible",
    body: "What you pay each year before your plan starts sharing the cost. It resets every plan year.",
    example: "Deductible $1,500 → you pay the first $1,500 of covered care.",
  },
  {
    id: "copay",
    title: "Copay",
    body: "A set price for a visit or prescription, like $30. You pay it even if you haven't met your deductible, on most plans.",
    example: "Specialist $50 → you hand over $50 at the front desk.",
  },
  {
    id: "coinsurance",
    title: "Coinsurance",
    body: "Your percentage share of a bill after the deductible. Your plan pays the rest.",
    example: "20% of a $500 bill → you pay $100, the plan pays $400.",
  },
  {
    id: "out-of-pocket-maximum",
    title: "Out-of-pocket maximum",
    body: "The most you'll pay for covered, in-network care in one year. After that, the plan pays 100%.",
    example: "Max $6,000 → a $40,000 surgery can't cost you more than $6,000 that year.",
  },
  {
    id: "in-network",
    title: "In-network vs. out-of-network",
    body: "In-network providers have agreed to your plan's prices. Out-of-network care costs more, or may not be covered at all.",
    example: "Same MRI: $250 in-network, $1,100 out-of-network.",
  },
  {
    id: "prior-authorization",
    title: "Prior authorization",
    body: "Some care needs your plan's OK before you get it. Skip it, and the plan may refuse to pay.",
    example: "MRIs, surgeries and some medicines often need it.",
  },
  {
    id: "preventive-care",
    title: "Preventive care",
    body: "Many checkups, screenings and shots must cost you $0 when you see an in-network provider.",
    example: "Yearly physical, flu shot, many cancer screenings: $0.",
  },
];

const DEFAULTS: CostInput = { bill: 2000, deductible: 1500, deductibleMet: 500, coinsurance: 20, oopMax: 6000, oopSpent: 500 };

const FIELDS: { key: keyof CostInput; label: React.ReactNode; hint: string; prefix?: string; suffix?: string }[] = [
  { key: "bill", label: <>Bill amount (the <Term id="allowed-amount">allowed amount</Term>)</>, hint: "Use the allowed amount from your EOB if you have it.", prefix: "$" },
  { key: "deductible", label: <>Your yearly <Term id="deductible">deductible</Term></>, hint: "On your insurance card or plan summary.", prefix: "$" },
  { key: "deductibleMet", label: "Already paid toward your deductible this year", hint: "Check your insurer's website or app.", prefix: "$" },
  { key: "coinsurance", label: <>Your <Term id="coinsurance">coinsurance</Term></>, hint: "The percent you pay after the deductible. Often 20%.", suffix: "%" },
  { key: "oopMax", label: <>Your <Term id="out-of-pocket-maximum">out-of-pocket maximum</Term></>, hint: "Leave at 0 if you don't know it.", prefix: "$" },
  { key: "oopSpent", label: "Already paid toward that maximum this year", hint: "Includes deductible, copays and coinsurance.", prefix: "$" },
];

function Calculator() {
  const [values, setValues] = useState<Record<keyof CostInput, string>>(
    Object.fromEntries(Object.entries(DEFAULTS).map(([k, v]) => [k, String(v)])) as Record<keyof CostInput, string>,
  );
  const nums = useMemo(
    () => Object.fromEntries(Object.entries(values).map(([k, v]) => [k, parseFloat(v.replace(/[$,%\s]/g, "")) || 0])) as CostInput,
    [values],
  );
  const result = useMemo(() => estimateCost(nums), [nums]);
  const yourPct = nums.bill > 0 ? Math.round((result.you / nums.bill) * 100) : 0;

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1.05fr]">
      <IndexCard title="Your numbers" as="div">
        <form className="grid gap-5 sm:grid-cols-2" onSubmit={(e) => e.preventDefault()} aria-describedby="calc-note">
          {FIELDS.map((f) => (
            <div key={f.key} className={f.key === "bill" ? "sm:col-span-2" : ""}>
              <label htmlFor={`calc-${f.key}`} className="label">{f.label}</label>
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
              <span className="hint">{f.hint}</span>
            </div>
          ))}
        </form>
        <p id="calc-note" className="mt-4 text-[0.85rem] text-ink-soft">
          This is an estimate for one in-network bill. Copays, out-of-network care and plan rules can change the real number.
        </p>
      </IndexCard>

      <div aria-live="polite" className="grid content-start gap-4">
        <div className="index-card p-6">
          <p className="text-ink-soft">For this {money(nums.bill)} bill</p>
          <div className="mt-2 flex flex-wrap items-end gap-x-8 gap-y-3">
            <div>
              <p className="text-sm font-bold text-rule-deep">You pay about</p>
              <p className="font-typed tabular text-5xl font-bold">{money(result.you)}</p>
            </div>
            <div>
              <p className="text-sm font-bold text-enamel">Your plan pays</p>
              <p className="font-typed tabular text-3xl font-bold text-enamel">{money(result.plan)}</p>
            </div>
          </div>
          <div className="mt-5 flex h-4 overflow-hidden rounded-full bg-enamel-soft" role="img" aria-label={`You pay ${yourPct} percent, your plan pays ${100 - yourPct} percent`}>
            <div className="bg-rule transition-[width] duration-500" style={{ width: `${yourPct}%` }} />
            <div className="flex-1 bg-enamel" />
          </div>
          <div className="mt-1.5 flex justify-between text-xs text-ink-soft tabular">
            <span>You {yourPct}%</span>
            <span>Plan {100 - yourPct}%</span>
          </div>
        </div>
        <ol className="grid gap-3">
          {result.steps.map((s, i) => (
            <li key={s.label} className="index-card flex gap-4 p-4">
              <span className="font-typed text-lg font-bold text-rule">{i + 1}.</span>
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
  const [text, setText] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [error, setError] = useState("");
  const [result, setResult] = useState<BenefitsSummary | null>(null);

  async function run(e: React.FormEvent) {
    e.preventDefault();
    if (text.trim().length < 20) {
      setError("Paste a bit more text from your plan, at least a few lines.");
      setState("error");
      return;
    }
    setState("loading");
    try {
      setResult(await askHelper({ task: "benefits", text }));
      setState("done");
    } catch (err) {
      setError(err instanceof HelperError ? err.message : "Something went wrong. Please try again.");
      setState("error");
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <IndexCard title="Paste from your plan" as="div">
        <form onSubmit={run} className="grid gap-4">
          <div>
            <label htmlFor="sbc" className="label">Text from your <Term id="summary-of-benefits-and-coverage">Summary of Benefits and Coverage</Term></label>
            <textarea
              id="sbc"
              rows={10}
              className="field font-typed text-[0.85rem]"
              placeholder="Paste the cost table from your plan's Summary of Benefits here…"
              value={text}
              onChange={(e) => setText(e.target.value)}
              aria-invalid={state === "error" && text.trim().length < 20}
            />
            <button type="button" className="mt-2 text-[0.9rem] font-bold text-pen underline" onClick={() => setText(SAMPLE_SBC)}>
              Try it with an example plan
            </button>
          </div>
          <PrivacyNote />
          <div>
            <button type="submit" className="btn btn-primary" disabled={state === "loading"}>
              {state === "loading" ? <Spinner label="Reading your plan…" /> : "Explain my plan"}
            </button>
          </div>
          {state === "error" && <ErrorNote>{error}</ErrorNote>}
        </form>
      </IndexCard>
      <div aria-live="polite">
        {state === "done" && result ? (
          <div className="grid gap-4">
            <IndexCard title={`Your plan in plain English${result.plan_type && result.plan_type !== "Not stated" ? ` · ${result.plan_type}` : ""}`} className="deal-in">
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
              <IndexCard title="Good to know" className="deal-in" style={{ animationDelay: "80ms" }}>
                <ul className="list-disc space-y-1.5 pl-5">{result.good_to_know.map((g) => <li key={g}>{g}</li>)}</ul>
              </IndexCard>
              <IndexCard title="Watch out for" className="deal-in" style={{ animationDelay: "160ms" }}>
                <ul className="list-disc space-y-1.5 pl-5">{result.watch_out.map((g) => <li key={g}>{g}</li>)}</ul>
              </IndexCard>
            </div>
            <IndexCard title="Questions to ask your plan" className="deal-in" style={{ animationDelay: "240ms" }}>
              <ul className="list-disc space-y-1.5 pl-5">{result.questions_to_ask.map((g) => <li key={g}>{g}</li>)}</ul>
            </IndexCard>
          </div>
        ) : (
          <div className="grid h-full min-h-60 place-items-center rounded-md border-2 border-dashed border-[#a9bdb2] p-8 text-center text-ink-soft">
            <p className="max-w-xs">
              Your plain-English summary will show up here: the key costs, what's covered well, and what to watch out for.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export function Benefits() {
  return (
    <>
      <PageHead
        title="Understand my benefits"
        lead="Health insurance has its own language. Here's what the main words mean, and a calculator to see what a bill will cost you."
      />
      <div className="mx-auto -mt-8 max-w-6xl px-4 sm:px-6">
        <section aria-labelledby="basics">
          <h2 id="basics" className="sr-only">The basics</h2>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {EXPLAINERS.map((e, i) => (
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
          <h2 id="calc" className="text-3xl sm:text-4xl">What will I pay?</h2>
          <p className="mt-3 max-w-2xl text-lg text-ink-soft">
            Change the numbers to match your plan. We'll walk you through each step, so you can see where the money goes.
          </p>
          <div className="mt-6"><Calculator /></div>
        </section>

        <section aria-labelledby="sbc-tool" className="mt-16">
          <h2 id="sbc-tool" className="text-3xl sm:text-4xl">Get your plan explained</h2>
          <p className="mt-3 max-w-2xl text-lg text-ink-soft">
            Paste text from your plan's Summary of Benefits and Coverage. You'll get the key numbers in plain words, and questions
            worth asking.
          </p>
          <div className="mt-6"><SummaryTool /></div>
        </section>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4">
          <Disclaimer className="max-w-3xl" />
          <Link to="/claim" className="btn btn-green">Next: explain a claim <ArrowRight aria-hidden="true" className="size-4" /></Link>
        </div>
      </div>
    </>
  );
}
