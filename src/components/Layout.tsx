import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { SITE_NAME } from "../site";
import { ThemePicker } from "./ThemePicker";

const NAV = [
  { to: "/benefits", label: "My benefits" },
  { to: "/claim", label: "Explain a claim" },
  { to: "/appeal", label: "Appeal letter" },
  { to: "/glossary", label: "Glossary" },
  { to: "/numbers", label: "The numbers" },
];

function Logo() {
  return (
    <svg aria-hidden="true" viewBox="0 0 32 32" className="size-8 shrink-0">
      <rect x="3" y="6" width="26" height="20" rx="2.5" fill="#fff" />
      <rect x="3" y="10" width="26" height="2" fill="#c8423a" />
      <rect x="7" y="15" width="14" height="1.6" rx=".8" fill="#cfe0f3" />
      <rect x="7" y="19" width="18" height="1.6" rx=".8" fill="#cfe0f3" />
      <path d="M22 3.5h5.5a1.5 1.5 0 0 1 1.5 1.5V8H22z" fill="#f2c75c" />
    </svg>
  );
}

export function Layout() {
  const [open, setOpen] = useState(false);
  const { pathname, hash } = useLocation();

  useEffect(() => {
    setOpen(false);
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) { el.scrollIntoView(); return; }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main" className="sr-only z-50 rounded bg-white px-4 py-2 font-bold focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
        Skip to main content
      </a>
      <header className="no-print sticky top-0 z-30 bg-enamel text-white shadow-[0_1px_0_rgb(255_255_255/0.08)]">
        <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3 sm:px-6">
          <Link to="/" className="flex items-center gap-2.5 rounded text-xl font-bold no-underline">
            <Logo />
            {SITE_NAME}
          </Link>
          <nav aria-label="Main" className="ml-auto hidden lg:block">
            <ul className="flex items-center gap-1">
              {NAV.map((n) => (
                <li key={n.to}>
                  <NavLink
                    to={n.to}
                    className={({ isActive }) =>
                      `block rounded-md px-3 py-2 font-bold no-underline transition-colors ${
                        isActive ? "bg-white text-enamel" : "text-[#e3eee8] hover:bg-enamel-deep hover:text-white"
                      }`
                    }
                  >
                    {n.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <button
            type="button"
            className="ml-auto inline-flex min-h-11 items-center gap-2 rounded-md px-3 font-bold hover:bg-enamel-deep lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
            Menu
          </button>
        </div>
        {open && (
          <nav id="mobile-nav" aria-label="Main" className="border-t border-white/10 lg:hidden">
            <ul className="mx-auto grid max-w-6xl gap-1 px-4 py-3">
              {NAV.map((n) => (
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

      {import.meta.env.VITE_PREVIEW && <ThemePicker />}

      <footer className="no-print mt-20 bg-enamel-deep text-[#d4e3da]">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="flex items-center gap-2.5 text-lg font-bold text-white">
              <Logo /> {SITE_NAME}
            </p>
            <p className="mt-3 max-w-md text-[0.9rem]">
              Free, plain-English help with health insurance. This site gives general information, not legal or medical advice.
              For help, contact your insurer, your state's insurance department, or a patient advocate.
            </p>
          </div>
          <div>
            <h2 className="text-sm font-bold tracking-wide text-white uppercase">Tools</h2>
            <ul className="mt-3 grid gap-2">
              <li><Link className="hover:text-white" to="/benefits">Understand my benefits</Link></li>
              <li><Link className="hover:text-white" to="/claim">Explain a claim</Link></li>
              <li><Link className="hover:text-white" to="/appeal">Write an appeal letter</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="text-sm font-bold tracking-wide text-white uppercase">Learn</h2>
            <ul className="mt-3 grid gap-2">
              <li><Link className="hover:text-white" to="/glossary">Glossary</Link></li>
              <li><Link className="hover:text-white" to="/numbers">The numbers</Link></li>
              <li><Link className="hover:text-white" to="/about">About &amp; privacy</Link></li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}
