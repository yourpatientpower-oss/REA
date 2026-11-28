import { useMemo, useState } from "react";
import type { ClaimExplanation } from "../../shared/schemas";
import { useLang, type Lang } from "../prefs";

type Highlight = ClaimExplanation["highlights"][number];
type Placed = Highlight & { start: number; end: number; n: number };

const KIND_LABELS: Record<Lang, Record<Highlight["kind"], string>> = {
  en: { reason: "Why", owe: "Money", deadline: "Deadline", issue: "Check this" },
  es: { reason: "Por qué", owe: "Dinero", deadline: "Fecha límite", issue: "Revisar" },
};
const DOC_COPY = {
  en: { title: "Your paperwork, marked up", colors: "Highlight colors", notes: "Margin notes", none: "Nothing to mark up here. See the cards below.", note: "Note" },
  es: { title: "Sus papeles, marcados", colors: "Colores del resaltado", notes: "Notas al margen", none: "No hay nada que marcar aquí. Vea las tarjetas de abajo.", note: "Nota" },
};

function place(text: string, highlights: Highlight[]): Placed[] {
  const lower = text.toLowerCase();
  const found: Omit<Placed, "n">[] = [];
  for (const h of highlights) {
    const q = h.quote.trim();
    if (q.length < 2) continue;
    let start = text.indexOf(q);
    if (start < 0) start = lower.indexOf(q.toLowerCase());
    if (start < 0) continue;
    const end = start + q.length;
    if (found.some((f) => start < f.end && end > f.start)) continue;
    found.push({ ...h, start, end });
  }
  return found.sort((a, b) => a.start - b.start).map((f, i) => ({ ...f, n: i + 1 }));
}

/* The signature move: your own paperwork, marked up like a friend went over it with a highlighter. */
export function MarkedDoc({ text, highlights, label }: { text: string; highlights: Highlight[]; label?: string }) {
  const lang = useLang();
  const KIND_LABEL = KIND_LABELS[lang];
  const c = DOC_COPY[lang];
  const placed = useMemo(() => place(text, highlights), [text, highlights]);
  const [active, setActive] = useState<number | null>(null);

  const segments: React.ReactNode[] = [];
  let cursor = 0;
  for (const p of placed) {
    if (p.start > cursor) segments.push(text.slice(cursor, p.start));
    segments.push(
      <mark
        key={p.n}
        tabIndex={0}
        aria-describedby={`note-${p.n}`}
        className={`hl hl-${p.kind} ${active === p.n ? "is-active" : ""}`}
        onMouseEnter={() => setActive(p.n)}
        onMouseLeave={() => setActive(null)}
        onFocus={() => setActive(p.n)}
        onBlur={() => setActive(null)}
      >
        {text.slice(p.start, p.end)}
        <span className="note-num" aria-hidden="true">{p.n}</span>
      </mark>,
    );
    cursor = p.end;
  }
  if (cursor < text.length) segments.push(text.slice(cursor));

  return (
    <div className="index-card overflow-hidden">
      <div className="card-rule flex flex-wrap items-baseline gap-x-3 gap-y-1 px-5 pt-4 pb-2.5 sm:px-6">
        <h3 className="text-lg font-bold">{c.title}</h3>
        {label && <span className="font-typed text-sm font-bold text-rule-deep">{label}</span>}
        <ul className="ml-auto flex flex-wrap gap-x-3 gap-y-1 text-xs text-ink-soft" aria-label={c.colors}>
          {(["reason", "owe", "deadline", "issue"] as const).map((k) => (
            <li key={k} className="flex items-center gap-1.5">
              <span aria-hidden="true" className={`hl hl-${k} inline-block h-3 w-5`} />
              {KIND_LABEL[k]}
            </li>
          ))}
        </ul>
      </div>
      <div className="grid gap-0 md:grid-cols-[minmax(0,1fr)_17rem]">
        <pre className="font-typed min-w-0 overflow-x-auto px-5 py-5 text-[0.86rem] leading-[1.85] whitespace-pre-wrap [overflow-wrap:anywhere] text-doc sm:px-6">
          {segments}
        </pre>
        <ol className="grid content-start gap-4 border-t border-dashed border-line px-5 py-5 md:border-t-0 md:border-l md:pl-5" aria-label={c.notes}>
          {placed.length === 0 && (
            <li className="font-hand text-lg text-pen">{c.none}</li>
          )}
          {placed.map((p) => (
            <li
              key={p.n}
              id={`note-${p.n}`}
              onMouseEnter={() => setActive(p.n)}
              onMouseLeave={() => setActive(null)}
              className={`flex gap-2.5 rounded-md p-1.5 transition-colors ${active === p.n ? "bg-note-bg" : ""}`}
            >
              <span className="note-num mt-1 shrink-0" aria-hidden="true">{p.n}</span>
              <span>
                <span className="sr-only">{c.note} {p.n}, {KIND_LABEL[p.kind]}: </span>
                <span className="font-hand text-[1.08rem] leading-snug text-pen">{p.note}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
