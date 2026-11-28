import { Link } from "react-router-dom";
import { IndexCard, PageHead } from "../components/ui";
import { SITE_NAME } from "../site";
import { useT } from "../prefs";

const COPY = {
  en: {
    title: "About & privacy",
    lead: `${SITE_NAME} is a free helper for the paperwork side of health care. Here's how it works and how we treat your information.`,
    whatT: "What this site is",
    what: [
      "We explain health insurance in plain English, help you read a claim or denial, and write appeal letters. It's free, and there's nothing to sign up for or buy.",
      "The claim explainer, plan summary and letter writer use AI (Claude, made by Anthropic) to read what you paste. AI can make mistakes, so always check the answer against your paperwork.",
    ],
    privacyT: "Your privacy",
    privacy: [
      "We don't store what you paste or type. It's sent to the AI once to write your answer, then it's gone.",
      "We don't use accounts, and we don't ask for your email.",
      "Please remove your Social Security number and anything you don't need before you paste.",
      "Your letter stays on your screen until you copy, download or print it.",
    ],
    adviceT: "Not legal or medical advice",
    advice: "This site gives general information, not legal or medical advice. Plans have their own rules and deadlines. For help with your specific situation, contact your insurer, your state's insurance department, or a patient advocate.",
    helpT: "Where else to get help",
    help: [
      { name: "Your insurance company", body: "Call the member services number on the back of your card. Ask for a case number and write down who you talked to." },
      { name: "Your state's insurance department", body: "They handle complaints about job-based and Marketplace plans. Search \"[your state] department of insurance consumer help\"." },
      { name: "Medicare: 1-800-MEDICARE (1-800-633-4227)", body: "Help with Medicare and Medicare Advantage claims and appeals. Free counseling is also available through your state's SHIP program." },
      { name: "Your state Medicaid office", body: "For Medicaid denials, ask about an appeal or a state fair hearing." },
      { name: "A patient advocate", body: "Many hospitals have free patient advocates. Independent advocates also exist, some for a fee." },
    ],
    back: "Back to home",
    nfT: "We couldn't find that page.",
    nfP: "The link may be old, or there may be a typo in the address.",
    nfBtn: "Go to the home page",
  },
  es: {
    title: "Acerca de y privacidad",
    lead: `${SITE_NAME} es una ayuda gratuita con los papeles de la atención médica. Así funciona y así tratamos su información.`,
    whatT: "Qué es este sitio",
    what: [
      "Explicamos el seguro médico en palabras sencillas, le ayudamos a leer un reclamo o una negación y escribimos cartas de apelación. Es gratis y no hay que registrarse ni comprar nada.",
      "El explicador de reclamos, el resumen del plan y el escritor de cartas usan IA (Claude, de Anthropic) para leer lo que pega. La IA puede equivocarse, así que siempre compare la respuesta con sus papeles.",
    ],
    privacyT: "Su privacidad",
    privacy: [
      "No guardamos lo que pega o escribe. Se envía a la IA una vez para escribir su respuesta y luego se borra.",
      "No usamos cuentas ni le pedimos su correo electrónico.",
      "Antes de pegar, quite su número de Seguro Social y cualquier dato que no haga falta.",
      "Su carta se queda en su pantalla hasta que la copie, la descargue o la imprima.",
    ],
    adviceT: "No son consejos legales ni médicos",
    advice: "Este sitio da información general, no consejos legales ni médicos. Cada plan tiene sus propias reglas y fechas límite. Para ayuda con su caso, comuníquese con su aseguradora, con el departamento de seguros de su estado o con un defensor del paciente.",
    helpT: "Dónde más pedir ayuda",
    help: [
      { name: "Su compañía de seguros", body: "Llame al número de servicios para miembros que está detrás de su tarjeta. Pida un número de caso y anote con quién habló." },
      { name: "El departamento de seguros de su estado", body: "Atiende quejas sobre planes del trabajo y del Mercado de Seguros. Busque \"[su estado] departamento de seguros ayuda al consumidor\"." },
      { name: "Medicare: 1-800-MEDICARE (1-800-633-4227)", body: "Ayuda con reclamos y apelaciones de Medicare y Medicare Advantage, también en español. El programa SHIP de su estado ofrece asesoría gratuita." },
      { name: "La oficina de Medicaid de su estado", body: "Si Medicaid le niega algo, pregunte por una apelación o una audiencia imparcial estatal." },
      { name: "Un defensor del paciente", body: "Muchos hospitales tienen defensores del paciente gratuitos. También hay defensores independientes, algunos con costo." },
    ],
    back: "Volver al inicio",
    nfT: "No encontramos esa página.",
    nfP: "Quizá el enlace es viejo o hay un error en la dirección.",
    nfBtn: "Ir a la página de inicio",
  },
};

export function About() {
  const t = useT(COPY);
  return (
    <>
      <PageHead title={t.title} lead={t.lead} />
      <div className="mx-auto -mt-8 grid max-w-6xl gap-6 px-4 sm:px-6 lg:grid-cols-2">
        <IndexCard title={t.whatT} as="div">
          <div className="space-y-3">{t.what.map((p) => <p key={p}>{p}</p>)}</div>
        </IndexCard>
        <IndexCard title={t.privacyT} as="div">
          <ul className="list-disc space-y-2 pl-5">{t.privacy.map((p) => <li key={p}>{p}</li>)}</ul>
        </IndexCard>
        <IndexCard title={t.adviceT} as="div">
          <p>{t.advice}</p>
        </IndexCard>
        <IndexCard title={t.helpT} as="div">
          <ul className="grid gap-3">
            {t.help.map((h) => (
              <li key={h.name}>
                <p className="font-bold">{h.name}</p>
                <p className="text-[0.95rem] text-ink-soft">{h.body}</p>
              </li>
            ))}
          </ul>
        </IndexCard>
      </div>
      <p className="mx-auto mt-10 max-w-6xl px-4 sm:px-6">
        <Link to="/" className="font-bold text-enamel-ink underline">{t.back}</Link>
      </p>
    </>
  );
}

export function NotFound() {
  const t = useT(COPY);
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <p className="font-typed text-6xl font-bold text-rule-deep">404</p>
      <h1 className="mt-4 text-3xl">{t.nfT}</h1>
      <p className="mt-3 text-ink-soft">{t.nfP}</p>
      <Link to="/" className="btn btn-green mt-6">{t.nfBtn}</Link>
    </div>
  );
}
