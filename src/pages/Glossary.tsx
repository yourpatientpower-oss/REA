import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { GLOSSARY, localize } from "../data/glossary";
import { useLang, useT } from "../prefs";

const COPY = {
  en: {
    title: "Glossary",
    lead: (n: number) => `${n} insurance words, explained in plain English, each with a real-life example. Look them up whenever a letter stops making sense.`,
    search: "Search the glossary",
    ph: "Search, like 'deductible' or 'HSA'",
    matches: (n: number) => `${n} ${n === 1 ? "match" : "matches"}`,
    jump: "Jump to letter",
    none: (q: string) => `No words match "${q}".`,
    noneHint: "Try a shorter word, or check the spelling.",
    all: "Show all words",
    forExample: "For example: ",
  },
  es: {
    title: "Glosario",
    lead: (n: number) => `${n} palabras de seguros explicadas en palabras sencillas, cada una con un ejemplo de la vida real. Búsquelas cuando una carta deje de tener sentido.`,
    search: "Buscar en el glosario",
    ph: "Busque, por ejemplo, 'deducible' o 'HSA'",
    matches: (n: number) => `${n} ${n === 1 ? "resultado" : "resultados"}`,
    jump: "Ir a la letra",
    none: (q: string) => `Ninguna palabra coincide con "${q}".`,
    noneHint: "Pruebe una palabra más corta o revise cómo la escribió.",
    all: "Mostrar todas las palabras",
    forExample: "Por ejemplo: ",
  },
};

const first = (s: string) => s.normalize("NFD")[0].toUpperCase();
import { PageHead } from "../components/ui";

const TAB_COLORS = ["bg-mustard", "bg-salmon", "bg-mint", "bg-[#cfe0f3]"];

export function Glossary() {
  const lang = useLang();
  const c = useT(COPY);
  const [q, setQ] = useState("");
  const sorted = useMemo(() => GLOSSARY.map((g) => localize(g, lang)).sort((a, b) => a.term.localeCompare(b.term, lang)), [lang]);
  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return sorted;
    return sorted.filter((t) => [t.term, t.aka ?? "", t.definition].some((x) => x.toLowerCase().includes(s)));
  }, [q, sorted]);

  const groups = useMemo(() => {
    const m = new Map<string, typeof filtered>();
    for (const t of filtered) {
      const L = first(t.term);
      m.set(L, [...(m.get(L) ?? []), t]);
    }
    return m;
  }, [filtered]);

  const letters = useMemo(() => [...new Set(sorted.map((t) => first(t.term)))], [sorted]);

  return (
    <>
      <PageHead
        title={c.title}
        lead={c.lead(GLOSSARY.length)}
      />
      <div className="sticky top-[3.6rem] z-20 bg-ground/95 backdrop-blur-sm">
        <div className="mx-auto max-w-6xl px-4 pt-4 sm:px-6">
          <div className="flex flex-wrap items-end gap-4">
            <div className="relative w-full max-w-sm">
              <label htmlFor="g-search" className="sr-only">{c.search}</label>
              <Search aria-hidden="true" className="absolute top-1/2 left-3 size-5 -translate-y-1/2 text-ink-soft" />
              <input id="g-search" type="search" className="field pl-10" placeholder={c.ph} value={q} onChange={(e) => setQ(e.target.value)} />
            </div>
            <p aria-live="polite" className="pb-2 text-[0.9rem] text-ink-soft">
              {q ? c.matches(filtered.length) : ""}
            </p>
          </div>
          <nav aria-label={c.jump} className="mt-3 overflow-x-auto">
            <ul className="flex gap-1">
              {letters.map((L, i) => {
                const has = groups.has(L);
                return (
                  <li key={L}>
                    {has ? (
                      <a href={`#letter-${L}`} onClick={(e) => { e.preventDefault(); document.getElementById(`letter-${L}`)?.scrollIntoView({ behavior: "smooth" }); }} className={`tab w-10 justify-center no-underline transition-transform hover:-translate-y-0.5 ${TAB_COLORS[i % TAB_COLORS.length]}`}>
                        {L}
                      </a>
                    ) : (
                      <span className="tab w-10 justify-center bg-ground-deep text-muted" aria-disabled="true">{L}</span>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
        <div className="h-1 bg-card shadow-[0_1px_0_var(--color-line)]" />
      </div>

      <div className="mx-auto mt-8 max-w-6xl px-4 sm:px-6">
        {filtered.length === 0 && (
          <div className="rounded-md border-2 border-dashed border-line-strong p-10 text-center">
            <p className="text-lg font-bold">{c.none(q)}</p>
            <p className="mt-1 text-ink-soft">{c.noneHint}</p>
            <button type="button" className="btn btn-quiet mt-4" onClick={() => setQ("")}>{c.all}</button>
          </div>
        )}
        <div className="grid gap-10">
          {[...groups.entries()].map(([L, terms]) => (
            <section key={L} id={`letter-${L}`} aria-labelledby={`h-${L}`} className="scroll-mt-48 grid gap-4 md:grid-cols-[4rem_1fr]">
              <h2 id={`h-${L}`} className="font-typed text-5xl font-bold text-rule-deep">{L}</h2>
              <dl className="grid gap-4 sm:grid-cols-2">
                {terms.map((t) => (
                  <div key={t.id} id={t.id} className="index-card scroll-mt-48 target:ring-2 target:ring-pen">
                    <dt className="card-rule px-5 pt-4 pb-2.5">
                      <span className="text-lg font-bold">{t.term}</span>
                      {t.aka && <span className="ml-2 text-[0.9rem] text-ink-soft">{t.aka}</span>}
                    </dt>
                    <dd className="px-5 pt-3 pb-5">
                      <p>{t.definition}</p>
                      <p className="mt-3 border-t border-dashed border-line pt-3 text-[0.95rem] text-ink-soft">
                        <span className="font-hand text-[1.05rem] text-pen">{c.forExample}</span>
                        {t.example}
                      </p>
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
