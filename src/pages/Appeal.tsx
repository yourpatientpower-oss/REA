import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check, Copy, Download, FileDown, Printer } from "lucide-react";
import { Disclaimer, ErrorNote, IndexCard, PageHead, PrivacyNote, Spinner, Term } from "../components/ui";
import { askHelper, HelperError } from "../lib/api";
import { downloadDoc, downloadText, printLetter } from "../lib/download";
import type { AppealInput, ClaimExplanation } from "../../shared/schemas";

const EMPTY: AppealInput = {
  full_name: "", address: "", phone: "", email: "",
  coverage_type: "employer", plan_name: "", member_id: "", group_number: "", claim_number: "", insurer_address: "",
  patient_name: "", provider: "", service: "", service_date: "", denial_date: "", amount: "",
  denial_reason: "", why_covered: "", urgent: false, documents: [],
};

const EXAMPLE: AppealInput = {
  ...EMPTY,
  full_name: "Dana Ruiz", address: "214 Alder Street, Portland, OR 97214", phone: "(503) 555-0142", email: "dana.ruiz@example.com",
  coverage_type: "employer", plan_name: "Evergreen Choice PPO", member_id: "XJH448120", group_number: "77310", claim_number: "2026-0418-88213",
  provider: "Lakeside Imaging Center", service: "MRI lumbar spine without contrast (CPT 72148)", service_date: "04/02/2026", denial_date: "04/18/2026",
  amount: "$1,840.00", denial_reason: "CO-197 Precertification/authorization/notification absent",
  why_covered: "My doctor ordered the MRI after six weeks of physical therapy did not help my lower back pain and leg numbness. The imaging center told me the approval had been handled. MRIs are a covered benefit under my plan when approved, and the care was medically necessary.",
  documents: ["Copy of the denial / EOB", "Letter of medical necessity from my doctor", "Physical therapy notes"],
};

const STEPS = ["You", "Your plan", "The denial", "Why it's covered", "Documents"] as const;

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

const PROMPTS = [
  "What symptoms or condition led to this care?",
  "What did your doctor say, and why did they order it?",
  "Did you try other treatments first? What happened?",
  "What could happen to your health without it?",
  "Did anyone tell you it was approved or covered?",
];

const DEADLINES: Record<AppealInput["coverage_type"], string> = {
  employer: "Job-based plans usually give you 180 days from the denial notice for an internal appeal. If they say no again, you can ask for an external review.",
  marketplace: "Marketplace plans usually give you 180 days from the denial notice for an internal appeal, then an external review if needed.",
  medicare_advantage: "Medicare Advantage plans usually give you 65 days from the denial notice to ask for a reconsideration. Urgent requests can be decided in 72 hours.",
  medicare: "For Original Medicare, you usually have 120 days from the Medicare Summary Notice to ask for a redetermination.",
  medicaid: "Medicaid deadlines vary by state, and can be as short as 60 days. Check your notice, or ask for a state fair hearing.",
  not_sure: "Check the denial letter for your deadline. Many plans allow 180 days, but some allow as few as 60.",
};

type Field = { key: keyof AppealInput; label: React.ReactNode; placeholder?: string; wide?: boolean; hint?: string; multiline?: boolean };

