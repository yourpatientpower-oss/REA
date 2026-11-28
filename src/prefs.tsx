import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type Lang = "en" | "es";
export type Mode = "light" | "dark";

type Prefs = { lang: Lang; setLang: (l: Lang) => void; mode: Mode; setMode: (m: Mode) => void };
const PrefsContext = createContext<Prefs>({ lang: "en", setLang: () => {}, mode: "light", setMode: () => {} });

const read = (k: string) => { try { return localStorage.getItem(k); } catch { return null; } };
const write = (k: string, v: string) => { try { localStorage.setItem(k, v); } catch { /* storage may be blocked */ } };

function initialLang(): Lang {
  const saved = read("lang");
  if (saved === "en" || saved === "es") return saved;
  return typeof navigator !== "undefined" && navigator.language?.toLowerCase().startsWith("es") ? "es" : "en";
}

function initialMode(): Mode {
  const saved = read("mode");
  if (saved === "light" || saved === "dark") return saved;
  const attr = document.documentElement.getAttribute("data-theme");
  if (attr === "light" || attr === "dark") return attr;
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function PrefsProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang);
  const [mode, setModeState] = useState<Mode>(initialMode);

  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", mode);
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", mode === "dark" ? "#08191d" : "#0b5563");
  }, [mode]);

  const setLang = useCallback((l: Lang) => { setLangState(l); write("lang", l); }, []);
  const setMode = useCallback((m: Mode) => { setModeState(m); write("mode", m); }, []);
  const value = useMemo(() => ({ lang, setLang, mode, setMode }), [lang, setLang, mode, setMode]);
  return <PrefsContext.Provider value={value}>{children}</PrefsContext.Provider>;
}

export const usePrefs = () => useContext(PrefsContext);
export const useLang = () => useContext(PrefsContext).lang;

/** Pick the right copy block for the current language. */
export function useT<T>(copy: Record<Lang, T>): T {
  return copy[useLang()];
}
