import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AlertTriangle, ArrowRight, CheckCircle2, Search } from "lucide-react";
import { Disclaimer, ErrorNote, IndexCard, PageHead, PrivacyNote, Spinner, Term } from "../components/ui";
import { MarkedDoc } from "../components/MarkedDoc";
import { askHelper, HelperError } from "../lib/api";
import { EXAMPLE_EOB, EXAMPLE_RESULT, EXAMPLE_RESULT_ES } from "../data/examples";
import { DENIAL_CODES, lookupCode, type DenialCode } from "../data/codes";
import { CODES_ES } from "../data/codes.es";
import type { ClaimExplanation } from "../../shared/schemas";
import { useLang, useT, type Lang } from "../prefs";

type FormFields = { provider: string; service: string; billed: string; allowed: string; planPaid: string; youOwe: string; codes: string; notes: string };
const EMPTY_FORM: FormFields = { provider: "", service: "", billed: "", allowed: "", planPaid: "", youOwe: "", codes: "", notes: "" };
const FORM_KEYS: { key: keyof FormFields; wide?: boolean }[] = [
  { key: "provider" }, { key: "service" }, { key: "billed" }, { key: "allowed" },
  { key: "planPaid" }, { key: "youOwe" }, { key: "codes" }, { key: "notes", wide: true },
];

const COPY = {
  en: {
    title: "Make sense of a claim",
    lead: <>Paste your <Term id="eob">Explanation of Benefits</Term>, denial letter or bill. We'll mark up the important parts and tell you what it means, in plain words.</>,
    form: {
      provider: [<Term id="provider">Provider</Term>, "e.g. Lakeside Imaging Center"],
      service: ["Service", "e.g. MRI of lower back"],
      billed: ["Amount billed", "e.g. $1,840.00"],
      allowed: [<Term id="allowed-amount">Allowed amount</Term>, "e.g. $0.00"],
      planPaid: ["Plan paid", "e.g. $0.00"],
      youOwe: ["You owe (patient responsibility)", "e.g. $1,840.00"],
      codes: [<Term id="remark-code">Denial or remark codes</Term>, "e.g. CO-197"],
      notes: ["Anything else on the statement", "Any message or reason written on the statement"],
    } as Record<keyof FormFields, [React.ReactNode, string]>,
    status: { paid: "Paid", partly_paid: "Partly paid", denied: "Denied", unclear: "Not clear yet" },
    example: "EXAMPLE",
    exampleStatement: "Example statement",
    happened: "What happened",
    owe: "What you owe",
    off: "Anything look off?",
    nothingOff: "Nothing stands out. It still never hurts to compare it with your bill.",
    steps: "Your next steps",
    worth: "This looks worth appealing.",
    notWorth: "You may not need an appeal for this one.",
    turn: "Turn this into an appeal",
    codesH: "Look up a denial code",
    codesP: <>Codes like CO-50 appear on your EOB to explain a decision. <strong>CO</strong> usually means the provider can't bill you for it. <strong>PR</strong> means it's your share.</>,
    typeCode: "Type a code",
    codePrompt: "Type a code, or tap one in the table below.",
    noCode: "We don't have that code in our list. Paste your statement above and we'll explain it.",
    whatToDo: "What to do:",
    caption: "Common denial and remark codes",
    thCode: "Code", thMeans: "What it means", thWorth: "Worth appealing?",
    appealable: { often: "Often", sometimes: "Sometimes", check: "Fix it first" },
    tablist: "How do you want to add your claim?",
    tabPaste: "Paste the text", tabForm: "Fill in a form",
    yourLetter: "Your statement or letter",
    useExample: "Use the example", clear: "Clear",
    placeholder: "Copy and paste everything from your EOB or denial letter here…",
    tip: "Tip: on a PDF, select all the text (Ctrl+A or ⌘+A), copy it, and paste it here. Messy is fine.",
    needPaste: "Paste the text from your statement or letter first.",
    needForm: "Fill in at least the service and the amounts.",
    generic: "Something went wrong. Please try again.",
    reading: "Reading your claim…",
    explain: "Explain my claim",
    resultLabel: "Your claim, explained",
    preview: "Here's what you'll get, using the example statement above ↓",
  },
  es: {
    title: "Entender un reclamo",
    lead: <>Pegue su <Term id="eob">Explicación de Beneficios</Term>, carta de negación o factura. Marcamos lo importante y le decimos qué significa, en palabras sencillas.</>,
    form: {
      provider: [<Term id="provider">Proveedor</Term>, "p. ej., Lakeside Imaging Center"],
      service: ["Servicio", "p. ej., resonancia de la espalda baja"],
      billed: ["Monto cobrado", "p. ej., $1,840.00"],
      allowed: [<Term id="allowed-amount">Cantidad permitida</Term>, "p. ej., $0.00"],
      planPaid: ["Lo que pagó el plan", "p. ej., $0.00"],
      youOwe: ["Lo que usted debe (patient responsibility)", "p. ej., $1,840.00"],
      codes: [<Term id="remark-code">Códigos de negación u observación</Term>, "p. ej., CO-197"],
      notes: ["Cualquier otra cosa del estado de cuenta", "Cualquier mensaje o motivo escrito en el estado de cuenta"],
    } as Record<keyof FormFields, [React.ReactNode, string]>,
    status: { paid: "Pagado", partly_paid: "Pagado en parte", denied: "Negado", unclear: "Todavía no está claro" },
    example: "EJEMPLO",
    exampleStatement: "Estado de cuenta de ejemplo",
    happened: "Qué pasó",
    owe: "Lo que debe",
    off: "¿Algo parece estar mal?",
    nothingOff: "No vemos nada raro. Aun así, nunca está de más compararlo con su factura.",
    steps: "Sus próximos pasos",
    worth: "Parece que vale la pena apelar.",
    notWorth: "Quizá no necesite apelar en este caso.",
    turn: "Convertir esto en una apelación",
    codesH: "Buscar un código de negación",
    codesP: <>Códigos como CO-50 aparecen en su EOB para explicar una decisión. <strong>CO</strong> normalmente significa que el proveedor no puede cobrárselo. <strong>PR</strong> significa que es su parte.</>,
    typeCode: "Escriba un código",
    codePrompt: "Escriba un código o toque uno en la tabla de abajo.",
    noCode: "No tenemos ese código en nuestra lista. Pegue su estado de cuenta arriba y se lo explicamos.",
    whatToDo: "Qué hacer:",
    caption: "Códigos comunes de negación y observación",
    thCode: "Código", thMeans: "Qué significa", thWorth: "¿Vale la pena apelar?",
    appealable: { often: "A menudo", sometimes: "A veces", check: "Primero corríjalo" },
    tablist: "¿Cómo quiere agregar su reclamo?",
    tabPaste: "Pegar el texto", tabForm: "Llenar un formulario",
    yourLetter: "Su estado de cuenta o carta",
    useExample: "Usar el ejemplo", clear: "Borrar",
    placeholder: "Copie y pegue aquí todo el texto de su EOB o carta de negación…",
    tip: "Consejo: en un PDF, seleccione todo el texto (Ctrl+A o ⌘+A), cópielo y péguelo aquí. No importa si queda desordenado.",
    needPaste: "Primero pegue el texto de su estado de cuenta o carta.",
    needForm: "Llene al menos el servicio y los montos.",
    generic: "Algo salió mal. Inténtelo de nuevo.",
    reading: "Leyendo su reclamo…",
    explain: "Explicar mi reclamo",
    resultLabel: "Su reclamo, explicado",
    preview: "Esto es lo que recibirá, con el estado de cuenta de ejemplo de arriba ↓",
  },
};