const STEP_FIELDS: Field[][] = [
  [
    { key: "full_name", label: "Your full name", placeholder: "e.g. Dana Ruiz" },
    { key: "phone", label: "Phone", placeholder: "e.g. (503) 555-0142" },
    { key: "address", label: "Mailing address", placeholder: "e.g. 214 Alder Street, Portland, OR 97214", wide: true },
    { key: "email", label: "Email (optional)", placeholder: "you@example.com" },
    { key: "patient_name", label: "Patient's name, if it's not you", placeholder: "Leave blank if it's you", hint: "If you're writing for someone else, they may need to sign a form letting you act for them." },
  ],
  [
    { key: "plan_name", label: "Plan name", placeholder: "e.g. Evergreen Choice PPO" },
    { key: "member_id", label: "Member ID", placeholder: "On your insurance card" },
    { key: "group_number", label: "Group number (optional)", placeholder: "On your card" },
    { key: "claim_number", label: "Claim or reference number", placeholder: "On your EOB or denial letter" },
    { key: "insurer_address", label: "Where to send appeals", placeholder: "Appeals address from your denial letter", wide: true, hint: "Look for \"how to appeal\" on the denial letter. If you can't find it, we'll leave a space for it." },
  ],
  [
    { key: "service", label: "What was denied", placeholder: "e.g. MRI of lower back", wide: true },
    { key: "provider", label: <Term id="provider">Provider</Term>, placeholder: "e.g. Lakeside Imaging Center" },
    { key: "amount", label: "Amount", placeholder: "e.g. $1,840.00" },
    { key: "service_date", label: "Date of service", placeholder: "e.g. 04/02/2026" },
    { key: "denial_date", label: "Date of the denial", placeholder: "e.g. 04/18/2026" },
    { key: "denial_reason", label: "The reason they gave", placeholder: "Copy it from the letter, codes and all", wide: true, multiline: true },
  ],
  [
    { key: "why_covered", label: "In your own words, why should this be covered?", wide: true, multiline: true, placeholder: "Write it the way you'd explain it to a friend. We'll turn it into a professional letter." },
  ],
];

function TextField({ f, value, onChange }: { f: Field; value: string; onChange: (v: string) => void }) {
  const id = `ap-${f.key}`;
  return (
    <div className={f.wide ? "sm:col-span-2" : ""}>
      <label htmlFor={id} className="label">{f.label}</label>
      {f.multiline ? (
        <textarea id={id} rows={f.key === "why_covered" ? 8 : 3} className="field" placeholder={f.placeholder} value={value} onChange={(e) => onChange(e.target.value)} aria-describedby={f.hint ? `${id}-hint` : undefined} />
      ) : (
        <input id={id} className="field" placeholder={f.placeholder} value={value} onChange={(e) => onChange(e.target.value)} aria-describedby={f.hint ? `${id}-hint` : undefined} />
      )}
      {f.hint && <span id={`${id}-hint`} className="hint">{f.hint}</span>}
    </div>
  );
}

function LetterView({ letter, setLetter, onBack }: { letter: string; setLetter: (s: string) => void; onBack: () => void }) {
  const [copied, setCopied] = useState(false);
  const [msg, setMsg] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(letter);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const el = document.getElementById("letter") as HTMLTextAreaElement | null;
      el?.select();
      setMsg("Press Ctrl+C (or ⌘+C) to copy the selected letter.");
    }
  }
  return (
    <div className="grid gap-4">
      <div className="index-card deal-in overflow-hidden">
        <div className="card-rule flex flex-wrap items-center gap-3 px-5 pt-4 pb-3 sm:px-6">
          <h2 className="text-xl">Your appeal letter</h2>
          <span className="text-[0.9rem] text-ink-soft">Read it over and edit anything you like.</span>
        </div>
        <label htmlFor="letter" className="sr-only">Appeal letter text</label>
        <textarea
          id="letter"
          value={letter}
          onChange={(e) => setLetter(e.target.value)}
          rows={26}
          className="block w-full resize-y border-0 bg-white px-5 py-5 font-[Georgia,serif] text-[0.98rem] leading-[1.7] text-ink sm:px-8"
        />
      </div>
      <div className="flex flex-wrap gap-3">
        <button type="button" className="btn btn-primary" onClick={copy}>
          {copied ? <><Check aria-hidden="true" className="size-5" /> Copied</> : <><Copy aria-hidden="true" className="size-5" /> Copy letter</>}
        </button>
        <button type="button" className="btn btn-quiet" onClick={() => downloadDoc("appeal-letter.doc", letter)}>
          <FileDown aria-hidden="true" className="size-5" /> Download for Word
        </button>
        <button type="button" className="btn btn-quiet" onClick={() => downloadText("appeal-letter.txt", letter)}>
          <Download aria-hidden="true" className="size-5" /> Download .txt
        </button>
        <button type="button" className="btn btn-quiet" onClick={() => { if (!printLetter(letter)) setMsg("Your browser blocked the print window. Download the letter and print it from there."); }}>
          <Printer aria-hidden="true" className="size-5" /> Print
        </button>
        <button type="button" className="btn ml-auto text-enamel underline" onClick={onBack}>
          <ArrowLeft aria-hidden="true" className="size-4" /> Change my answers
        </button>
      </div>
      <p role="status" className="text-[0.9rem] text-ink-soft">{msg}</p>
    </div>
  );
}

