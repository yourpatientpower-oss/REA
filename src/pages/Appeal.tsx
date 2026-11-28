import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check, Copy, Download, FileDown, Printer } from "lucide-react";
import { Disclaimer, ErrorNote, IndexCard, PageHead, PrivacyNote, Spinner, Term } from "../components/ui";
import { askHelper, HelperError } from "../lib/api";
import { downloadDoc, downloadText, printLetter } from "../lib/download";
import type { AppealInput, ClaimExplanation } from "../../shared/schemas";
import { useLang, useT } from "../prefs";

const EMPTY: AppealInput = {
  full_name: "", address: "", phone: "", email: "",
  coverage_type: "employer", plan_name: "", member_id: "", group_number: "", claim_number: "", insurer_address: "",
  patient_name: "", provider: "", service: "", service_date: "", denial_date: "", amount: "",
  denial_reason: "", why_covered: "", urgent: false, documents: [],
};

/* Document values stay in English: they are listed in the letter the insurer reads. */
const DOCS = [
  "Copy of the denial / EOB",
  "Letter of medical necessity from my doctor",
  "Medical records or test results",
  "Physical therapy or treatment notes",
  "Itemized bill from the provider",
  "Proof of prior authorization request",
  "Pages from my plan documents",
  "Notes from phone calls (date, name, what was said)",
];

type Field = { key: keyof AppealInput; wide?: boolean; multiline?: boolean };
const STEP_FIELDS: Field[][] = [
  [{ key: "full_name" }, { key: "phone" }, { key: "address", wide: true }, { key: "email" }, { key: "patient_name" }],
  [{ key: "plan_name" }, { key: "member_id" }, { key: "group_number" }, { key: "claim_number" }, { key: "insurer_address", wide: true }],
  [{ key: "service", wide: true }, { key: "provider" }, { key: "amount" }, { key: "service_date" }, { key: "denial_date" }, { key: "denial_reason", wide: true, multiline: true }],
  [{ key: "why_covered", wide: true, multiline: true }],
];

const COVERAGE = ["employer", "marketplace", "medicare_advantage", "medicare", "medicaid", "not_sure"] as const;

const BASE_EXAMPLE = {
  ...EMPTY,
  full_name: "Dana Ruiz", address: "214 Alder Street, Portland, OR 97214", phone: "(503) 555-0142", email: "dana.ruiz@example.com",
  coverage_type: "employer" as const, plan_name: "Evergreen Choice PPO", member_id: "XJH448120", group_number: "77310", claim_number: "2026-0418-88213",
  provider: "Lakeside Imaging Center", service: "MRI lumbar spine without contrast (CPT 72148)", service_date: "04/02/2026", denial_date: "04/18/2026",
  amount: "$1,840.00", denial_reason: "CO-197 Precertification/authorization/notification absent",
  documents: [DOCS[0], DOCS[1], DOCS[3]],
};

type Copy = {
  title: string; lead: React.ReactNode; prefilled: string;
  steps: string[]; stepsNav: string; stepOf: (n: number, total: number, name: string) => string; done: string;
  coverageQ: string; coverage: Record<(typeof COVERAGE)[number], string>;
  fields: Partial<Record<keyof AppealInput, { label: React.ReactNode; ph?: string; hint?: string }>>;
  ideas: string; prompts: string[]; urgentT: string; urgentB: string;
  docsQ: string; docsHint: string; docs: string[];
  back: string; next: string; write: string; writing: string;
  needService: string; needWhy: string; generic: string;
  example: string; exampleWhy: string;
  deadlineT: string; deadlines: Record<(typeof COVERAGE)[number], string>; deadlineNote: string;
  beforeT: string; before: string[]; doctorT: string; doctor: React.ReactNode;
  letterT: string; letterSub: string; letterLabel: string; copied: string; copy: string; word: string; txt: string; print: string; change: string;
  copyFallback: string; printBlocked: string; spanishNote: string;
};

