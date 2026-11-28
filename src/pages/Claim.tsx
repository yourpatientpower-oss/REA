import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AlertTriangle, ArrowRight, CheckCircle2, Search } from "lucide-react";
import { Disclaimer, ErrorNote, IndexCard, PageHead, PrivacyNote, Spinner, Term } from "../components/ui";
import { MarkedDoc } from "../components/MarkedDoc";
import { askHelper, HelperError } from "../lib/api";
import { EXAMPLE_EOB, EXAMPLE_RESULT } from "../data/examples";
import { DENIAL_CODES, lookupCode } from "../data/codes";
import type { ClaimExplanation } from "../../shared/schemas";

type FormFields = { provider: string; service: string; billed: string; allowed: string; planPaid: string; youOwe: string; codes: string; notes: string };
const EMPTY_FORM: FormFields = { provider: "", service: "", billed: "", allowed: "", planPaid: "", youOwe: "", codes: "", notes: "" };

const FORM_LABELS: { key: keyof FormFields; label: React.ReactNode; placeholder: string; wide?: boolean }[] = [
  { key: "provider", label: <Term id="provider">Provider</Term>, placeholder: "e.g. Lakeside Imaging Center" },
  { key: "service", label: "Service", placeholder: "e.g. MRI of lower back" },
  { key: "billed", label: "Amount billed", placeholder: "e.g. $1,840.00" },
  { key: "allowed", label: <Term id="allowed-amount">Allowed amount</Term>, placeholder: "e.g. $0.00" },
  { key: "planPaid", label: "Plan paid", placeholder: "e.g. $0.00" },
  { key: "youOwe", label: "You owe (patient responsibility)", placeholder: "e.g. $1,840.00" },
  { key: "codes", label: <><Term id="remark-code">Denial or remark codes</Term></>, placeholder: "e.g. CO-197" },
  { key: "notes", label: "Anything else on the statement", placeholder: "Any message or reason written on the statement", wide: true },
];

function formToText(f: FormFields): string {
  return [
    f.provider && `Provider: ${f.provider}`,
    f.service && `Service: ${f.service}`,
    f.billed && `Amount billed: ${f.billed}`,
    f.allowed && `Allowed amount: ${f.allowed}`,
    f.planPaid && `Plan paid: ${f.planPaid}`,
    f.youOwe && `Patient responsibility: ${f.youOwe}`,
    f.codes && `Remark codes: ${f.codes}`,
    f.notes && `Notes: ${f.notes}`,
  ].filter(Boolean).join("\n");
}

const STATUS: Record<ClaimExplanation["status"], { label: string; cls: string }> = {
  paid: { label: "Paid", cls: "bg-ok-bg text-ok" },
  partly_paid: { label: "Partly paid", cls: "bg-warn-bg text-warn" },
  denied: { label: "Denied", cls: "bg-[#fde4e1] text-rule-deep" },
  unclear: { label: "Not clear yet", cls: "bg-ground-deep text-ink-soft" },
};