export function Appeal() {
  const location = useLocation();
  const prefill = (location.state as { prefill?: ClaimExplanation["appeal_prefill"] } | null)?.prefill;
  const [data, setData] = useState<AppealInput>(() => (prefill ? { ...EMPTY, ...prefill, documents: ["Copy of the denial / EOB"] } : EMPTY));
  const [step, setStep] = useState(0);
  const [state, setState] = useState<"form" | "loading" | "letter" | "error">("form");
  const [error, setError] = useState("");
  const [letter, setLetter] = useState("");
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => { headingRef.current?.focus({ preventScroll: true }); }, [step]);
  const set = <K extends keyof AppealInput>(k: K, v: AppealInput[K]) => setData((d) => ({ ...d, [k]: v }));

  async function generate() {
    if (!data.service.trim() || !data.why_covered.trim()) {
      setError(!data.service.trim() ? "Tell us what was denied (step 3)." : "Tell us why it should be covered (step 4).");
      setState("error");
      return;
    }
    setState("loading");
    try {
      const res = await askHelper({ task: "appeal", input: data });
      setLetter(res.letter);
      setState("letter");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setError(err instanceof HelperError ? err.message : "Something went wrong. Please try again.");
      setState("error");
    }
  }

  const last = step === STEPS.length - 1;

  return (
    <>
      <PageHead
        title="Write an appeal letter"
        lead={<>A <Term id="denial">denial</Term> isn't the final word. Answer a few questions and we'll write a polite, firm letter asking your plan to look again.</>}
      >
        {prefill && <p className="mt-5 inline-block rounded-md bg-enamel-deep px-4 py-2 text-[0.95rem]">We filled in what we found on your claim. Check it as you go.</p>}
      </PageHead>

      <div className="mx-auto -mt-8 grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="min-w-0">
          {state === "letter" ? (
            <LetterView letter={letter} setLetter={setLetter} onBack={() => setState("form")} />
          ) : (
            <div>
              {/* Progress as recipe-box divider tabs */}
              <nav aria-label="Appeal steps">
                <ol className="flex gap-1 overflow-x-auto">
                  {STEPS.map((s, i) => (
                    <li key={s} className="shrink-0">
                      <button
                        type="button"
                        onClick={() => setStep(i)}
                        aria-current={i === step ? "step" : undefined}
                        className={`tab transition-colors ${i === step ? "bg-white" : i < step ? "bg-mint hover:bg-white" : "bg-ground-deep text-ink-soft hover:bg-white"}`}
                      >
                        <span className="font-typed">{i < step ? <Check aria-hidden="true" className="size-3.5" /> : `${i + 1}.`}</span>
                        <span className={i === step ? "" : "hidden sm:inline"}>{s}</span>
                        {i < step && <span className="sr-only">(done)</span>}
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
                  Step {step + 1} of {STEPS.length}: {STEPS[step]}
                </h2>

                {step === 1 && (
                  <fieldset className="mt-5">
                    <legend className="label">What kind of coverage is this?</legend>
                    <div className="grid gap-2 sm:grid-cols-3">
                      {([
                        ["employer", "Through a job"],
                        ["marketplace", "Marketplace (ACA)"],
                        ["medicare_advantage", "Medicare Advantage"],
                        ["medicare", "Original Medicare"],
                        ["medicaid", "Medicaid"],
                        ["not_sure", "Not sure"],
                      ] as const).map(([v, l]) => (
                        <label key={v} className={`flex min-h-12 cursor-pointer items-center gap-2.5 rounded-md border-2 px-3 py-2 font-bold transition-colors ${data.coverage_type === v ? "border-enamel bg-enamel-soft" : "border-line hover:border-enamel"}`}>
                          <input type="radio" name="coverage" value={v} checked={data.coverage_type === v} onChange={() => set("coverage_type", v)} className="size-4 accent-enamel" />
                          {l}
                        </label>
                      ))}
                    </div>
                  </fieldset>
                )}

                {step < 4 && (
                  <div className="mt-5 grid gap-5 sm:grid-cols-2">
                    {STEP_FIELDS[step].map((f) => (
                      <TextField key={f.key} f={f} value={data[f.key] as string} onChange={(v) => set(f.key, v as never)} />
                    ))}
                  </div>
                )}

                {step === 3 && (
                  <div className="mt-5 grid gap-5 sm:grid-cols-[1fr_auto]">
                    <div className="rounded-md bg-ground px-4 py-3">
                      <p className="font-bold">Ideas to include</p>
                      <ul className="mt-1.5 list-disc space-y-1 pl-5 text-[0.95rem] text-ink-soft">
                        {PROMPTS.map((p) => <li key={p}>{p}</li>)}
                      </ul>
                    </div>
                    <label className="flex items-start gap-3 self-start rounded-md border-2 border-line px-4 py-3 sm:max-w-64">
                      <input type="checkbox" checked={data.urgent} onChange={(e) => set("urgent", e.target.checked)} className="mt-1 size-5 accent-rule" />
                      <span><strong>This is urgent.</strong> <span className="block text-[0.9rem] text-ink-soft">Waiting could seriously harm the patient's health. We'll ask for a fast (expedited) appeal.</span></span>
                    </label>
                  </div>
                )}

                {step === 4 && (
                  <fieldset className="mt-5">
                    <legend className="label">What will you send with your letter?</legend>
                    <p className="hint mb-3">Tick everything you have or can get. We'll list them in the letter.</p>
                    <div className="grid gap-2 sm:grid-cols-2">
                      {DOCS.map((d) => {
                        const on = data.documents.includes(d);
                        return (
                          <label key={d} className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-md border-2 px-3 py-2 transition-colors ${on ? "border-enamel bg-enamel-soft" : "border-line hover:border-enamel"}`}>
                            <input type="checkbox" checked={on} onChange={() => set("documents", on ? data.documents.filter((x) => x !== d) : [...data.documents, d])} className="size-5 accent-enamel" />
                            {d}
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
                      <ArrowLeft aria-hidden="true" className="size-4" /> Back
                    </button>
                  )}
                  <button type="submit" className="btn btn-primary ml-auto" disabled={state === "loading"}>
                    {state === "loading" ? <Spinner label="Writing your letter…" /> : last ? <>Write my letter <ArrowRight aria-hidden="true" className="size-5" /></> : <>Next <ArrowRight aria-hidden="true" className="size-5" /></>}
                  </button>
                </div>
              </form>
              {step === 0 && !prefill && (
                <button type="button" className="mt-3 text-[0.9rem] font-bold text-pen underline" onClick={() => setData(EXAMPLE)}>
                  Fill in an example so I can see how it works
                </button>
              )}
            </div>
          )}
        </div>

        {/* Side cards */}
        <aside className="grid content-start gap-5 lg:pt-10" aria-label="Appeal tips">
          <IndexCard title="Your deadline" as="div">
            <p className="text-[0.95rem]">{DEADLINES[data.coverage_type]}</p>
            <p className="mt-2 text-[0.85rem] text-ink-soft">The date on your denial letter is the one that counts.</p>
          </IndexCard>
          <IndexCard title="Before you send it" as="div">
            <ul className="grid gap-2 text-[0.95rem]">
              {["Sign and date the letter", "Make copies of everything", "Send it by certified mail, fax or the plan's portal", "Write down the date you sent it", "Call in 2 weeks if you haven't heard back"].map((c) => (
                <li key={c} className="flex gap-2"><Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-ok" />{c}</li>
              ))}
            </ul>
          </IndexCard>
          <IndexCard title="Ask your doctor for help" as="div">
            <p className="text-[0.95rem]">
              If the denial says the care wasn't <Term id="medically-necessary">medically necessary</Term>, ask your doctor for a
              <strong> letter of medical necessity</strong>. It explains your condition, what was tried before, and why this care is
              needed. It's often the most powerful part of an appeal.
            </p>
          </IndexCard>
        </aside>
      </div>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Disclaimer className="mt-12 max-w-3xl" />
      </div>
    </>
  );
}