const COPY: Record<"en" | "es", Copy> = {
  en: {
    title: "Write an appeal letter",
    lead: <>A <Term id="denial">denial</Term> isn't the final word. Answer a few questions and we'll write a polite, firm letter asking your plan to look again.</>,
    prefilled: "We filled in what we found on your claim. Check it as you go.",
    steps: ["You", "Your plan", "The denial", "Why it's covered", "Documents"],
    stepsNav: "Appeal steps",
    stepOf: (n, total, name) => `Step ${n} of ${total}: ${name}`,
    done: "(done)",
    coverageQ: "What kind of coverage is this?",
    coverage: { employer: "Through a job", marketplace: "Marketplace (ACA)", medicare_advantage: "Medicare Advantage", medicare: "Original Medicare", medicaid: "Medicaid", not_sure: "Not sure" },
    fields: {
      full_name: { label: "Your full name", ph: "e.g. Dana Ruiz" },
      phone: { label: "Phone", ph: "e.g. (503) 555-0142" },
      address: { label: "Mailing address", ph: "e.g. 214 Alder Street, Portland, OR 97214" },
      email: { label: "Email (optional)", ph: "you@example.com" },
      patient_name: { label: "Patient's name, if it's not you", ph: "Leave blank if it's you", hint: "If you're writing for someone else, they may need to sign a form letting you act for them." },
      plan_name: { label: "Plan name", ph: "e.g. Evergreen Choice PPO" },
      member_id: { label: "Member ID", ph: "On your insurance card" },
      group_number: { label: "Group number (optional)", ph: "On your card" },
      claim_number: { label: "Claim or reference number", ph: "On your EOB or denial letter" },
      insurer_address: { label: "Where to send appeals", ph: "Appeals address from your denial letter", hint: "Look for \"how to appeal\" on the denial letter. If you can't find it, we'll leave a space for it." },
      service: { label: "What was denied", ph: "e.g. MRI of lower back" },
      provider: { label: <Term id="provider">Provider</Term>, ph: "e.g. Lakeside Imaging Center" },
      amount: { label: "Amount", ph: "e.g. $1,840.00" },
      service_date: { label: "Date of service", ph: "e.g. 04/02/2026" },
      denial_date: { label: "Date of the denial", ph: "e.g. 04/18/2026" },
      denial_reason: { label: "The reason they gave", ph: "Copy it from the letter, codes and all" },
      why_covered: { label: "In your own words, why should this be covered?", ph: "Write it the way you'd explain it to a friend. We'll turn it into a professional letter." },
    },
    ideas: "Ideas to include",
    prompts: ["What symptoms or condition led to this care?", "What did your doctor say, and why did they order it?", "Did you try other treatments first? What happened?", "What could happen to your health without it?", "Did anyone tell you it was approved or covered?"],
    urgentT: "This is urgent.",
    urgentB: "Waiting could seriously harm the patient's health. We'll ask for a fast (expedited) appeal.",
    docsQ: "What will you send with your letter?",
    docsHint: "Tick everything you have or can get. We'll list them in the letter.",
    docs: DOCS,
    back: "Back", next: "Next", write: "Write my letter", writing: "Writing your letter…",
    needService: "Tell us what was denied (step 3).", needWhy: "Tell us why it should be covered (step 4).", generic: "Something went wrong. Please try again.",
    example: "Fill in an example so I can see how it works",
    exampleWhy: "My doctor ordered the MRI after six weeks of physical therapy did not help my lower back pain and leg numbness. The imaging center told me the approval had been handled. MRIs are a covered benefit under my plan when approved, and the care was medically necessary.",
    deadlineT: "Your deadline",
    deadlines: {
      employer: "Job-based plans usually give you 180 days from the denial notice for an internal appeal. If they say no again, you can ask for an external review.",
      marketplace: "Marketplace plans usually give you 180 days from the denial notice for an internal appeal, then an external review if needed.",
      medicare_advantage: "Medicare Advantage plans usually give you 65 days from the denial notice to ask for a reconsideration. Urgent requests can be decided in 72 hours.",
      medicare: "For Original Medicare, you usually have 120 days from the Medicare Summary Notice to ask for a redetermination.",
      medicaid: "Medicaid deadlines vary by state, and can be as short as 60 days. Check your notice, or ask for a state fair hearing.",
      not_sure: "Check the denial letter for your deadline. Many plans allow 180 days, but some allow as few as 60.",
    },
    deadlineNote: "The date on your denial letter is the one that counts.",
    beforeT: "Before you send it",
    before: ["Sign and date the letter", "Make copies of everything", "Send it by certified mail, fax or the plan's portal", "Write down the date you sent it", "Call in 2 weeks if you haven't heard back"],
    doctorT: "Ask your doctor for help",
    doctor: <>If the denial says the care wasn't <Term id="medically-necessary">medically necessary</Term>, ask your doctor for a <strong>letter of medical necessity</strong>. It explains your condition, what was tried before, and why this care is needed. It's often the most powerful part of an appeal.</>,
    letterT: "Your appeal letter", letterSub: "Read it over and edit anything you like.", letterLabel: "Appeal letter text",
    copied: "Copied", copy: "Copy letter", word: "Download for Word", txt: "Download .txt", print: "Print", change: "Change my answers",
    copyFallback: "Press Ctrl+C (or ⌘+C) to copy the selected letter.",
    printBlocked: "Your browser blocked the print window. Download the letter and print it from there.",
    spanishNote: "",
  },
  es: {
    title: "Escribir una carta de apelación",
    lead: <>Una <Term id="denial">negación</Term> no es la última palabra. Responda unas preguntas y le escribimos una carta amable y firme para pedirle a su plan que lo revise otra vez.</>,
    prefilled: "Llenamos lo que encontramos en su reclamo. Revíselo mientras avanza.",
    steps: ["Usted", "Su plan", "La negación", "Por qué debe cubrirse", "Documentos"],
    stepsNav: "Pasos de la apelación",
    stepOf: (n, total, name) => `Paso ${n} de ${total}: ${name}`,
    done: "(listo)",
    coverageQ: "¿Qué tipo de cobertura es?",
    coverage: { employer: "Por mi trabajo", marketplace: "Mercado de Seguros (ACA)", medicare_advantage: "Medicare Advantage", medicare: "Medicare Original", medicaid: "Medicaid", not_sure: "No estoy seguro" },
    fields: {
      full_name: { label: "Su nombre completo", ph: "p. ej., Dana Ruiz" },
      phone: { label: "Teléfono", ph: "p. ej., (503) 555-0142" },
      address: { label: "Dirección postal", ph: "p. ej., 214 Alder Street, Portland, OR 97214" },
      email: { label: "Correo electrónico (opcional)", ph: "usted@ejemplo.com" },
      patient_name: { label: "Nombre del paciente, si no es usted", ph: "Déjelo en blanco si es usted", hint: "Si escribe por otra persona, quizá esa persona deba firmar un formulario que le permita actuar en su nombre." },
      plan_name: { label: "Nombre del plan", ph: "p. ej., Evergreen Choice PPO" },
      member_id: { label: "Número de miembro", ph: "Está en su tarjeta del seguro" },
      group_number: { label: "Número de grupo (opcional)", ph: "Está en su tarjeta" },
      claim_number: { label: "Número de reclamo o referencia", ph: "Está en su EOB o carta de negación" },
      insurer_address: { label: "A dónde enviar las apelaciones", ph: "Dirección de apelaciones de su carta de negación", hint: "Busque \"how to appeal\" (cómo apelar) en la carta de negación. Si no la encuentra, dejaremos un espacio para escribirla." },
      service: { label: "Qué le negaron", ph: "p. ej., resonancia de la espalda baja" },
      provider: { label: <Term id="provider">Proveedor</Term>, ph: "p. ej., Lakeside Imaging Center" },
      amount: { label: "Monto", ph: "p. ej., $1,840.00" },
      service_date: { label: "Fecha del servicio", ph: "p. ej., 04/02/2026" },
      denial_date: { label: "Fecha de la negación", ph: "p. ej., 04/18/2026" },
      denial_reason: { label: "El motivo que dieron", ph: "Cópielo de la carta, con los códigos" },
      why_covered: { label: "Con sus propias palabras, ¿por qué debería cubrirse?", ph: "Escríbalo como se lo explicaría a un amigo. Nosotros lo convertimos en una carta profesional." },
    },
    ideas: "Ideas para incluir",
    prompts: ["¿Qué síntomas o condición lo llevaron a esta atención?", "¿Qué le dijo su médico y por qué la ordenó?", "¿Probó otros tratamientos antes? ¿Qué pasó?", "¿Qué podría pasarle a su salud sin ella?", "¿Alguien le dijo que estaba aprobada o cubierta?"],
    urgentT: "Es urgente.",
    urgentB: "Esperar podría dañar seriamente la salud del paciente. Pediremos una apelación rápida (acelerada).",
    docsQ: "¿Qué enviará con su carta?",
    docsHint: "Marque todo lo que tiene o puede conseguir. Lo mencionaremos en la carta.",
    docs: [
      "Copia de la negación o la EOB",
      "Carta de necesidad médica de mi médico",
      "Expediente médico o resultados de pruebas",
      "Notas de fisioterapia o tratamiento",
      "Factura detallada del proveedor",
      "Prueba de que se pidió la autorización previa",
      "Páginas de los documentos de mi plan",
      "Notas de llamadas (fecha, nombre, qué se dijo)",
    ],
    back: "Atrás", next: "Siguiente", write: "Escribir mi carta", writing: "Escribiendo su carta…",
    needService: "Díganos qué le negaron (paso 3).", needWhy: "Díganos por qué debería cubrirse (paso 4).", generic: "Algo salió mal. Inténtelo de nuevo.",
    example: "Llenar con un ejemplo para ver cómo funciona",
    exampleWhy: "Mi médico ordenó la resonancia después de seis semanas de fisioterapia que no me quitaron el dolor de espalda baja ni el adormecimiento de la pierna. El centro de imágenes me dijo que la aprobación ya estaba lista. Mi plan cubre las resonancias cuando se aprueban, y la atención era médicamente necesaria.",
    deadlineT: "Su fecha límite",
    deadlines: {
      employer: "Los planes del trabajo normalmente le dan 180 días desde el aviso de negación para una apelación interna. Si vuelven a decir que no, puede pedir una revisión externa.",
      marketplace: "Los planes del Mercado de Seguros normalmente le dan 180 días desde el aviso de negación para una apelación interna y, si hace falta, una revisión externa.",
      medicare_advantage: "Los planes Medicare Advantage normalmente le dan 65 días desde el aviso de negación para pedir una reconsideración. Las solicitudes urgentes pueden decidirse en 72 horas.",
      medicare: "En Medicare Original, normalmente tiene 120 días desde el Resumen de Medicare (MSN) para pedir una redeterminación.",
      medicaid: "Las fechas límite de Medicaid cambian según el estado y pueden ser de solo 60 días. Revise su aviso o pida una audiencia imparcial estatal.",
      not_sure: "Revise su fecha límite en la carta de negación. Muchos planes dan 180 días, pero algunos solo 60.",
    },
    deadlineNote: "La fecha que cuenta es la de su carta de negación.",
    beforeT: "Antes de enviarla",
    before: ["Firme y ponga la fecha en la carta", "Saque copias de todo", "Envíela por correo certificado, fax o el portal del plan", "Anote la fecha en que la envió", "Llame en 2 semanas si no le han respondido"],
    doctorT: "Pídale ayuda a su médico",
    doctor: <>Si la negación dice que la atención no era <Term id="medically-necessary">médicamente necesaria</Term>, pídale a su médico una <strong>carta de necesidad médica</strong>. Explica su condición, lo que ya se probó y por qué necesita esta atención. Muchas veces es la parte más fuerte de una apelación.</>,
    letterT: "Su carta de apelación", letterSub: "Léala y cambie lo que quiera.", letterLabel: "Texto de la carta de apelación",
    copied: "Copiada", copy: "Copiar la carta", word: "Descargar para Word", txt: "Descargar .txt", print: "Imprimir", change: "Cambiar mis respuestas",
    copyFallback: "Presione Ctrl+C (o ⌘+C) para copiar la carta seleccionada.",
    printBlocked: "Su navegador bloqueó la ventana de impresión. Descargue la carta e imprímala desde ahí.",
    spanishNote: "La carta está en inglés porque es lo que leerá su aseguradora. Debajo encontrará una traducción al español solo para usted: no la envíe.",
  },
};