function Results({ result, text, isExample }: { result: ClaimExplanation; text: string; isExample: boolean }) {
  const navigate = useNavigate();
  const status = STATUS[result.status];
  return (
    <div className="grid gap-5" aria-live="polite">
      <div className="index-card deal-in grid gap-3 px-6 py-5 sm:grid-cols-[auto_1fr_auto] sm:items-center sm:gap-x-4">
        <div className="flex items-center justify-between gap-3 sm:contents">
          <span className={`justify-self-start rounded-full px-3 py-1 text-sm font-bold ${status.cls}`}>{status.label}</span>
          {isExample && <span className="font-typed rounded border border-dashed border-rule px-2 py-0.5 text-xs font-bold text-rule sm:order-last">EXAMPLE</span>}
        </div>
        <h2 className="min-w-0 text-2xl sm:text-[1.7rem]">{result.headline}</h2>
      </div>

      <div className="deal-in" style={{ animationDelay: "60ms" }}>
        <MarkedDoc text={text} highlights={result.highlights} label={isExample ? "Example statement" : undefined} />
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <IndexCard num={1} title="What happened" className="deal-in" style={{ animationDelay: "120ms" }}>
          <p>{result.what_happened}</p>
        </IndexCard>
        <IndexCard
          num={2}
          title="What you owe"
          aside={<span className="font-typed tabular text-lg font-bold text-rule-deep">{result.what_you_owe.amount}</span>}
          className="deal-in"
          style={{ animationDelay: "180ms" }}
        >
          <p>{result.what_you_owe.explanation}</p>
        </IndexCard>
        <IndexCard num={3} title="Anything look off?" className="deal-in" style={{ animationDelay: "240ms" }}>
          {result.looks_off.length === 0 ? (
            <p className="flex gap-2"><CheckCircle2 aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-ok" /> Nothing stands out. It still never hurts to compare it with your bill.</p>
          ) : (
            <ul className="grid gap-3">
              {result.looks_off.map((l) => (
                <li key={l.issue} className="flex gap-2.5">
                  <AlertTriangle aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-warn" />
                  <span><strong>{l.issue}.</strong> <span className="text-ink-soft">{l.why}</span></span>
                </li>
              ))}
            </ul>
          )}
        </IndexCard>
        <IndexCard num={4} title="Your next steps" className="deal-in" style={{ animationDelay: "300ms" }}>
          <ol className="grid gap-2.5">
            {result.next_steps.map((s, i) => (
              <li key={s} className="flex gap-3">
                <span className="font-typed font-bold text-rule">{String.fromCharCode(97 + i)}.</span>
                <span>{s}</span>
              </li>
            ))}
          </ol>
        </IndexCard>
      </div>

      <div className="index-card deal-in flex flex-wrap items-center justify-between gap-4 px-6 py-5" style={{ animationDelay: "360ms" }}>
        <div className="max-w-xl">
          <p className="font-bold">{result.appeal_worth_it ? "This looks worth appealing." : "You may not need an appeal for this one."}</p>
          <p className="mt-1 text-[0.95rem] text-ink-soft">{result.double_check}</p>
        </div>
        <button
          type="button"
          className={result.appeal_worth_it ? "btn btn-primary" : "btn btn-quiet"}
          onClick={() => navigate("/appeal", { state: { prefill: result.appeal_prefill } })}
        >
          Turn this into an appeal <ArrowRight aria-hidden="true" className="size-5" />
        </button>
      </div>
    </div>
  );
}

