import { Link } from "react-router-dom";
import { ArrowRight, ClipboardPaste, FileText, Lock, Mail, Search, UserX, HandCoins } from "lucide-react";
import { Term } from "../components/ui";
import { SOURCES } from "../data/stats";

function HeroStack() {
  return (
    <div className="relative mx-auto w-full max-w-[30rem] pt-3 pb-6 text-ink" aria-hidden="true">
      {/* back cards */}
      <div className="index-card absolute inset-x-6 top-0 bottom-2 rotate-[4deg]">
        <div className="card-rule px-5 pt-4 pb-2 font-bold">3. Send your appeal</div>
      </div>
      <div className="index-card absolute inset-x-3 top-1 bottom-4 -rotate-[2.5deg]">
        <div className="card-rule px-5 pt-4 pb-2 font-bold">2. What you owe</div>
      </div>
      {/* front card: a marked-up EOB line */}
      <div className="index-card relative mt-10 rotate-[0.6deg] shadow-[var(--shadow-card-lift)]">
        <div className="card-rule flex items-baseline justify-between px-5 pt-4 pb-2">
          <span className="font-bold">1. What happened</span>
          <span className="font-typed text-xs font-bold text-rule">EXAMPLE · CO-197</span>
        </div>
        <div className="grid grid-cols-[1fr_7.5rem] gap-3 px-4 py-4 sm:grid-cols-[1fr_8.5rem] sm:px-5">
          <div className="font-typed min-w-0 text-[0.74rem] leading-[1.9] text-[#2c3632] sm:text-[0.78rem]">
            <div>Service: MRI lumbar spine</div>
            <div>Billed: $1,840.00</div>
            <div>
              Remark: <span className="hl hl-reason">Precertification absent</span>
            </div>
            <div>
              Patient resp.: <span className="hl hl-owe">$1,840.00</span>
            </div>
            <div>
              Appeal <span className="hl hl-deadline">within 180 days</span>
            </div>
          </div>
          <div className="grid content-start gap-3 border-l border-dashed border-line pl-3">
            <p className="font-hand text-[0.95rem] leading-snug text-pen">No one asked your plan to OK it first. Fixable!</p>
            <p className="font-hand text-[0.95rem] leading-snug text-pen">Don't pay this yet.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

const PATHS = [
  {
    to: "/benefits",
    tab: "Benefits",
    tabClass: "bg-mint",
    title: "Understand my benefits",
    body: "Learn what a deductible, copay and coinsurance mean for you, then work out what a bill will really cost.",
    detail: "$2,000 bill → you pay $1,200",
    icon: Search,
  },
  {
    to: "/claim",
    tab: "Claims",
    tabClass: "bg-mustard",
    title: "Make sense of a claim",
    body: "Paste your Explanation of Benefits or denial letter. We'll mark it up and tell you what it means in plain words.",
    detail: "CO-197 → \"No prior approval\"",
    icon: FileText,
  },
  {
    to: "/appeal",
    tab: "Appeals",
    tabClass: "bg-salmon",
    title: "Write an appeal letter",
    body: "Answer a few questions and get a polite, firm letter ready to print, mail or upload to your insurer.",
    detail: "Ready in about 5 minutes",
    icon: Mail,
  },
];

export function Home() {
  return (
    <>
      {/* First viewport */}
      <section className="bg-enamel text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 pt-10 pb-14 sm:px-6 md:grid-cols-[1.05fr_1fr] md:pt-16 md:pb-20">
          <div>
            <h1 className="text-[2.35rem] sm:text-[3.4rem]">Health insurance paperwork, explained like a friend would.</h1>
            <p className="mt-5 max-w-xl text-lg text-[#e3eee8]">
              Paste in a confusing bill, statement or denial letter. We'll tell you what it means, what you owe, and what to do next,
              including writing your appeal.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/claim" className="btn btn-primary text-lg">
                Explain my claim <ArrowRight aria-hidden="true" className="size-5" />
              </Link>
              <Link to="/appeal" className="btn border-2 border-white/70 text-white hover:bg-enamel-deep">
                Write an appeal letter
              </Link>
            </div>
            <p className="mt-6 flex items-center gap-2 text-[0.92rem] text-[#cfe1d7]">
              <Lock aria-hidden="true" className="size-4" /> Free. No sign-up. Nothing you paste is saved.
            </p>
          </div>
          <HeroStack />
        </div>
      </section>

      {/* Three paths, as recipe-tin dividers */}
      <section aria-labelledby="paths" className="mx-auto -mt-8 max-w-6xl px-4 sm:px-6">
        <h2 id="paths" className="sr-only">Where would you like to start?</h2>
        <ul className="grid gap-x-5 gap-y-8 md:grid-cols-3">
          {PATHS.map((p) => (
            <li key={p.to} className="flex flex-col">
              <span className={`tab self-start ${p.tabClass}`}>{p.tab}</span>
              <Link
                to={p.to}
                className="index-card group flex flex-1 flex-col rounded-tl-none p-6 no-underline transition-shadow hover:shadow-[var(--shadow-card-lift)]"
              >
                <span className="flex items-center gap-3">
                  <p.icon aria-hidden="true" className="size-6 text-enamel" />
                  <span className="text-xl font-bold">{p.title}</span>
                </span>
                <span className="mt-3 text-ink-soft">{p.body}</span>
                <span className="font-typed mt-5 border-t border-dashed border-line pt-3 text-[0.85rem] font-bold text-rule">{p.detail}</span>
                <span className="mt-4 inline-flex items-center gap-1.5 font-bold text-enamel group-hover:underline">
                  Start here <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* How it works */}
      <section aria-labelledby="how" className="mx-auto mt-20 max-w-6xl px-4 sm:px-6">
        <h2 id="how" className="text-3xl sm:text-4xl">How it works</h2>
        <ol className="mt-8 grid gap-8 md:grid-cols-3">
          {[
            { icon: ClipboardPaste, title: "Paste or type it in", body: <>Copy the text from your <Term id="eob">EOB</Term>, denial letter or bill, or fill in a short form.</> },
            { icon: FileText, title: "Read it in plain English", body: <>We mark up the important parts and explain what you owe, what looks off and what to do next.</> },
            { icon: Mail, title: "Send your appeal", body: <>If a <Term id="denial">denial</Term> looks wrong, we'll write the letter. You review it, then print or send it.</> },
          ].map((s, i) => (
            <li key={s.title} className="flex gap-4">
              <span className="font-typed grid size-11 shrink-0 place-items-center rounded-full border-2 border-rule text-lg font-bold text-rule">{i + 1}</span>
              <div>
                <h3 className="flex items-center gap-2 text-xl"><s.icon aria-hidden="true" className="size-5 text-enamel" />{s.title}</h3>
                <p className="mt-2 text-ink-soft">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Stats teaser */}
      <section aria-labelledby="numbers" className="mx-auto mt-20 max-w-6xl px-4 sm:px-6">
        <div className="index-card grid gap-8 overflow-hidden p-6 sm:p-10 md:grid-cols-[1.1fr_1fr]">
          <div>
            <h2 id="numbers" className="text-3xl sm:text-4xl">A denial isn't the final word.</h2>
            <p className="mt-4 max-w-lg text-lg text-ink-soft">
              Most people never push back, but when they do, it often works. You have the right to ask your plan to look again.
            </p>
            <Link to="/numbers" className="btn btn-quiet mt-6">
              See the numbers <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
          <dl className="grid gap-6 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
            <div className="border-t-2 border-rule pt-3">
              <dt className="sr-only">Denied claims appealed</dt>
              <dd className="font-typed text-5xl font-bold text-ink">&lt;1%</dd>
              <dd className="mt-2 text-ink-soft">of denied in-network claims on HealthCare.gov plans were appealed in 2023.</dd>
              <dd className="mt-2 text-xs text-ink-soft"><a className="underline" href={SOURCES.kffAca.url} target="_blank" rel="noreferrer">Source: KFF</a></dd>
            </div>
            <div className="border-t-2 border-enamel pt-3">
              <dt className="sr-only">Medicare Advantage appeals overturned</dt>
              <dd className="font-typed text-5xl font-bold text-enamel">82%</dd>
              <dd className="mt-2 text-ink-soft">of appealed Medicare Advantage prior authorization denials were overturned in whole or in part (2023).</dd>
              <dd className="mt-2 text-xs text-ink-soft"><a className="underline" href={SOURCES.kffMa.url} target="_blank" rel="noreferrer">Source: KFF</a></dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Reassurance */}
      <section aria-label="Our promises" className="mx-auto mt-16 max-w-6xl px-4 sm:px-6">
        <ul className="grid gap-6 rounded-lg border-2 border-dashed border-[#a9bdb2] px-6 py-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: HandCoins, title: "Free to use", body: "No fees, no upsells, nothing to buy." },
            { icon: UserX, title: "No sign-up", body: "No account, no email address needed." },
            { icon: Lock, title: "Nothing is stored", body: "What you paste is used once, then gone." },
            { icon: FileText, title: "Plain English", body: "Every term explained where you see it." },
          ].map((r) => (
            <li key={r.title} className="flex gap-3">
              <r.icon aria-hidden="true" className="mt-0.5 size-6 shrink-0 text-enamel" />
              <div>
                <p className="font-bold">{r.title}</p>
                <p className="text-[0.92rem] text-ink-soft">{r.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