function TextField({ f, value, onChange, copy }: { f: Field; value: string; onChange: (v: string) => void; copy: Copy }) {
  const id = `ap-${f.key}`;
  const meta = copy.fields[f.key]!;
  return (
    <div className={f.wide ? "sm:col-span-2" : ""}>
      <label htmlFor={id} className="label">{meta.label}</label>
      {f.multiline ? (
        <textarea id={id} rows={f.key === "why_covered" ? 8 : 3} className="field" placeholder={meta.ph} value={value} onChange={(e) => onChange(e.target.value)} aria-describedby={meta.hint ? `${id}-hint` : undefined} />
      ) : (
        <input id={id} className="field" placeholder={meta.ph} value={value} onChange={(e) => onChange(e.target.value)} aria-describedby={meta.hint ? `${id}-hint` : undefined} />
      )}
      {meta.hint && <span id={`${id}-hint`} className="hint">{meta.hint}</span>}
    </div>
  );
}

function LetterView({ letter, setLetter, onBack }: { letter: string; setLetter: (s: string) => void; onBack: () => void }) {
  const t = useT(COPY);
  const [copied, setCopied] = useState(false);
  const [msg, setMsg] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(letter);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      (document.getElementById("letter") as HTMLTextAreaElement | null)?.select();
      setMsg(t.copyFallback);
    }
  }
  return (
    <div className="grid gap-4">
      {t.spanishNote && <p className="font-hand text-lg text-pen">{t.spanishNote}</p>}
      <div className="index-card deal-in overflow-hidden">
        <div className="card-rule flex flex-wrap items-center gap-3 px-5 pt-4 pb-3 sm:px-6">
          <h2 className="text-xl">{t.letterT}</h2>
          <span className="text-[0.9rem] text-ink-soft">{t.letterSub}</span>
        </div>
        <label htmlFor="letter" className="sr-only">{t.letterLabel}</label>
        <textarea
          id="letter"
          value={letter}
          onChange={(e) => setLetter(e.target.value)}
          rows={26}
          className="block w-full resize-y border-0 bg-card px-5 py-5 font-[Georgia,serif] text-[0.98rem] leading-[1.7] text-ink sm:px-8"
        />
      </div>
      <div className="flex flex-wrap gap-3">
        <button type="button" className="btn btn-primary" onClick={copy}>
          {copied ? <><Check aria-hidden="true" className="size-5" /> {t.copied}</> : <><Copy aria-hidden="true" className="size-5" /> {t.copy}</>}
        </button>
        <button type="button" className="btn btn-quiet" onClick={() => downloadDoc("appeal-letter.doc", letter)}>
          <FileDown aria-hidden="true" className="size-5" /> {t.word}
        </button>
        <button type="button" className="btn btn-quiet" onClick={() => downloadText("appeal-letter.txt", letter)}>
          <Download aria-hidden="true" className="size-5" /> {t.txt}
        </button>
        <button type="button" className="btn btn-quiet" onClick={() => { if (!printLetter(letter)) setMsg(t.printBlocked); }}>
          <Printer aria-hidden="true" className="size-5" /> {t.print}
        </button>
        <button type="button" className="btn ml-auto text-enamel-ink underline" onClick={onBack}>
          <ArrowLeft aria-hidden="true" className="size-4" /> {t.change}
        </button>
      </div>
      <p role="status" className="text-[0.9rem] text-ink-soft">{msg}</p>
    </div>
  );
}