function CodeLookup() {
  const [q, setQ] = useState("");
  const hit = lookupCode(q);
  return (
    <section aria-labelledby="codes" className="mt-16">
      <h2 id="codes" className="text-3xl sm:text-4xl">Look up a denial code</h2>
      <p className="mt-3 max-w-2xl text-lg text-ink-soft">
        Codes like CO-50 appear on your EOB to explain a decision. <strong>CO</strong> usually means the provider can't bill you
        for it. <strong>PR</strong> means it's your share.
      </p>
      <div className="mt-6 grid gap-6">
        <div className="grid gap-4 lg:grid-cols-[22rem_1fr] lg:items-start">
          <div>
          <label htmlFor="code-q" className="label">Type a code</label>
          <div className="relative">
            <Search aria-hidden="true" className="absolute top-1/2 left-3 size-5 -translate-y-1/2 text-ink-soft" />
            <input id="code-q" className="field font-typed pl-10 uppercase" placeholder="CO-197" value={q} onChange={(e) => setQ(e.target.value)} />
          </div>
          </div>
          <div aria-live="polite">
            {!q && <p className="font-hand pt-8 text-xl text-pen">Type a code, or tap one in the table below.</p>}
            {q && !hit && <p className="pt-8 text-ink-soft">We don't have that code in our list. Paste your statement above and we'll explain it.</p>}
            {hit && (
              <IndexCard title={hit.short} aside={<span className="font-typed font-bold text-rule">{hit.code}</span>} as="div" className="deal-in">
                <p>{hit.plain}</p>
                <p className="mt-3 text-[0.95rem]"><strong>What to do:</strong> {hit.whatToDo}</p>
              </IndexCard>
            )}
          </div>
        </div>
        <div className="index-card min-w-0 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-[0.92rem]">
              <caption className="sr-only">Common denial and remark codes</caption>
              <thead className="sticky top-0 bg-white">
                <tr className="card-rule">
                  <th scope="col" className="px-5 py-3">Code</th>
                  <th scope="col" className="px-3 py-3">What it means</th>
                  <th scope="col" className="hidden px-5 py-3 sm:table-cell">Worth appealing?</th>
                </tr>
              </thead>
              <tbody>
                {DENIAL_CODES.map((c) => (
                  <tr key={c.code} className="border-t border-line/70 align-top hover:bg-ground/60">
                    <td className="px-5 py-2.5 whitespace-nowrap"><button type="button" className="font-typed font-bold text-rule underline decoration-dotted" onClick={() => setQ(c.code)}>{c.code}</button></td>
                    <td className="px-3 py-2.5"><strong>{c.short}.</strong> <span className="text-ink-soft">{c.plain}</span></td>
                    <td className="hidden px-5 py-2.5 whitespace-nowrap sm:table-cell">
                      {c.appealable === "often" ? "Often" : c.appealable === "sometimes" ? "Sometimes" : "Fix it first"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Claim() {
  const [mode, setMode] = useState<"paste" | "form">("paste");
  const [text, setText] = useState(EXAMPLE_EOB);
  const [form, setForm] = useState<FormFields>(EMPTY_FORM);
  const [state, setState] = useState<"example" | "loading" | "done" | "error">("example");
  const [error, setError] = useState("");
  const [result, setResult] = useState<{ data: ClaimExplanation; text: string }>({ data: EXAMPLE_RESULT, text: EXAMPLE_EOB });

  async function run(e: React.FormEvent) {
    e.preventDefault();
    const input = mode === "paste" ? text.trim() : formToText(form);
    if (input.length < 15) {
      setError(mode === "paste" ? "Paste the text from your statement or letter first." : "Fill in at least the service and the amounts.");
      setState("error");
      return;
    }
    setState("loading");
    try {
      const data = await askHelper({ task: "claim", text: input });
      setResult({ data, text: input });
      setState("done");
      requestAnimationFrame(() => document.getElementById("result")?.scrollIntoView({ behavior: "smooth", block: "start" }));
    } catch (err) {
      setError(err instanceof HelperError ? err.message : "Something went wrong. Please try again.");
      setState("error");
    }
  }

  return (
    <>
      <PageHead
        title="Make sense of a claim"
        lead={<>Paste your <Term id="eob">Explanation of Benefits</Term>, denial letter or bill. We'll mark up the important parts and tell you what it means, in plain words.</>}
      />
      <div className="mx-auto -mt-8 max-w-6xl px-4 sm:px-6">
        <div className="index-card">
          <div role="tablist" aria-label="How do you want to add your claim?" className="flex gap-1 border-b border-line px-4 pt-3 sm:px-6">
            {(["paste", "form"] as const).map((m) => (
              <button
                key={m}
                role="tab"
                type="button"
                id={`tab-${m}`}
                aria-selected={mode === m}
                aria-controls="claim-panel"
                onClick={() => setMode(m)}
                className={`-mb-px rounded-t-md border-x border-t px-4 py-2.5 font-bold transition-colors ${
                  mode === m ? "border-line bg-white text-ink" : "border-transparent text-ink-soft hover:text-enamel"
                }`}
              >
                {m === "paste" ? "Paste the text" : "Fill in a form"}
              </button>
            ))}
          </div>
          <form id="claim-panel" role="tabpanel" aria-labelledby={`tab-${mode}`} onSubmit={run} className="grid gap-5 p-5 sm:p-6">
            {mode === "paste" ? (
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <label htmlFor="claim-text" className="label">Your statement or letter</label>
                  <span className="flex gap-4 text-[0.9rem]">
                    <button type="button" className="font-bold text-pen underline" onClick={() => setText(EXAMPLE_EOB)}>Use the example</button>
                    <button type="button" className="font-bold text-pen underline" onClick={() => setText("")}>Clear</button>
                  </span>
                </div>
                <textarea
                  id="claim-text"
                  rows={9}
                  className="field font-typed text-[0.85rem] leading-relaxed"
                  placeholder="Copy and paste everything from your EOB or denial letter here…"
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  aria-invalid={state === "error"}
                  aria-describedby="claim-hint"
                />
                <span id="claim-hint" className="hint">Tip: on a PDF, select all the text (Ctrl+A or ⌘+A), copy it, and paste it here. Messy is fine.</span>
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {FORM_LABELS.map((f) => (
                  <div key={f.key} className={f.wide ? "sm:col-span-2 lg:col-span-4" : ""}>
                    <label htmlFor={`f-${f.key}`} className="label">{f.label}</label>
                    <input id={`f-${f.key}`} className="field" placeholder={f.placeholder} value={form[f.key]} onChange={(e) => setForm((v) => ({ ...v, [f.key]: e.target.value }))} />
                  </div>
                ))}
              </div>
            )}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <PrivacyNote className="max-w-xl" />
              <button type="submit" className="btn btn-primary text-lg" disabled={state === "loading"}>
                {state === "loading" ? <Spinner label="Reading your claim…" /> : <>Explain my claim <ArrowRight aria-hidden="true" className="size-5" /></>}
              </button>
            </div>
            {state === "error" && <ErrorNote>{error}</ErrorNote>}
          </form>
        </div>

        <section id="result" aria-label="Your claim, explained" className="mt-10">
          {state === "example" && (
            <p className="font-hand mb-3 text-xl text-pen">Here's what you'll get, using the example statement above ↓</p>
          )}
          <Results result={result.data} text={result.text} isExample={state === "example" || (state !== "done" && result.data === EXAMPLE_RESULT)} />
        </section>

        <CodeLookup />
        <Disclaimer className="mt-12 max-w-3xl" />
      </div>
    </>
  );
}
