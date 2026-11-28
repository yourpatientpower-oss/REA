import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { PreviewRouter } from "./PreviewRouter";

const Router = import.meta.env.VITE_PREVIEW ? PreviewRouter : BrowserRouter;
import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";
import { Benefits } from "./pages/Benefits";
import { Claim } from "./pages/Claim";
import { Appeal } from "./pages/Appeal";
import { Glossary } from "./pages/Glossary";
const Numbers = lazy(() => import("./pages/Numbers").then((m) => ({ default: m.Numbers })));
import { About, NotFound } from "./pages/About";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="benefits" element={<Benefits />} />
          <Route path="claim" element={<Claim />} />
          <Route path="appeal" element={<Appeal />} />
          <Route path="glossary" element={<Glossary />} />
          <Route path="numbers" element={<Suspense fallback={<p className="p-10 text-center">Loading the numbers…</p>}><Numbers /></Suspense>} />
          <Route path="about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Router>
  );
}
