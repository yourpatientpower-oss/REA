import { useEffect, type ReactNode } from "react";
import { MemoryRouter, useLocation, useNavigate } from "react-router-dom";

/* Used only for the shareable preview build, where the page lives inside a sandbox that
   allows nothing but a plain "#name" in the address. Production uses BrowserRouter. */
const toPath = (hash: string) => {
  const name = hash.replace(/^#/, "");
  return /^[a-z-]+$/.test(name) && name !== "home" ? `/${name}` : "/";
};

function HashSync() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  useEffect(() => {
    const name = pathname.replace(/^\//, "") || "home";
    if (location.hash.slice(1) !== name) history.replaceState(null, "", `#${name}`);
  }, [pathname]);
  useEffect(() => {
    const onHash = () => navigate(toPath(location.hash));
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, [navigate]);
  return null;
}

export function PreviewRouter({ children }: { children: ReactNode }) {
  return (
    <MemoryRouter initialEntries={[toPath(typeof location !== "undefined" ? location.hash : "")]}>
      <HashSync />
      {children}
    </MemoryRouter>
  );
}
