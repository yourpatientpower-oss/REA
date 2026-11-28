export type CostInput = {
  bill: number;
  deductible: number;
  deductibleMet: number;
  coinsurance: number; // percent you pay
  oopMax: number;
  oopSpent: number;
};

export type CostStep = { label: string; you: number; plan: number; note: string };
export type CostResult = { steps: CostStep[]; you: number; plan: number; hitMax: boolean };

const clamp = (n: number) => (Number.isFinite(n) && n > 0 ? n : 0);

export function estimateCost(raw: CostInput, lang: "en" | "es" = "en"): CostResult {
  const es = lang === "es";
  const bill = clamp(raw.bill);
  const deductibleLeft = Math.max(0, clamp(raw.deductible) - clamp(raw.deductibleMet));
  const rate = Math.min(100, clamp(raw.coinsurance)) / 100;
  const oopLeft = raw.oopMax > 0 ? Math.max(0, clamp(raw.oopMax) - clamp(raw.oopSpent)) : Infinity;

  const steps: CostStep[] = [];
  let remaining = bill;
  let you = 0;

  const towardDeductible = Math.min(remaining, deductibleLeft);
  if (towardDeductible > 0) {
    steps.push({
      label: es ? "Primero, el deducible" : "Deductible first",
      you: towardDeductible,
      plan: 0,
      note: es
        ? `Le quedaban ${money(deductibleLeft)} de deducible, así que usted paga los primeros ${money(towardDeductible)}.`
        : `You still had ${money(deductibleLeft)} left on your deductible, so you pay the first ${money(towardDeductible)} yourself.`,
    });
    you += towardDeductible;
    remaining -= towardDeductible;
  } else {
    steps.push({ label: es ? "Primero, el deducible" : "Deductible first", you: 0, plan: 0, note: es ? "Ya cubrió su deducible este año, así que pasa directo a compartir el costo." : "Your deductible is already met for the year, so you skip straight to sharing the cost." });
  }

  if (remaining > 0) {
    const yourShare = remaining * rate;
    steps.push({
      label: es ? "Después, comparten el costo" : "Then you share the cost",
      you: yourShare,
      plan: remaining - yourShare,
      note: es
        ? `De los ${money(remaining)} que quedan, usted paga el ${Math.round(rate * 100)}% (su coseguro) y su plan paga el resto.`
        : `For the remaining ${money(remaining)}, you pay ${Math.round(rate * 100)}% (your coinsurance) and your plan pays the rest.`,
    });
    you += yourShare;
  }

  let hitMax = false;
  if (you > oopLeft) {
    hitMax = true;
    steps.push({
      label: es ? "Entra su límite anual" : "Your yearly limit kicks in",
      you: oopLeft - you,
      plan: you - oopLeft,
      note: es
        ? `No puede pagar más de ${money(oopLeft)} adicionales este año (su máximo de gastos de bolsillo), así que su plan cubre los ${money(you - oopLeft)} extra.`
        : `You can't pay more than ${money(oopLeft)} more this year (your out-of-pocket maximum), so your plan covers the extra ${money(you - oopLeft)}.`,
    });
    you = oopLeft;
  }

  return { steps, you, plan: bill - you, hitMax };
}

export function money(n: number): string {
  return n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: n % 1 ? 2 : 0 });
}
