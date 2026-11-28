import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { Info, ShieldCheck } from "lucide-react";
import { findTerm, localize } from "../data/glossary";
import { useLang, useT } from "../prefs";

/* ---------- Index card ---------- */
export function IndexCard({
  title,
  aside,
  children,
  className = "",
  as: Tag = "section",
  num,
  style,
}: {
  title?: ReactNode;
  aside?: ReactNode;
  children: ReactNode;
  className?: string;
  as?: "section" | "div" | "article" | "li";
  num?: number;
  style?: React.CSSProperties;
}) {
  return (
    <Tag className={`index-card ${className}`} style={style}>
      {title && (
        <header className="card-rule flex items-baseline gap-3 px-5 pt-4 pb-2.5 sm:px-6">
          {num !== undefined && (
            <span aria-hidden="true" className="font-typed text-lg font-bold text-rule-deep">
              {num}.
            </span>
          )}
          <h3 className="text-lg font-bold">{title}</h3>
          {aside && <div className="ml-auto shrink-0">{aside}</div>}
        </header>
      )}
      <div className="px-5 pt-4 pb-5 sm:px-6">{children}</div>
    </Tag>
  );
}

/* ---------- Page heading on the green band ---------- */
export function PageHead({ title, lead, children }: { title: string; lead: ReactNode; children?: ReactNode }) {
  return (
    <div className="bg-enamel text-white">
      <div className="mx-auto max-w-6xl px-4 pt-10 pb-16 sm:px-6 sm:pt-14 sm:pb-20">
        <h1 className="max-w-3xl text-[2.1rem] sm:text-5xl">{title}</h1>
        <p className="mt-4 max-w-2xl text-lg text-on-shell">{lead}</p>
        {children}
      </div>
    </div>
  );
}

/* ---------- Glossary term with a tap/hover definition ---------- */
export function Term({ id, children }: { id: string; children?: ReactNode }) {
  const lang = useLang();
  const found = findTerm(id);
  const term = found && localize(found, lang);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);
  const tipId = useId();
  const hoverTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onDown = (e: PointerEvent) => ref.current && !ref.current.contains(e.target as Node) && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  if (!term) return <>{children}</>;
  return (
    <span
      ref={ref}
      className="relative inline"
      onMouseEnter={() => { window.clearTimeout(hoverTimer.current); setOpen(true); }}
      onMouseLeave={() => { hoverTimer.current = window.setTimeout(() => setOpen(false), 150); }}
    >
      <button
        type="button"
        className="cursor-help underline decoration-pen/60 decoration-dotted decoration-2 underline-offset-[0.22em] hover:decoration-pen"
        aria-expanded={open}
        aria-describedby={open ? tipId : undefined}
        onClick={() => setOpen((o) => !o)}
      >
        {children ?? term.term}
      </button>
      {open && (
        <span
          role="tooltip"
          id={tipId}
          className="absolute top-full left-1/2 z-40 mt-2 block w-[min(19rem,80vw)] -translate-x-1/2 rounded-md bg-card p-4 text-left text-[0.9rem] leading-snug font-normal text-ink shadow-[var(--shadow-card-lift)] ring-1 ring-line"
        >
          <span className="card-rule mb-2 block pb-1.5 font-bold">{term.term}{term.aka ? ` (${term.aka})` : ""}</span>
          <span className="block">{term.definition}</span>
          <Link to={`/glossary#${term.id}`} className="mt-2 inline-block font-bold text-pen underline">
            {lang === "es" ? "Ver un ejemplo" : "See an example"}
          </Link>
        </span>
      )}
    </span>
  );
}

/* ---------- Notices ---------- */
export function Disclaimer({ className = "" }: { className?: string }) {
  const text = useT({
    en: "This site gives general information, not legal or medical advice. For help, contact your insurer, your state's insurance department, or a patient advocate.",
    es: "Este sitio da información general, no consejos legales ni médicos. Para obtener ayuda, comuníquese con su aseguradora, con el departamento de seguros de su estado o con un defensor del paciente.",
  });
  return (
    <p className={`flex gap-3 rounded-md bg-ground-deep px-4 py-3 text-[0.9rem] text-ink-soft ${className}`}>
      <Info aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-enamel-ink" />
      <span>{text}</span>
    </p>
  );
}

export function PrivacyNote({ className = "" }: { className?: string }) {
  const text = useT({
    en: "We don't save what you paste. It's used once to write your answer, then it's gone. Please remove your Social Security number first.",
    es: "No guardamos lo que pega. Se usa una sola vez para escribir su respuesta y luego se borra. Antes de pegar, quite su número de Seguro Social.",
  });
  return (
    <p className={`flex gap-3 text-[0.9rem] text-ink-soft ${className}`}>
      <ShieldCheck aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-ok" />
      <span>{text}</span>
    </p>
  );
}

export function ErrorNote({ children }: { children: ReactNode }) {
  const title = useT({ en: "That didn't work.", es: "No funcionó." });
  return (
    <div role="alert" className="rounded-md border-2 border-rule bg-error-bg px-4 py-3 text-[0.95rem]">
      <strong className="block text-rule-deep">{title}</strong>
      {children}
    </div>
  );
}

export function Spinner({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center gap-2" role="status">
      <span aria-hidden="true" className="size-4 animate-spin rounded-full border-2 border-current border-r-transparent" />
      {label}
    </span>
  );
}
