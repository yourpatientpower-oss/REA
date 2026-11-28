import { Link } from "react-router-dom";
import { ArrowRight, ClipboardPaste, FileText, Lock, Mail, Search, UserX, HandCoins } from "lucide-react";
import { Term } from "../components/ui";
import { SOURCES } from "../data/stats";
import { useT } from "../prefs";

const COPY = {
  en: {
    stack: ["3. Send your appeal", "2. What you owe", "1. What happened"],
    example: "EXAMPLE",
    notes: ["No one asked your plan to OK it first. Fixable!", "Don't pay this yet."],
    h1: "Know what you owe.",
    lead: "Denied? Don't pay yet. Paste in your bill or denial letter. We'll explain it and help you fight back.",
    cta: "Explain my claim",
    cta2: "Write an appeal letter",
    promise: "Free. No sign-up. Nothing you paste is saved.",
    pathsTitle: "Where would you like to start?",
    start: "Start here",
    paths: [
      { to: "/benefits", tab: "Benefits", title: "Understand my benefits", body: "Learn what a deductible, copay and coinsurance mean for you, then work out what a bill will really cost.", detail: "$2,000 bill → you pay $1,200" },
      { to: "/claim", tab: "Claims", title: "Make sense of a claim", body: "Paste your Explanation of Benefits or denial letter. We'll mark it up and tell you what it means in plain words.", detail: "CO-197 → \"No prior approval\"" },
      { to: "/appeal", tab: "Appeals", title: "Write an appeal letter", body: "Answer a few questions and get a polite, firm letter ready to print, mail or upload to your insurer.", detail: "Ready in about 5 minutes" },
    ],
    how: "How it works",
    steps: [
      { title: "Paste or type it in", body: <>Copy the text from your <Term id="eob">EOB</Term>, denial letter or bill, or fill in a short form.</> },
      { title: "Read it in plain English", body: <>We mark up the important parts and explain what you owe, what looks off and what to do next.</> },
      { title: "Send your appeal", body: <>If a <Term id="denial">denial</Term> looks wrong, we'll write the letter. You review it, then print or send it.</> },
    ],
    statsH: "A denial isn't the final word.",
    statsP: "Most people never push back, but when they do, it often works. You have the right to ask your plan to look again.",
    statsBtn: "See the numbers",
    stat1: "of denied in-network claims on HealthCare.gov plans were appealed in 2023.",
    stat2: "of appealed Medicare Advantage prior authorization denials were overturned in whole or in part (2023).",
    source: "Source: KFF",
    promisesLabel: "Our promises",
    promises: [
      { title: "Free to use", body: "No fees, no upsells, nothing to buy." },
      { title: "No sign-up", body: "No account, no email address needed." },
      { title: "Nothing is stored", body: "What you paste is used once, then gone." },
      { title: "Plain English", body: "Every term explained where you see it." },
    ],
  },
  es: {
    stack: ["3. Envíe su apelación", "2. Lo que debe", "1. Qué pasó"],
    example: "EJEMPLO",
    notes: ["Nadie le pidió a su plan que lo aprobara antes. ¡Tiene arreglo!", "No pague todavía."],
    h1: "Sepa lo que debe.",
    lead: "¿Se lo negaron? No pague todavía. Pegue su factura o carta de negación. Se la explicamos y le ayudamos a defenderse.",
    cta: "Explicar mi reclamo",
    cta2: "Escribir una carta de apelación",
    promise: "Gratis. Sin registrarse. No guardamos nada de lo que pega.",
    pathsTitle: "¿Por dónde quiere empezar?",
    start: "Empezar aquí",
    paths: [
      { to: "/benefits", tab: "Beneficios", title: "Entender mis beneficios", body: "Aprenda qué significan el deducible, el copago y el coseguro para usted, y calcule cuánto le costará de verdad una factura.", detail: "Factura de $2,000 → usted paga $1,200" },
      { to: "/claim", tab: "Reclamos", title: "Entender un reclamo", body: "Pegue su Explicación de Beneficios o su carta de negación. La marcamos y le decimos qué significa en palabras sencillas.", detail: "CO-197 → \"Sin aprobación previa\"" },
      { to: "/appeal", tab: "Apelaciones", title: "Escribir una carta de apelación", body: "Responda unas preguntas y reciba una carta amable y firme, lista para imprimir, enviar por correo o subir al portal de su aseguradora.", detail: "Lista en unos 5 minutos" },
    ],
    how: "Cómo funciona",
    steps: [
      { title: "Péguelo o escríbalo", body: <>Copie el texto de su <Term id="eob">EOB</Term>, carta de negación o factura, o llene un formulario corto.</> },
      { title: "Léalo en palabras sencillas", body: <>Marcamos lo importante y le explicamos lo que debe, lo que parece estar mal y qué hacer después.</> },
      { title: "Envíe su apelación", body: <>Si una <Term id="denial">negación</Term> parece injusta, le escribimos la carta. Usted la revisa y luego la imprime o la envía.</> },
    ],
    statsH: "Una negación no es la última palabra.",
    statsP: "La mayoría de la gente nunca reclama, pero cuando lo hace, muchas veces funciona. Usted tiene derecho a pedirle a su plan que lo revise otra vez.",
    statsBtn: "Ver las cifras",
    stat1: "de los reclamos negados dentro de la red en los planes de HealthCare.gov se apelaron en 2023.",
    stat2: "de las negaciones de autorización previa apeladas en Medicare Advantage se revirtieron total o parcialmente (2023).",
    source: "Fuente: KFF",
    promisesLabel: "Nuestras promesas",
    promises: [
      { title: "Gratis", body: "Sin cobros, sin ventas, nada que comprar." },
      { title: "Sin registrarse", body: "No necesita cuenta ni correo electrónico." },
      { title: "No guardamos nada", body: "Lo que pega se usa una vez y luego se borra." },
      { title: "Palabras sencillas", body: "Cada término explicado donde lo ve." },
    ],
  },
};

const PATH_STYLE = [
  { tabClass: "bg-mint", icon: Search },
  { tabClass: "bg-mustard", icon: FileText },
  { tabClass: "bg-salmon", icon: Mail },
];
const STEP_ICONS = [ClipboardPaste, FileText, Mail];
const PROMISE_ICONS = [HandCoins, UserX, Lock, FileText];

function HeroStack() {
  const t = useT(COPY);
  return (
    <div className="relative mx-auto w-full max-w-[30rem] pt-[6.25rem] pb-4 text-ink" aria-hidden="true">
      {/* back cards, fanned up and out so their titles read */}
      <div className="index-card absolute top-0 right-0 left-10 h-40 rotate-[1.5deg]">
        <div className="card-rule px-5 pt-3 pb-2 font-bold">{t.stack[0]}</div>
      </div>
      <div className="index-card absolute top-[3rem] right-5 left-0 h-40 -rotate-[1.5deg]">
        <div className="card-rule px-5 pt-3 pb-2 font-bold">{t.stack[1]}</div>
      </div>
      {/* front card: a marked-up EOB line */}
      <div className="index-card relative rotate-[0.6deg] shadow-[var(--shadow-card-lift)]">
        <div className="card-rule flex items-baseline justify-between gap-3 px-5 pt-4 pb-2">
          <span className="font-bold">{t.stack[2]}</span>
          <span className="font-typed text-xs font-bold text-rule-deep">{t.example} · CO-197</span>
        </div>
        <div className="grid gap-3 px-5 py-4 sm:grid-cols-[1fr_8.5rem]">
          <div className="font-typed min-w-0 text-[0.78rem] leading-[1.9] whitespace-nowrap text-doc">
            <div>Service: MRI, lower back</div>
            <div>Billed: $1,840.00</div>
            <div>Remark: <span className="hl hl-reason">No precert</span></div>
            <div>You owe: <span className="hl hl-owe">$1,840.00</span></div>
            <div>Appeal <span className="hl hl-deadline">within 180 days</span></div>
          </div>
          <div className="grid content-start gap-2 border-t border-dashed border-line pt-3 sm:gap-3 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-3">
            <p className="font-hand text-[0.95rem] leading-snug text-pen">{t.notes[0]}</p>
            <p className="font-hand text-[0.95rem] leading-snug text-pen">{t.notes[1]}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Home() {
  const t = useT(COPY);
  return (
    <>
      {/* First viewport */}
      <section className="bg-enamel text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 pt-10 pb-14 sm:px-6 md:grid-cols-[1.05fr_1fr] md:pt-16 md:pb-20">
          <div>
            <h1 className="text-[2.8rem] sm:text-[4.2rem]">{t.h1}</h1>
            <p className="mt-5 max-w-xl text-lg text-on-shell">{t.lead}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/claim" className="btn btn-primary text-lg">
                {t.cta} <ArrowRight aria-hidden="true" className="size-5" />
              </Link>
              <Link to="/appeal" className="btn border-2 border-white/70 text-white hover:bg-enamel-deep">
                {t.cta2}
              </Link>
            </div>
            <p className="mt-6 flex items-center gap-2 text-[0.92rem] text-on-shell-soft">
              <Lock aria-hidden="true" className="size-4" /> {t.promise}
            </p>
          </div>
          <HeroStack />
        </div>
      </section>

      {/* Three paths, as recipe-tin dividers */}
      <section aria-labelledby="paths" className="mx-auto -mt-8 max-w-6xl px-4 sm:px-6">
        <h2 id="paths" className="sr-only">{t.pathsTitle}</h2>
        <ul className="grid gap-x-5 gap-y-8 md:grid-cols-3">
          {t.paths.map((p, i) => {
            const Icon = PATH_STYLE[i].icon;
            return (
              <li key={p.to} className="flex flex-col">
                <span className={`tab self-start ${PATH_STYLE[i].tabClass}`}>{p.tab}</span>
                <Link
                  to={p.to}
                  className="index-card group flex flex-1 flex-col rounded-tl-none p-6 no-underline transition-shadow hover:shadow-[var(--shadow-card-lift)]"
                >
                  <span className="flex items-center gap-3">
                    <Icon aria-hidden="true" className="size-6 text-enamel-ink" />
                    <span className="text-xl font-bold">{p.title}</span>
                  </span>
                  <span className="mt-3 text-ink-soft">{p.body}</span>
                  <span className="font-typed mt-5 border-t border-dashed border-line pt-3 text-[0.85rem] font-bold text-rule-deep">{p.detail}</span>
                  <span className="mt-4 inline-flex items-center gap-1.5 font-bold text-enamel-ink group-hover:underline">
                    {t.start} <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      {/* How it works */}
      <section aria-labelledby="how" className="mx-auto mt-20 max-w-6xl px-4 sm:px-6">
        <h2 id="how" className="text-3xl sm:text-4xl">{t.how}</h2>
        <ol className="mt-8 grid gap-8 md:grid-cols-3">
          {t.steps.map((s, i) => {
            const Icon = STEP_ICONS[i];
            return (
              <li key={s.title} className="flex gap-4">
                <span className="font-typed grid size-11 shrink-0 place-items-center rounded-full border-2 border-rule text-lg font-bold text-rule-deep">{i + 1}</span>
                <div>
                  <h3 className="flex items-center gap-2 text-xl"><Icon aria-hidden="true" className="size-5 text-enamel-ink" />{s.title}</h3>
                  <p className="mt-2 text-ink-soft">{s.body}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      {/* Stats teaser */}
      <section aria-labelledby="numbers" className="mx-auto mt-20 max-w-6xl px-4 sm:px-6">
        <div className="index-card grid gap-8 overflow-hidden p-6 sm:p-10 md:grid-cols-[1.1fr_1fr]">
          <div>
            <h2 id="numbers" className="text-3xl sm:text-4xl">{t.statsH}</h2>
            <p className="mt-4 max-w-lg text-lg text-ink-soft">{t.statsP}</p>
            <Link to="/numbers" className="btn btn-quiet mt-6">
              {t.statsBtn} <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
          <dl className="grid gap-6 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
            <div className="border-t-2 border-rule pt-3">
              <dt className="sr-only">{t.stat1}</dt>
              <dd className="tabular text-5xl font-bold tracking-tight text-ink">&lt;1%</dd>
              <dd className="mt-2 text-ink-soft">{t.stat1}</dd>
              <dd className="mt-2 text-xs text-ink-soft"><a className="underline" href={SOURCES.kffAca.url} target="_blank" rel="noreferrer">{t.source}</a></dd>
            </div>
            <div className="border-t-2 border-enamel-ink pt-3">
              <dt className="sr-only">{t.stat2}</dt>
              <dd className="tabular text-5xl font-bold tracking-tight text-enamel-ink">82%</dd>
              <dd className="mt-2 text-ink-soft">{t.stat2}</dd>
              <dd className="mt-2 text-xs text-ink-soft"><a className="underline" href={SOURCES.kffMa.url} target="_blank" rel="noreferrer">{t.source}</a></dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Reassurance */}
      <section aria-label={t.promisesLabel} className="mx-auto mt-16 max-w-6xl px-4 sm:px-6">
        <ul className="grid gap-6 rounded-lg border-2 border-dashed border-line-strong px-6 py-6 sm:grid-cols-2 lg:grid-cols-4">
          {t.promises.map((r, i) => {
            const Icon = PROMISE_ICONS[i];
            return (
              <li key={r.title} className="flex gap-3">
                <Icon aria-hidden="true" className="mt-0.5 size-6 shrink-0 text-enamel-ink" />
                <div>
                  <p className="font-bold">{r.title}</p>
                  <p className="text-[0.92rem] text-ink-soft">{r.body}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
}
