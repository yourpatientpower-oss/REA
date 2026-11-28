import Anthropic from "@anthropic-ai/sdk";
import { zodOutputFormat } from "@anthropic-ai/sdk/helpers/zod";
import type { VercelRequest, VercelResponse } from "@vercel/node";
import {
  AppealInputSchema,
  BenefitsSummarySchema,
  ClaimExplanationSchema,
  RequestSchema,
  type AppealInput,
} from "../shared/schemas.js";

/* One serverless function for the three AI tools. Nothing the visitor sends is
   stored or logged here: the text goes to Claude, the answer goes back, and that's it. */

const MODEL = "claude-opus-5-5";
const client = new Anthropic();

const VOICE = `You help everyday people in the United States understand health insurance paperwork.
Write in plain English at about an 8th-grade reading level: short sentences, everyday words, "you" language.
Be warm, calm and trustworthy, like a knowledgeable friend who works in medical billing. Never alarmist, never salesy.
Explain any insurance term the first time you use it.
Never invent facts, amounts, dates, codes, laws or plan rules. If something isn't in what the person gave you, say it isn't shown.
You give general information, not legal or medical advice. When the answer depends on the specific plan, tell them to confirm with their insurer.
Appeal rules differ by coverage: employer and Marketplace plans usually allow 180 days for an internal appeal and then an external review;
Medicare and Medicare Advantage use their own multi-level appeals with different deadlines (often 65 days for Medicare Advantage); Medicaid rules vary by state.
If someone pasted personal ID numbers like a Social Security number, never repeat them.`;

const CLAIM_SYSTEM = `${VOICE}

Task: explain an Explanation of Benefits (EOB), denial letter or medical bill.
Look closely for common problems: duplicate charges, out-of-network or surprise bills that the No Surprises Act may cover,
preventive care that should have cost $0 in-network, coding mismatches, a deductible or coinsurance that looks wrong, and missing prior authorization.
For highlights, copy the quote exactly from the pasted text so it can be found again; keep each quote short (a few words to one line).
If the text isn't insurance paperwork, say so kindly in the headline and leave the lists empty.`;

const BENEFITS_SYSTEM = `${VOICE}

Task: turn text from a Summary of Benefits and Coverage (SBC) or plan document into a plain-English summary.
Copy dollar amounts and percentages exactly as written. If the text doesn't say something, leave it out rather than guessing.`;

const APPEAL_SYSTEM = `${VOICE}

Task: write a health insurance appeal letter the person can send as is.
Tone: polite, firm and professional. Plain words, no legal jargon, no threats.
Format: a proper business letter in plain text (no Markdown, no asterisks):
the sender's name and contact details, today's date, the insurer's appeals address (or the line "[Insurer appeals address from your denial letter]" if not given),
a "Re:" line with the member ID, claim number and date of service, a greeting, then short paragraphs:
1) who is writing and that this is a request for an internal appeal of the denial (say "expedited" appeal if urgent),
2) what was denied, when, and the reason given,
3) why the care should be covered, using only the facts provided,
4) the enclosed documents as a list,
5) the specific request (pay the claim / approve the care) and a request for a written response, plus a sentence reserving the right to an external review if the denial is upheld
(for Medicare or Medicare Advantage, say the next level of appeal instead of external review),
then "Sincerely," and the person's name.
Where a needed detail is missing, put a short bracketed placeholder like [Claim number] instead of inventing it.
Only output the letter.`;