const STATUS_CLS: Record<ClaimExplanation["status"], string> = {
  paid: "bg-ok-bg text-ok",
  partly_paid: "bg-warn-bg text-warn",
  denied: "bg-danger-bg text-rule-deep",
  unclear: "bg-ground-deep text-ink-soft",
};

function localCode(c: DenialCode, lang: Lang): DenialCode {
  return lang === "es" && CODES_ES[c.code] ? { ...c, ...CODES_ES[c.code] } : c;
}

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

function Results({ result, text, isExample }: { result: ClaimExplanation; text: string; isExample: boolean }) {
  const navigate = useNavigate();
  const t = useT(COPY);
  return (
    <div className="grid gap-5" aria-live="polite">
      <div className="index-card deal-in grid gap-3 px-6 py-5 sm:grid-cols-[auto_1fr_auto] sm:items-center sm:gap-x-4">
        <div className="flex items-center justify-between gap-3 sm:contents">
          <span className={`justify-self-start rounded-full px-3 py-1 text-sm font-bold ${STATUS_CLS[result.status]}`}>{t.status[result.status]}</span>
          {isExample && <span className="font-typed rounded border border-dashed border-rule px-2 py-0.5 text-xs font-bold text-rule-deep sm:order-last">{t.example}</span>}
        </div>
        <h2 className="min-w-0 text-2xl sm:text-[1.7rem]">{result.headline}</h2>
      </div>

      <div className="deal-in" style={{ animationDelay: "60ms" }}>
        <MarkedDoc text={text} highlights={result.highlights} label={isExample ? t.exampleStatement : undefined} />
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <IndexCard num={1} title={t.happened} className="deal-in" style={{ animationDelay: "120ms" }}>
          <p>{result.what_happened}</p>
        </IndexCard>
        <IndexCard
          num={2}
          title={t.owe}
          aside={<span className="font-typed tabular text-lg font-bold text-rule-deep">{result.what_you_owe.amount}</span>}
          className="deal-in"
          style={{ animationDelay: "180ms" }}
        >
          <p>{result.what_you_owe.explanation}</p>
        </IndexCard>
        <IndexCard num={3} title={t.off} className="deal-in" style={{ animationDelay: "240ms" }}>
          {result.looks_off.length === 0 ? (
            <p className="flex gap-2"><CheckCircle2 aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-ok" /> {t.nothingOff}</p>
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
        <IndexCard num={4} title={t.steps} className="deal-in" style={{ animationDelay: "300ms" }}>
          <ol className="grid gap-2.5">
            {result.next_steps.map((s, i) => (
              <li key={s} className="flex gap-3">
                <span className="font-typed font-bold text-rule-deep">{String.fromCharCode(97 + i)}.</span>
                <span>{s}</span>
              </li>
            ))}
          </ol>
        </IndexCard>
      </div>

      <div className="index-card deal-in flex flex-wrap items-center justify-between gap-4 px-6 py-5" style={{ animationDelay: "360ms" }}>
        <div className="max-w-xl">
          <p className="font-bold">{result.appeal_worth_it ? t.worth : t.notWorth}</p>
          <p className="mt-1 text-[0.95rem] text-ink-soft">{result.double_check}</p>
        </div>
        <button
          type="button"
          className={result.appeal_worth_it ? "btn btn-primary" : "btn btn-quiet"}
          onClick={() => navigate("/appeal", { state: { prefill: result.appeal_prefill } })}
        >
          {t.turn} <ArrowRight aria-hidden="true" className="size-5" />
        </button>
      </div>
    </div>
  );
}

function CodeLookup() {
  const t = useT(COPY);
  const lang = useLang();
  const [q, setQ] = useState("");
  const found = lookupCode(q);
  const hit = found && localCode(found, lang);
  return (
    <section aria-labelledby="codes" className="mt-16">
      <h2 id="codes" className="text-3xl sm:text-4xl">{t.codesH}</h2>
      <p className="mt-3 max-w-2xl text-lg text-ink-soft">{t.codesP}</p>
      <div className="mt-6 grid gap-6">
        <div className="grid gap-4 lg:grid-cols-[22rem_1fr] lg:items-start">
          <div>
            <label htmlFor="code-q" className="label">{t.typeCode}</label>
            <div className="relative">
              <Search aria-hidden="true" className="absolute top-1/2 left-3 size-5 -translate-y-1/2 text-ink-soft" />
              <input id="code-q" className="field font-typed pl-10 uppercase" placeholder="CO-197" value={q} onChange={(e) => setQ(e.target.value)} />
            </div>
          </div>
          <div aria-live="polite">
            {!q && <p className="font-hand pt-8 text-xl text-pen">{t.codePrompt}</p>}
            {q && !hit && <p className="pt-8 text-ink-soft">{t.noCode}</p>}
            {hit && (
              <IndexCard title={hit.short} aside={<span className="font-typed font-bold text-rule-deep">{hit.code}</span>} as="div" className="deal-in">
                <p>{hit.plain}</p>
                <p className="mt-3 text-[0.95rem]"><strong>{t.whatToDo}</strong> {hit.whatToDo}</p>
              </IndexCard>
            )}
          </div>
        </div>
        <div className="index-card min-w-0 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-[0.92rem]">
              <caption className="sr-only">{t.caption}</caption>
              <thead className="sticky top-0 bg-card">
                <tr className="card-rule">
                  <th scope="col" className="px-5 py-3">{t.thCode}</th>
                  <th scope="col" className="px-3 py-3">{t.thMeans}</th>
                  <th scope="col" className="hidden px-5 py-3 sm:table-cell">{t.thWorth}</th>
                </tr>
              </thead>
              <tbody>
                {DENIAL_CODES.map((raw) => {
                  const c = localCode(raw, lang);
                  return (
                    <tr key={c.code} className="border-t border-line/70 align-top hover:bg-ground/60">
                      <td className="px-5 py-2.5 whitespace-nowrap"><button type="button" className="font-typed font-bold text-rule-deep underline decoration-dotted" onClick={() => setQ(c.code)}>{c.code}</button></td>
                      <td className="px-3 py-2.5"><strong>{c.short}.</strong> <span className="text-ink-soft">{c.plain}</span></td>
                      <td className="hidden px-5 py-2.5 whitespace-nowrap sm:table-cell">{t.appealable[c.appealable]}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Claim() {
  const t = useT(COPY);
  const lang = useLang();
  const [mode, setMode] = useState<"paste" | "form">("paste");
  const [text, setText] = useState(EXAMPLE_EOB);
  const [form, setForm] = useState<FormFields>(EMPTY_FORM);
  const [state, setState] = useState<"example" | "loading" | "done" | "error">("example");
  const [error, setError] = useState("");
  const [result, setResult] = useState<{ data: ClaimExplanation; text: string } | null>(null);

  const showingExample = !result;
  const shown = result ?? { data: lang === "es" ? EXAMPLE_RESULT_ES : EXAMPLE_RESULT, text: EXAMPLE_EOB };

  async function run(e: React.FormEvent) {
    e.preventDefault();
    const input = mode === "paste" ? text.trim() : formToText(form);
    if (input.length < 15) {
      setError(mode === "paste" ? t.needPaste : t.needForm);
      setState("error");
      return;
    }
    setState("loading");
    try {
      const data = await askHelper({ task: "claim", text: input, lang });
      setResult({ data, text: input });
      setState("done");
      requestAnimationFrame(() => document.getElementById("result")?.scrollIntoView({ behavior: "smooth", block: "start" }));
    } catch (err) {
      setError(err instanceof HelperError ? err.message : t.generic);
      setState("error");
    }
  }

  return (
    <>
      <PageHead title={t.title} lead={t.lead} />
      <div className="mx-auto -mt-8 max-w-6xl px-4 sm:px-6">
        <div className="index-card">
          <div role="tablist" aria-label={t.tablist} className="flex gap-1 border-b border-line px-4 pt-3 sm:px-6">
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
                  mode === m ? "border-line bg-card text-ink" : "border-transparent text-ink-soft hover:text-enamel-ink"
                }`}
              >
                {m === "paste" ? t.tabPaste : t.tabForm}
              </button>
            ))}
          </div>
          <form id="claim-panel" role="tabpanel" aria-labelledby={`tab-${mode}`} onSubmit={run} className="grid gap-5 p-5 sm:p-6">
            {mode === "paste" ? (
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <label htmlFor="claim-text" className="label">{t.yourLetter}</label>
                  <span className="flex gap-4 text-[0.9rem]">
                    <button type="button" className="font-bold text-pen underline" onClick={() => setText(EXAMPLE_EOB)}>{t.useExample}</button>
                    <button type="button" className="font-bold text-pen underline" onClick={() => setText("")}>{t.clear}</button>
                  </span>
                </div>
                <textarea
                  id="claim-text"
                  rows={9}
                  className="field font-typed text-[0.85rem] leading-relaxed"
                  placeholder={t.placeholder}
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  aria-invalid={state === "error"}
                  aria-describedby="claim-hint"
                />
                <span id="claim-hint" className="hint">{t.tip}</span>
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {FORM_KEYS.map((f) => {
                  const [label, ph] = t.form[f.key];
                  return (
                    <div key={f.key} className={f.wide ? "sm:col-span-2 lg:col-span-4" : ""}>
                      <label htmlFor={`f-${f.key}`} className="label">{label}</label>
                      <input id={`f-${f.key}`} className="field" placeholder={ph} value={form[f.key]} onChange={(e) => setForm((v) => ({ ...v, [f.key]: e.target.value }))} />
                    </div>
                  );
                })}
              </div>
            )}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <PrivacyNote className="max-w-xl" />
              <button type="submit" className="btn btn-primary text-lg" disabled={state === "loading"}>
                {state === "loading" ? <Spinner label={t.reading} /> : <>{t.explain} <ArrowRight aria-hidden="true" className="size-5" /></>}
              </button>
            </div>
            {state === "error" && <ErrorNote>{error}</ErrorNote>}
          </form>
        </div>

        <section id="result" aria-label={t.resultLabel} className="mt-10">
          {showingExample && <p className="font-hand mb-3 text-xl text-pen">{t.preview}</p>}
          <Results result={shown.data} text={shown.text} isExample={showingExample} />
        </section>

        <CodeLookup />
        <Disclaimer className="mt-12 max-w-3xl" />
      </div>
    </>
  );
}
