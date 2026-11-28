import type { AiRequest, BenefitsSummary, ClaimExplanation } from "../../shared/schemas";

type ResultFor<T extends AiRequest["task"]> = T extends "claim"
  ? ClaimExplanation
  : T extends "benefits"
    ? BenefitsSummary
    : { letter: string };

export class HelperError extends Error {}

const MSG = {
  en: {
    preview: "This is a preview, so the AI helper is switched off. It works once the site is deployed with an API key.",
    network: "We couldn't reach the helper. Check your internet connection and try again.",
    missing: "The AI helper isn't running on this copy of the site yet.",
    generic: "The helper had trouble answering. Please try again.",
  },
  es: {
    preview: "Esta es una vista previa, así que el asistente de IA está apagado. Funciona cuando el sitio se publica con una clave de API.",
    network: "No pudimos conectar con el asistente. Revise su conexión a internet e inténtelo de nuevo.",
    missing: "El asistente de IA todavía no funciona en esta copia del sitio.",
    generic: "El asistente tuvo problemas para responder. Inténtelo de nuevo.",
  },
};

export async function askHelper<T extends AiRequest["task"]>(
  req: Extract<AiRequest, { task: T }>,
  signal?: AbortSignal,
): Promise<ResultFor<T>> {
  const m = MSG[req.lang === "es" ? "es" : "en"];
  if (import.meta.env.VITE_PREVIEW) throw new HelperError(m.preview);
  let res: Response;
  try {
    res = await fetch("/api/ai", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(req),
      signal,
    });
  } catch {
    throw new HelperError(m.network);
  }
  const data = (await res.json().catch(() => null)) as { result?: ResultFor<T>; error?: string } | null;
  if (!res.ok || !data?.result) {
    if (res.status === 404) throw new HelperError(m.missing);
    throw new HelperError(data?.error ?? m.generic);
  }
  return data.result;
}