export function Appeal() {
  const t = useT(COPY);
  const lang = useLang();
  const location = useLocation();
  const prefill = (location.state as { prefill?: ClaimExplanation["appeal_prefill"] } | null)?.prefill;
  const [data, setData] = useState<AppealInput>(() => (prefill ? { ...EMPTY, ...prefill, documents: [DOCS[0]] } : EMPTY));
  const [step, setStep] = useState(0);
  const [state, setState] = useState<"form" | "loading" | "letter" | "error">("form");
  const [error, setError] = useState("");
  const [letter, setLetter] = useState("");
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => { headingRef.current?.focus({ preventScroll: true }); }, [step]);
  const set = <K extends keyof AppealInput>(k: K, v: AppealInput[K]) => setData((d) => ({ ...d, [k]: v }));

  async function generate() {
    if (!data.service.trim() || !data.why_covered.trim()) {
      setError(!data.service.trim() ? t.needService : t.needWhy);
      setState("error");
      return;
    }
    setState("loading");
    try {
      const res = await askHelper({ task: "appeal", input: data, lang });
      setLetter(res.letter);
      setState("letter");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setError(err instanceof HelperError ? err.message : t.generic);
      setState("error");
    }
  }

  const last = step === t.steps.length - 1;

  return (
    <>
      <PageHead title={t.title} lead={t.lead}>
        {prefill && <p className="mt-5 inline-block rounded-md bg-enamel-deep px-4 py-2 text-[0.95rem]">{t.prefilled}</p>}
      </PageHead>

      <div className="mx-auto -mt-8 grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="min-w-0">
          {state === "letter" ? (
            <LetterView letter={letter} setLetter={setLetter} onBack={() => setState("form")} />
          ) : (
            <div>
              {/* Progress as recipe-box divider tabs */}
              <nav aria-label={t.stepsNav}>
                <ol className="flex gap-1 overflow-x-auto">
                  {t.steps.map((s, i) => (
                    <li key={s} className="shrink-0">
                      <button
                        type="button"
                        onClick={() => setStep(i)}
                        aria-current={i === step ? "step" : undefined}
                        className={`tab transition-colors ${i === step ? "bg-card text-ink" : i < step ? "bg-mint hover:bg-white" : "bg-[#d5e2e5] hover:bg-white"}`}
                      >
                        <span className="font-typed">{i < step ? <Check aria-hidden="true" className="size-3.5" /> : `${i + 1}.`}</span>
                        <span className={i === step ? "" : "hidden sm:inline"}>{s}</span>
                        {i < step && <span className="sr-only">{t.done}</span>}
                      </button>
                    </li>
                  ))}
                </ol>
              </nav>
              <form
                className="index-card rounded-tl-none p-5 sm:p-7"
                onSubmit={(e) => { e.preventDefault(); if (last) generate(); else setStep((s) => s + 1); }}
              >
                <h2 ref={headingRef} tabIndex={-1} className="text-2xl focus:outline-none">
                  {t.stepOf(step + 1, t.steps.length, t.steps[step])}
                </h2>

                {step === 1 && (
                  <fieldset className="mt-5">
                    <legend className="label">{t.coverageQ}</legend>
                    <div className="grid gap-2 sm:grid-cols-3">
                      {COVERAGE.map((v) => (
                        <label key={v} className={`flex min-h-12 cursor-pointer items-center gap-2.5 rounded-md border-2 px-3 py-2 font-bold transition-colors ${data.coverage_type === v ? "border-enamel-ink bg-enamel-soft" : "border-line hover:border-enamel-ink"}`}>
                          <input type="radio" name="coverage" value={v} checked={data.coverage_type === v} onChange={() => set("coverage_type", v)} className="size-4 accent-enamel" />
                          {t.coverage[v]}
                        </label>
                      ))}
                    </div>
                  </fieldset>
                )}

                {step < 4 && (
                  <div className="mt-5 grid gap-5 sm:grid-cols-2">
                    {STEP_FIELDS[step].map((f) => (
                      <TextField key={f.key} f={f} copy={t} value={data[f.key] as string} onChange={(v) => set(f.key, v as never)} />
                    ))}
                  </div>
                )}

                {step === 3 && (
                  <div className="mt-5 grid gap-5 sm:grid-cols-[1fr_auto]">
                    <div className="rounded-md bg-ground px-4 py-3">
                      <p className="font-bold">{t.ideas}</p>
                      <ul className="mt-1.5 list-disc space-y-1 pl-5 text-[0.95rem] text-ink-soft">
                        {t.prompts.map((p) => <li key={p}>{p}</li>)}
                      </ul>
                    </div>
                    <label className="flex items-start gap-3 self-start rounded-md border-2 border-line px-4 py-3 sm:max-w-64">
                      <input type="checkbox" checked={data.urgent} onChange={(e) => set("urgent", e.target.checked)} className="mt-1 size-5 accent-rule" />
                      <span><strong>{t.urgentT}</strong> <span className="block text-[0.9rem] text-ink-soft">{t.urgentB}</span></span>
                    </label>
                  </div>
                )}

                {step === 4 && (
                  <fieldset className="mt-5">
                    <legend className="label">{t.docsQ}</legend>
                    <p className="hint mb-3">{t.docsHint}</p>
                    <div className="grid gap-2 sm:grid-cols-2">
                      {DOCS.map((d, i) => {
                        const on = data.documents.includes(d);
                        return (
                          <label key={d} className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-md border-2 px-3 py-2 transition-colors ${on ? "border-enamel-ink bg-enamel-soft" : "border-line hover:border-enamel-ink"}`}>
                            <input type="checkbox" checked={on} onChange={() => set("documents", on ? data.documents.filter((x) => x !== d) : [...data.documents, d])} className="size-5 accent-enamel" />
                            {t.docs[i]}
                          </label>
                        );
                      })}
                    </div>
                    <PrivacyNote className="mt-6" />
                  </fieldset>
                )}

                {state === "error" && <div className="mt-5"><ErrorNote>{error}</ErrorNote></div>}

                <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-dashed border-line pt-5">
                  {step > 0 && (
                    <button type="button" className="btn btn-quiet" onClick={() => setStep((s) => s - 1)}>
                      <ArrowLeft aria-hidden="true" className="size-4" /> {t.back}
                    </button>
                  )}
                  <button type="submit" className="btn btn-primary ml-auto" disabled={state === "loading"}>
                    {state === "loading" ? <Spinner label={t.writing} /> : last ? <>{t.write} <ArrowRight aria-hidden="true" className="size-5" /></> : <>{t.next} <ArrowRight aria-hidden="true" className="size-5" /></>}
                  </button>
                </div>
              </form>
              {step === 0 && !prefill && (
                <button type="button" className="mt-3 text-[0.9rem] font-bold text-pen underline" onClick={() => setData({ ...BASE_EXAMPLE, why_covered: t.exampleWhy })}>
                  {t.example}
                </button>
              )}
            </div>
          )}
        </div>

        {/* Side cards */}
        <aside className="grid content-start gap-5 lg:pt-10" aria-label={t.doctorT}>
          <IndexCard title={t.deadlineT} as="div">
            <p className="text-[0.95rem]">{t.deadlines[data.coverage_type]}</p>
            <p className="mt-2 text-[0.85rem] text-ink-soft">{t.deadlineNote}</p>
          </IndexCard>
          <IndexCard title={t.beforeT} as="div">
            <ul className="grid gap-2 text-[0.95rem]">
              {t.before.map((c) => (
                <li key={c} className="flex gap-2"><Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-ok" />{c}</li>
              ))}
            </ul>
          </IndexCard>
          <IndexCard title={t.doctorT} as="div">
            <p className="text-[0.95rem]">{t.doctor}</p>
          </IndexCard>
        </aside>
      </div>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Disclaimer className="mt-12 max-w-3xl" />
      </div>
    </>
  );
}
