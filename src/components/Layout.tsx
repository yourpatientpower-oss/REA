import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { Menu, Moon, Sun, X } from "lucide-react";
import { SITE_NAME } from "../site";
import { usePrefs, useT } from "../prefs";

const COPY = {
  en: {
    nav: [
      { to: "/benefits", label: "My benefits" },
      { to: "/claim", label: "Explain a claim" },
      { to: "/appeal", label: "Appeal letter" },
      { to: "/glossary", label: "Glossary" },
      { to: "/numbers", label: "The numbers" },
    ],
    skip: "Skip to main content",
    menu: "Menu",
    main: "Main",
    langLabel: "Español",
    langAria: "Ver el sitio en español",
    dark: "Switch to dark mode",
    light: "Switch to light mode",
    blurb: "Free, plain-English help with health insurance. This site gives general information, not legal or medical advice. For help, contact your insurer, your state's insurance department, or a patient advocate.",
    tools: "Tools",
    learn: "Learn",
    toolLinks: [["/benefits", "Understand my benefits"], ["/claim", "Explain a claim"], ["/appeal", "Write an appeal letter"]],
    learnLinks: [["/glossary", "Glossary"], ["/numbers", "The numbers"], ["/about", "About & privacy"]],
  },
  es: {
    nav: [
      { to: "/benefits", label: "Mis beneficios" },
      { to: "/claim", label: "Explicar un reclamo" },
      { to: "/appeal", label: "Carta de apelación" },
      { to: "/glossary", label: "Glosario" },
      { to: "/numbers", label: "Las cifras" },
    ],
    skip: "Ir al contenido principal",
    menu: "Menú",
    main: "Principal",
    langLabel: "English",
    langAria: "View the site in English",
    dark: "Cambiar a modo oscuro",
    light: "Cambiar a modo claro",
    blurb: "Ayuda gratuita y en palabras sencillas con su seguro médico. Este sitio da información general, no consejos legales ni médicos. Para obtener ayuda, comuníquese con su aseguradora, con el departamento de seguros de su estado o con un defensor del paciente.",
    tools: "Herramientas",
    learn: "Aprenda",
    toolLinks: [["/benefits", "Entender mis beneficios"], ["/claim", "Explicar un reclamo"], ["/appeal", "Escribir una carta de apelación"]],
    learnLinks: [["/glossary", "Glosario"], ["/numbers", "Las cifras"], ["/about", "Acerca de y privacidad"]],
  },
};

function Logo() {
  return (
    <svg aria-hidden="true" viewBox="0 0 32 32" className="size-8 shrink-0">
      <rect x="3" y="6" width="26" height="20" rx="2.5" fill="#fff" />
      <rect x="3" y="10" width="26" height="2" fill="#c23a4e" />
      <rect x="7" y="15" width="14" height="1.6" rx=".8" fill="#cfe0f3" />
      <rect x="7" y="19" width="18" height="1.6" rx=".8" fill="#cfe0f3" />
      <path d="M22 3.5h5.5a1.5 1.5 0 0 1 1.5 1.5V8H22z" fill="#f2c75c" />
    </svg>
  );
}

/* Language and light/dark switches, shown in the header at every width. */
function Switches() {
  const { lang, setLang, mode, setMode } = usePrefs();
  const t = useT(COPY);
  return (
    <div className="flex items-center gap-1">
      <button
        type="button"
        lang={lang === "en" ? "es" : "en"}
        aria-label={t.langAria}
        onClick={() => setLang(lang === "en" ? "es" : "en")}
        className="inline-flex min-h-11 items-center rounded-md border border-white/30 px-3 text-[0.9rem] font-bold text-white hover:bg-enamel-deep"
      >
        <span className="sm:hidden">{lang === "en" ? "ES" : "EN"}</span>
        <span className="hidden sm:inline">{t.langLabel}</span>
      </button>
      <button
        type="button"
        aria-label={mode === "dark" ? t.light : t.dark}
        title={mode === "dark" ? t.light : t.dark}
        onClick={() => setMode(mode === "dark" ? "light" : "dark")}
        className="inline-grid size-11 place-items-center rounded-md text-white hover:bg-enamel-deep"
      >
        {mode === "dark" ? <Sun aria-hidden="true" className="size-5" /> : <Moon aria-hidden="true" className="size-5" />}
      </button>
    </div>
  );
}

export function Layout() {
  const [open, setOpen] = useState(false);
  const { pathname, hash } = useLocation();
  const t = useT(COPY);

  useEffect(() => {
    setOpen(false);
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) { el.scrollIntoView(); return; }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <div className="flex min-h-screen flex-col bg-ground text-ink">
      <a href="#main" className="sr-only z-50 rounded bg-card px-4 py-2 font-bold focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
        {t.skip}
      </a>
      <header className="no-print sticky top-0 z-30 bg-enamel text-white shadow-[0_1px_0_rgb(255_255_255/0.08)]">
        <div className="mx-auto flex max-w-6xl items-center gap-2 px-4 py-3 sm:gap-4 sm:px-6">
          <Link to="/" className="mr-auto flex items-center gap-2.5 rounded text-xl font-bold no-underline">
            <Logo />
            {SITE_NAME}
          </Link>
          <nav aria-label={t.main} className="hidden xl:block">
            <ul className="flex items-center gap-1">
              {t.nav.map((n) => (
                <li key={n.to}>
                  <NavLink
                    to={n.to}
                    className={({ isActive }) =>
                      `block rounded-md px-3 py-2 font-bold no-underline transition-colors ${
                        isActive ? "bg-white text-enamel" : "text-on-shell hover:bg-enamel-deep hover:text-white"
                      }`
                    }
                  >
                    {n.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <Switches />
          <button
            type="button"
            className="inline-flex min-h-11 items-center gap-2 rounded-md px-3 font-bold hover:bg-enamel-deep xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
            <span className="hidden sm:inline">{t.menu}</span>
            <span className="sr-only sm:hidden">{t.menu}</span>
          </button>
        </div>
        {open && (
          <nav id="mobile-nav" aria-label={t.main} className="border-t border-white/10 xl:hidden">
            <ul className="mx-auto grid max-w-6xl gap-1 px-4 py-3">
              {t.nav.map((n) => (
                <li key={n.to}>
                  <NavLink
                    to={n.to}
                    className={({ isActive }) =>
                      `block rounded-md px-3 py-3 text-lg font-bold no-underline ${isActive ? "bg-white text-enamel" : "hover:bg-enamel-deep"}`
                    }
                  >
                    {n.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </header>

      <main id="main" className="flex-1">
        <Outlet />
      </main>

      <footer className="no-print mt-20 bg-enamel-deep text-on-shell-soft">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="flex items-center gap-2.5 text-lg font-bold text-white">
              <Logo /> {SITE_NAME}
            </p>
            <p className="mt-3 max-w-md text-[0.9rem]">{t.blurb}</p>
          </div>
          <div>
            <h2 className="text-sm font-bold tracking-wide text-white uppercase">{t.tools}</h2>
            <ul className="mt-3 grid gap-2">
              {t.toolLinks.map(([to, label]) => <li key={to}><Link className="hover:text-white" to={to}>{label}</Link></li>)}
            </ul>
          </div>
          <div>
            <h2 className="text-sm font-bold tracking-wide text-white uppercase">{t.learn}</h2>
            <ul className="mt-3 grid gap-2">
              {t.learnLinks.map(([to, label]) => <li key={to}><Link className="hover:text-white" to={to}>{label}</Link></li>)}
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}
