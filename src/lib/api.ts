import type { AiRequest, BenefitsSummary, ClaimExplanation } from "../../shared/schemas";

type ResultFor<T extends AiRequest["task"]> = T extends "claim"
  ? ClaimExplanation
  : T extends "benefits"
    ? BenefitsSummary
    : { letter: string };

export class HelperError extends Error {}

export async function askHelper<T extends AiRequest["task"]>(
  req: Extract<AiRequest, { task: T }>,
  signal?: AbortSignal,
): Promise<ResultFor<T>> {
  if (import.meta.env.VITE_PREVIEW) {
    throw new HelperError("This is a preview, so the AI helper is switched off. It works once the site is deployed with an API key.");
  }
  let res: Response;
  try {
    res = await fetch("/api/ai", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(req),
      signal,
    });
  } catch {
    throw new HelperError("We couldn't reach the helper. Check your internet connection and try again.");
  }
  const data = (await res.json().catch(() => null)) as { result?: ResultFor<T>; error?: string } | null;
  if (!res.ok || !data?.result) {
    if (res.status === 404) throw new HelperError("The AI helper isn't running on this copy of the site yet.");
    throw new HelperError(data?.error ?? "The helper had trouble answering. Please try again.");
  }
  return data.result;
}
