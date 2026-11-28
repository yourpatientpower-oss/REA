import type { ClaimExplanation } from "../../shared/schemas";

/* A made-up example so each tool opens showing what it does. Clearly labelled on screen. */
export const EXAMPLE_EOB = `EXPLANATION OF BENEFITS - THIS IS NOT A BILL
Member: Dana Ruiz   Member ID: XJH448120   Group: 77310
Plan: Evergreen Choice PPO
Claim #: 2026-0418-88213   Processed: 04/18/2026
Provider: Lakeside Imaging Center
Date of service: 04/02/2026
Service: MRI lumbar spine without contrast (CPT 72148)
Amount billed: $1,840.00
Allowed amount: $0.00
Plan paid: $0.00
Patient responsibility: $1,840.00
Remark: CO-197 Precertification/authorization/notification absent.
You have the right to appeal this decision within 180 days of the date of this notice.`;

export const EXAMPLE_RESULT: ClaimExplanation = {
  headline: "Your MRI was denied because no one asked your plan to approve it first.",
  status: "denied",
  what_happened:
    "Your plan wanted to OK this MRI before you had it. That step is called prior authorization. The imaging center sent the claim, but the plan had no approval on file, so it paid nothing.",
  what_you_owe: {
    amount: "$1,840.00",
    explanation:
      "The statement lists the full $1,840 as yours, but hold off on paying. Denials for missing approval are some of the easiest to fix, and the imaging center may be able to ask for approval after the fact.",
  },
  looks_off: [
    { issue: "The approval may have been the provider's job", why: "Doctors' offices usually ask for prior authorization. If they skipped it, an in-network provider often can't bill you for it." },
    { issue: "Allowed amount shows $0.00", why: "That's normal for a full denial, but it means the plan never judged the price. Ask what it would allow if approved." },
  ],
  next_steps: [
    "Call Lakeside Imaging Center and ask whether they requested prior authorization for this MRI.",
    "Ask your doctor's office to request a retroactive authorization from Evergreen Choice.",
    "Ask the imaging center to hold the bill while this is sorted out.",
    "If the plan still says no, send an appeal within 180 days of 04/18/2026.",
  ],
  highlights: [
    { quote: "CO-197 Precertification/authorization/notification absent", kind: "reason", note: "No one asked your plan to OK this first. Very fixable." },
    { quote: "Patient responsibility: $1,840.00", kind: "owe", note: "Don't pay this yet. Ask them to hold the bill." },
    { quote: "Allowed amount: $0.00", kind: "issue", note: "The plan never priced it. That's because of the denial." },
    { quote: "within 180 days", kind: "deadline", note: "Your appeal deadline: about mid-October 2026." },
  ],
  appeal_worth_it: true,
  double_check: "Call the number on your insurance card to confirm the appeal deadline and the address to send it to.",
  appeal_prefill: {
    plan_name: "Evergreen Choice PPO",
    member_id: "XJH448120",
    claim_number: "2026-0418-88213",
    provider: "Lakeside Imaging Center",
    service: "MRI lumbar spine without contrast (CPT 72148)",
    service_date: "04/02/2026",
    denial_date: "04/18/2026",
    amount: "$1,840.00",
    denial_reason: "CO-197 Precertification/authorization/notification absent",
  },
};

/* The same example explained in Spanish. Quotes stay in English because they must match the
   (English) statement text the highlights point at. */
export const EXAMPLE_RESULT_ES: ClaimExplanation = {
  ...EXAMPLE_RESULT,
  headline: "Le negaron la resonancia magnética porque nadie le pidió a su plan que la aprobara antes.",
  what_happened:
    "Su plan quería aprobar esta resonancia antes de que se la hicieran. Ese paso se llama autorización previa. El centro de imágenes envió el reclamo, pero el plan no tenía ninguna aprobación registrada, así que no pagó nada.",
  what_you_owe: {
    amount: "$1,840.00",
    explanation:
      "El estado de cuenta dice que los $1,840 completos son suyos, pero espere antes de pagar. Las negaciones por falta de aprobación son de las más fáciles de arreglar, y el centro de imágenes quizá pueda pedir la aprobación después.",
  },
  looks_off: [
    { issue: "Pedir la aprobación quizá le tocaba al proveedor", why: "Normalmente es el consultorio del médico el que pide la autorización previa. Si no lo hizo, un proveedor dentro de la red a menudo no puede cobrárselo a usted." },
    { issue: "La cantidad permitida dice $0.00", why: "Es normal en una negación completa, pero significa que el plan nunca evaluó el precio. Pregunte cuánto permitiría si se aprueba." },
  ],
  next_steps: [
    "Llame a Lakeside Imaging Center y pregunte si pidieron la autorización previa para esta resonancia.",
    "Pídale al consultorio de su médico que solicite una autorización retroactiva a Evergreen Choice.",
    "Pídale al centro de imágenes que detenga el cobro mientras se resuelve.",
    "Si el plan sigue diciendo que no, envíe una apelación dentro de los 180 días desde el 04/18/2026.",
  ],
  highlights: [
    { quote: "CO-197 Precertification/authorization/notification absent", kind: "reason", note: "Nadie le pidió a su plan que lo aprobara antes. Tiene arreglo." },
    { quote: "Patient responsibility: $1,840.00", kind: "owe", note: "No pague todavía. Pida que detengan el cobro." },
    { quote: "Allowed amount: $0.00", kind: "issue", note: "El plan nunca puso precio. Es por la negación." },
    { quote: "within 180 days", kind: "deadline", note: "Su fecha límite: más o menos a mediados de octubre de 2026." },
  ],
  double_check: "Llame al número de su tarjeta del seguro para confirmar la fecha límite de la apelación y la dirección a donde enviarla.",
};