function appealPrompt(a: AppealInput): string {
  const coverage: Record<AppealInput["coverage_type"], string> = {
    employer: "a job-based (employer) plan",
    marketplace: "a Marketplace (ACA) plan",
    medicare_advantage: "a Medicare Advantage plan",
    medicare: "Original Medicare",
    medicaid: "Medicaid",
    not_sure: "not sure",
  };
  return [
    `Today's date: ${new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}`,
    `Coverage type: ${coverage[a.coverage_type]}`,
    `Sender: ${a.full_name || "[Your name]"}, ${a.address || "[Your address]"}, ${a.phone || "[Phone]"}, ${a.email || ""}`,
    `Patient (if different from sender): ${a.patient_name || "same as sender"}`,
    `Plan name: ${a.plan_name}`,
    `Member ID: ${a.member_id}`,
    `Group number: ${a.group_number}`,
    `Claim number: ${a.claim_number}`,
    `Insurer appeals address: ${a.insurer_address}`,
    `Provider: ${a.provider}`,
    `Service or item denied: ${a.service}`,
    `Date of service: ${a.service_date}`,
    `Date of denial: ${a.denial_date}`,
    `Amount: ${a.amount}`,
    `Denial reason given: ${a.denial_reason}`,
    `Why the person believes it should be covered: ${a.why_covered}`,
    `Urgent (health at risk if waiting): ${a.urgent ? "yes" : "no"}`,
    `Documents being enclosed: ${a.documents.length ? a.documents.join("; ") : "none listed"}`,
  ].join("\n");
}

function text(msg: Anthropic.Message): string {
  return msg.content.flatMap((b) => (b.type === "text" ? [b.text] : [])).join("").trim();
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Use POST." });
  }
  if (!process.env.ANTHROPIC_API_KEY) {
    return res.status(503).json({ error: "The AI helper isn't set up yet. The site owner needs to add an API key." });
  }

  const parsed = RequestSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "That request was missing something or was too long. Please check what you entered and try again." });
  }
  const body = parsed.data;

  try {
    if (body.task === "claim") {
      const msg = await client.messages.parse({
        model: MODEL,
        max_tokens: 16000,
        output_config: { effort: "medium", format: zodOutputFormat(ClaimExplanationSchema) },
        system: CLAIM_SYSTEM,
        messages: [{ role: "user", content: `Here is my insurance paperwork:\n\n<paperwork>\n${body.text}\n</paperwork>` }],
      });
      if (msg.stop_reason === "refusal" || !msg.parsed_output) {
        return res.status(422).json({ error: "We couldn't read that paperwork. Try pasting just the part about the claim, or use the form instead." });
      }
      return res.status(200).json({ result: msg.parsed_output });
    }

    if (body.task === "benefits") {
      const msg = await client.messages.parse({
        model: MODEL,
        max_tokens: 16000,
        output_config: { effort: "medium", format: zodOutputFormat(BenefitsSummarySchema) },
        system: BENEFITS_SYSTEM,
        messages: [{ role: "user", content: `Here is text from my plan documents:\n\n<plan>\n${body.text}\n</plan>` }],
      });
      if (msg.stop_reason === "refusal" || !msg.parsed_output) {
        return res.status(422).json({ error: "We couldn't summarize that text. Try pasting the cost table from your Summary of Benefits." });
      }
      return res.status(200).json({ result: msg.parsed_output });
    }

    const input = AppealInputSchema.parse(body.input);
    const msg = await client.messages.create({
      model: MODEL,
      max_tokens: 16000,
      output_config: { effort: "medium" },
      system: APPEAL_SYSTEM,
      messages: [{ role: "user", content: appealPrompt(input) }],
    });
    const letter = text(msg);
    if (msg.stop_reason === "refusal" || !letter) {
      return res.status(422).json({ error: "We couldn't write that letter. Please check the details and try again." });
    }
    return res.status(200).json({ result: { letter } });
  } catch (err) {
    if (err instanceof Anthropic.RateLimitError) {
      return res.status(429).json({ error: "Lots of people are using the helper right now. Please wait a minute and try again." });
    }
    if (err instanceof Anthropic.APIError) {
      console.error("Claude API error", err.status);
      return res.status(502).json({ error: "The helper had trouble answering. Please try again in a moment." });
    }
    console.error("Unexpected error");
    return res.status(500).json({ error: "Something went wrong on our end. Please try again." });
  }
}
