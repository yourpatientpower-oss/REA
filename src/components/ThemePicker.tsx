import { useEffect, useState } from "react";
import { Palette, X } from "lucide-react";

/* Preview-only: lets a reviewer try other colour themes live. Only the shell, ground and
   accent tokens change; layout, type and the pen-blue notes stay the same. */
type Theme = { id: string; name: string; vars: Record<string, string> };

export const THEMES: Theme[] = [
  { id: "recipe", name: "Recipe green", vars: { enamel: "#1e5b4c", "enamel-deep": "#143f34", "enamel-soft": "#d6e6dd", ground: "#e8eeea", "ground-deep": "#dbe4de", rule: "#c8423a", "rule-deep": "#a8342d", line: "#c9d5ce" } },
  { id: "navy", name: "Navy & marigold", vars: { enamel: "#1f3a5f", "enamel-deep": "#152a45", "enamel-soft": "#d9e2ef", ground: "#eceff4", "ground-deep": "#dfe4ec", rule: "#b45309", "rule-deep": "#92400e", line: "#c8d1de" } },
  { id: "plum", name: "Plum & apricot", vars: { enamel: "#4b2a55", "enamel-deep": "#36183f", "enamel-soft": "#e7dcea", ground: "#f1ecf2", "ground-deep": "#e6dde8", rule: "#c2410c", "rule-deep": "#9a3412", line: "#d6c9d9" } },
  { id: "ocean", name: "Ocean & coral", vars: { enamel: "#0b5563", "enamel-deep": "#073f49", "enamel-soft": "#d3e8ec", ground: "#e9f1f3", "ground-deep": "#dbe7ea", rule: "#c23a4e", "rule-deep": "#9f2d3f", line: "#c6d8dc" } },
  { id: "charcoal", name: "Charcoal & tomato", vars: { enamel: "#2b2f33", "enamel-deep": "#1c1f22", "enamel-soft": "#e2e3e4", ground: "#efefec", "ground-deep": "#e3e3df", rule: "#c0392b", "rule-deep": "#9c2d22", line: "#d2d2cd" } },
  { id: "midnight", name: "Midnight & mint", vars: { enamel: "#172a3a", "enamel-deep": "#0e1c28", "enamel-soft": "#d4e5df", ground: "#eef2f1", "ground-deep": "#e1e8e6", rule: "#0f7b5f", "rule-deep": "#0b5e48", line: "#cbd6d3" } },
];

function apply(t: Theme) {
  const root = document.documentElement;
  for (const [k, v] of Object.entries(t.vars)) root.style.setProperty(`--color-${k}`, v);
}

export function ThemePicker() {
  const [open, setOpen] = useState(true);
  const [current, setCurrent] = useState(() => {
    try { return localStorage.getItem("preview-theme") ?? "recipe"; } catch { return "recipe"; }
  });

  useEffect(() => {
    const t = THEMES.find((x) => x.id === current) ?? THEMES[0];
    apply(t);
    try { localStorage.setItem("preview-theme", t.id); } catch { /* storage may be blocked */ }
  }, [current]);

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="no-print fixed right-4 bottom-4 z-50 inline-flex items-center gap-2 rounded-full bg-white px-4 py-3 font-bold text-ink shadow-[var(--shadow-card-lift)] ring-1 ring-line"
      >
        <Palette aria-hidden="true" className="size-5" /> Try a color theme
      </button>
    );
  }

  return (
    <div role="region" aria-label="Color themes" className="no-print fixed right-4 bottom-4 z-50 w-[min(20rem,calc(100vw-2rem))] rounded-lg bg-white p-4 text-ink shadow-[var(--shadow-card-lift)] ring-1 ring-line">
      <div className="flex items-center justify-between">
        <p className="font-bold">Try a color theme</p>
        <button type="button" onClick={() => setOpen(false)} className="rounded p-1 hover:bg-ground" aria-label="Hide color themes">
          <X aria-hidden="true" className="size-5" />
        </button>
      </div>
      <p className="mt-1 text-[0.85rem] text-ink-soft">Click one, then browse the pages. Only the colors change.</p>
      <ul className="mt-3 grid gap-1.5">
        {THEMES.map((t) => (
          <li key={t.id}>
            <button
              type="button"
              onClick={() => setCurrent(t.id)}
              aria-pressed={current === t.id}
              className={`flex w-full items-center gap-3 rounded-md border-2 px-2.5 py-2 text-left font-bold transition-colors ${current === t.id ? "border-ink" : "border-transparent hover:bg-ground"}`}
            >
              <span aria-hidden="true" className="flex overflow-hidden rounded ring-1 ring-black/10">
                <span className="size-6" style={{ background: t.vars.enamel }} />
                <span className="size-6" style={{ background: t.vars.rule }} />
                <span className="size-6" style={{ background: t.vars.ground }} />
              </span>
              {t.name}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
