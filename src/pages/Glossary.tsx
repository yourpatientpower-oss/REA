import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { GLOSSARY } from "../data/glossary";
import { PageHead } from "../components/ui";

const TAB_COLORS = ["bg-mustard", "bg-salmon", "bg-mint", "bg-blueline"];

export function Glossary() {
  const [q, setQ] = useState("");
  const sorted = useMemo(() => [...GLOSSARY].sort((a, b) => a.term.localeCompare(b.term)), []);
  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return sorted;
    return sorted.filter((t) => [t.term, t.aka ?? "", t.definition].some((x) => x.toLowerCase().includes(s)));
  }, [q, sorted]);

  const groups = useMemo(() => {
    const m = new Map<string, typeof filtered>();
    for (const t of filtered) {
      const L = t.term[0].toUpperCase();
      m.set(L, [...(m.get(L) ?? []), t]);
    }
    return m;
  }, [filtered]);

  const letters = useMemo(() => [...new Set(sorted.map((t) => t.term[0].toUpperCase()))], [sorted]);

  return (
    <>
      <PageHead
        title="Glossary"
        lead={`${GLOSSARY.length} insurance words, explained in plain English, each with a real-life example. Look them up whenever a letter stops making sense.`}
      />
      <div className="sticky top-[3.6rem] z-20 bg-ground/95 backdrop-blur-sm">
        <div className="mx-auto max-w-6xl px-4 pt-4 sm:px-6">
          <div className="flex flex-wrap items-end gap-4">
            <div className="relative w-full max-w-sm">
              <label htmlFor="g-search" className="sr-only">Search the glossary</label>
              <Search aria-hidden="true" className="absolute top-1/2 left-3 size-5 -translate-y-1/2 text-ink-soft" />
              <input id="g-search" type="search" className="field pl-10" placeholder="Search, like 'deductible' or 'HSA'" value={q} onChange={(e) => setQ(e.target.value)} />
            </div>
            <p aria-live="polite" className="pb-2 text-[0.9rem] text-ink-soft">
              {q ? `${filtered.length} ${filtered.length === 1 ? "match" : "matches"}` : ""}
            </p>
          </div>
          <nav aria-label="Jump to letter" className="mt-3 overflow-x-auto">
            <ul className="flex gap-1">
              {letters.map((L, i) => {
                const has = groups.has(L);
                return (
                  <li key={L}>
                    {has ? (
                      <a href={`#letter-${L}`} className={`tab w-10 justify-center no-underline transition-transform hover:-translate-y-0.5 ${TAB_COLORS[i % TAB_COLORS.length]}`}>
                        {L}
                      </a>
                    ) : (
                      <span className="tab w-10 justify-center bg-ground-deep text-[#7f8d87]" aria-disabled="true">{L}</span>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
        <div className="h-1 bg-white shadow-[0_1px_0_var(--color-line)]" />
      </div>

      <div className="mx-auto mt-8 max-w-6xl px-4 sm:px-6">
        {filtered.length === 0 && (
          <div className="rounded-md border-2 border-dashed border-[#a9bdb2] p-10 text-center">
            <p className="text-lg font-bold">No words match "{q}".</p>
            <p className="mt-1 text-ink-soft">Try a shorter word, or check the spelling.</p>
            <button type="button" className="btn btn-quiet mt-4" onClick={() => setQ("")}>Show all words</button>
          </div>
        )}
        <div className="grid gap-10">
          {[...groups.entries()].map(([L, terms]) => (
            <section key={L} id={`letter-${L}`} aria-labelledby={`h-${L}`} className="scroll-mt-48 grid gap-4 md:grid-cols-[4rem_1fr]">
              <h2 id={`h-${L}`} className="font-typed text-5xl font-bold text-rule">{L}</h2>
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
                        <span className="font-hand text-[1.05rem] text-pen">For example: </span>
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
