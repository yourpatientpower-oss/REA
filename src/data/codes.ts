export type DenialCode = {
  code: string;
  short: string;
  plain: string;
  whatToDo: string;
  appealable: "often" | "sometimes" | "check";
};

/* Common Claim Adjustment Reason Codes (CARC). The prefix tells you who is responsible:
   CO = contractual obligation (the provider usually can't bill you), PR = patient responsibility,
   OA = other adjustment. Wording is our plain-English reading, not the official text. */
export const DENIAL_CODES: DenialCode[] = [
  { code: "CO-197", short: "No prior approval", plain: "Your plan needed to approve this care ahead of time, and it didn't get a request.", whatToDo: "Ask your doctor's office whether they asked for approval. They can often ask for it after the fact, called a retro-authorization, or you can appeal.", appealable: "often" },
  { code: "CO-50", short: "Not medically necessary", plain: "Your plan decided the care wasn't needed for your health.", whatToDo: "Ask your doctor for a letter of medical necessity explaining why you needed it, and include it in your appeal.", appealable: "often" },
  { code: "CO-16", short: "Missing information", plain: "The claim was missing something, like a code, a date or a signature.", whatToDo: "Call your provider's billing office and ask them to fix and resend the claim. This usually isn't something you need to appeal.", appealable: "check" },
  { code: "CO-29", short: "Filed too late", plain: "The provider sent the claim after the plan's deadline.", whatToDo: "This is usually the provider's problem. In-network providers generally can't bill you for it. Ask them to write it off.", appealable: "check" },
  { code: "CO-97", short: "Bundled into another service", plain: "The plan says this charge is already included in the payment for another service you got the same day.", whatToDo: "Ask the provider whether it was coded right. If it was a separate service, they can appeal with the right code.", appealable: "sometimes" },
  { code: "CO-4", short: "Code doesn't match", plain: "The service code doesn't fit with another code on the claim, like the type of visit.", whatToDo: "Ask the billing office to check the coding and resend the claim.", appealable: "check" },
  { code: "CO-11", short: "Diagnosis doesn't match", plain: "The reason for the visit (the diagnosis code) doesn't fit the service that was billed.", whatToDo: "Ask your provider to check the diagnosis code. A coding fix often solves this.", appealable: "check" },
  { code: "CO-18", short: "Duplicate claim", plain: "The plan thinks it already got this same claim.", whatToDo: "Look for the same service twice on your EOBs. If it's a true duplicate, you don't owe it twice.", appealable: "check" },
  { code: "CO-22", short: "Another plan may pay first", plain: "The plan thinks another insurance should pay first.", whatToDo: "Call your plan to update your other-coverage information, sometimes called a coordination of benefits form.", appealable: "check" },
  { code: "CO-27", short: "Coverage had ended", plain: "The plan says your coverage wasn't active on the date of service.", whatToDo: "Check your coverage dates. If you were covered, send proof like a premium payment or ID card.", appealable: "sometimes" },
  { code: "CO-45", short: "Over the allowed amount", plain: "The provider charged more than the plan's allowed amount. The difference is written off.", whatToDo: "This is normal for in-network care. You shouldn't be billed the written-off part.", appealable: "check" },
  { code: "CO-96", short: "Not covered by your plan", plain: "The plan says this service isn't a covered benefit.", whatToDo: "Check your plan documents. If you think it should be covered, appeal and quote the plan language.", appealable: "sometimes" },
  { code: "CO-109", short: "Wrong payer", plain: "This plan says it isn't the one that should pay this claim.", whatToDo: "Make sure the provider has your current insurance card on file.", appealable: "check" },
  { code: "CO-151", short: "Too many visits", plain: "The plan says you've had more of this service than it allows in a period of time.", whatToDo: "If you needed more visits, ask your doctor for a letter explaining why and appeal.", appealable: "often" },
  { code: "CO-242", short: "Out of network", plain: "The provider isn't in your plan's network.", whatToDo: "If it was an emergency, or care at an in-network hospital, the No Surprises Act may protect you. Appeal and mention it.", appealable: "sometimes" },
  { code: "PR-1", short: "Your deductible", plain: "You owe this amount because you haven't met your deductible yet.", whatToDo: "This usually isn't an error. Check the amount matches your plan's deductible and what you've already paid this year.", appealable: "check" },
  { code: "PR-2", short: "Your coinsurance", plain: "This is your percentage share of the cost.", whatToDo: "Check the percentage matches your plan. Usually not an error.", appealable: "check" },
  { code: "PR-3", short: "Your copay", plain: "This is your set copay for the visit.", whatToDo: "Check it matches the copay on your card.", appealable: "check" },
  { code: "PR-204", short: "Not covered, you may owe", plain: "The plan says the service isn't covered under your benefits, so the cost may fall to you.", whatToDo: "Don't pay right away. Check your plan documents and appeal if you think it should be covered.", appealable: "sometimes" },
];

export function lookupCode(input: string): DenialCode | undefined {
  const q = input.trim().toUpperCase().replace(/\s+/g, "");
  if (!q) return undefined;
  const withDash = q.replace(/^(CO|PR|OA|PI)-?(\d+)$/, "$1-$2");
  return DENIAL_CODES.find((c) => c.code === withDash) ?? DENIAL_CODES.find((c) => c.code.split("-")[1] === q);
}
