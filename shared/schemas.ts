import { z } from "zod";

/* Shapes the AI tools return. Shared by the serverless function (which asks Claude
   for exactly this JSON) and the browser (which renders it). */

export const HighlightSchema = z.object({
  quote: z.string().describe("A short passage copied EXACTLY, character for character, from the user's pasted text. Empty string if the user filled in the form instead of pasting."),
  kind: z.enum(["reason", "owe", "deadline", "issue"]).describe("reason = why it was denied or adjusted; owe = an amount the person may owe; deadline = a date or time limit; issue = something that looks wrong"),
  note: z.string().describe("A short margin note in plain, friendly words, under 20 words."),
});

export const ClaimExplanationSchema = z.object({
  headline: z.string().describe("One plain sentence, under 15 words, that says what happened. Example: 'Your MRI was denied because no one asked for approval first.'"),
  status: z.enum(["paid", "partly_paid", "denied", "unclear"]),
  what_happened: z.string().describe("2 to 4 short sentences."),
  what_you_owe: z.object({
    amount: z.string().describe("The amount the paperwork says the person owes, like '$1,840.00', or 'Not shown'."),
    explanation: z.string().describe("Why they owe it, and whether they should pay now or wait. 2 to 3 sentences."),
  }),
  looks_off: z.array(z.object({ issue: z.string(), why: z.string() })).describe("Possible problems worth checking. Empty array if nothing looks off."),
  next_steps: z.array(z.string()).describe("2 to 5 concrete actions in order, each one sentence that starts with a verb."),
  highlights: z.array(HighlightSchema).describe("2 to 6 passages from the pasted text to mark up. Empty array if the user used the form."),
  appeal_worth_it: z.boolean().describe("True when an appeal is a reasonable next step."),
  double_check: z.string().describe("One sentence on what to confirm with the insurer or provider."),
  appeal_prefill: z.object({
    plan_name: z.string(),
    member_id: z.string(),
    claim_number: z.string(),
    provider: z.string(),
    service: z.string(),
    service_date: z.string(),
    denial_date: z.string(),
    amount: z.string(),
    denial_reason: z.string(),
  }).describe("Details found in the paperwork for an appeal letter. Use an empty string for anything not shown. Never guess."),
});
export type ClaimExplanation = z.infer<typeof ClaimExplanationSchema>;

export const BenefitsSummarySchema = z.object({
  plan_type: z.string().describe("For example 'PPO', 'HMO', 'High deductible plan with HSA', or 'Not stated'."),
  overview: z.string().describe("2 to 3 plain sentences about how this plan works."),
  key_numbers: z.array(z.object({
    label: z.string().describe("For example 'Deductible'."),
    value: z.string().describe("Exactly as written in the document, like '$1,500 individual / $3,000 family'."),
    meaning: z.string().describe("One plain sentence on what it means for the person."),
  })),
  good_to_know: z.array(z.string()).describe("Things the plan covers well, 2 to 5 items."),
  watch_out: z.array(z.string()).describe("Costs, limits, approvals or exclusions to watch for, 2 to 5 items."),
  questions_to_ask: z.array(z.string()).describe("Questions to ask the plan, 2 to 4 items."),
});
export type BenefitsSummary = z.infer<typeof BenefitsSummarySchema>;

export const AppealInputSchema = z.object({
  full_name: z.string().max(200),
  address: z.string().max(400),
  phone: z.string().max(60),
  email: z.string().max(200),
  coverage_type: z.enum(["employer", "marketplace", "medicare_advantage", "medicare", "medicaid", "not_sure"]),
  plan_name: z.string().max(200),
  member_id: z.string().max(100),
  group_number: z.string().max(100),
  claim_number: z.string().max(100),
  insurer_address: z.string().max(400),
  patient_name: z.string().max(200),
  provider: z.string().max(200),
  service: z.string().max(400),
  service_date: z.string().max(60),
  denial_date: z.string().max(60),
  amount: z.string().max(60),
  denial_reason: z.string().max(1500),
  why_covered: z.string().max(4000),
  urgent: z.boolean(),
  documents: z.array(z.string().max(200)).max(12),
});
export type AppealInput = z.infer<typeof AppealInputSchema>;

const Lang = z.enum(["en", "es"]).default("en");
export const RequestSchema = z.discriminatedUnion("task", [
  z.object({ task: z.literal("claim"), text: z.string().max(20000), lang: Lang }),
  z.object({ task: z.literal("benefits"), text: z.string().min(20).max(30000), lang: Lang }),
  z.object({ task: z.literal("appeal"), input: AppealInputSchema, lang: Lang }),
]);
export type AiRequest = z.input<typeof RequestSchema>;
