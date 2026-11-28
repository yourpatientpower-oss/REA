export type Term = {
  id: string;
  term: string;
  aka?: string;
  definition: string;
  example: string;
};

const t = (term: string, definition: string, example: string, aka?: string): Term => ({
  id: term.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
  term,
  aka,
  definition,
  example,
});

export const GLOSSARY: Term[] = [
  t("Allowed amount", "The most your plan says a service is worth. Your share is figured from this number, not from the price the provider billed.", "The hospital bills $1,200 for an MRI, but your plan's allowed amount is $650. Your coinsurance is based on the $650."),
  t("Appeal", "A formal request asking your insurance company to look again at a decision and change it.", "Your plan denies a physical therapy visit. You send an appeal letter with a note from your doctor explaining why you need it."),
  t("Balance billing", "When a provider bills you for the difference between what they charged and what your plan paid. In-network providers usually aren't allowed to do this.", "An out-of-network surgeon charges $5,000, your plan pays $3,000, and the surgeon bills you the other $2,000."),
  t("Beneficiary", "The person who gets benefits from a health plan. In Medicare, it means anyone enrolled in Medicare.", "Your mother is the Medicare beneficiary, even if you handle her paperwork."),
  t("Claim", "The bill your provider sends to your insurance company asking to be paid for your care.", "After your checkup, the clinic sends a claim to your plan for the visit and the blood work."),
  t("COBRA", "A federal law that lets you keep your job-based health plan for a while after you leave a job, if you pay the full cost yourself.", "You get laid off in March. COBRA lets you stay on the same plan for up to 18 months, but you now pay the whole premium."),
  t("Coinsurance", "Your share of the cost after you've met your deductible, shown as a percentage.", "With 20% coinsurance, a $500 allowed amount means you pay $100 and your plan pays $400."),
  t("Copay", "A set dollar amount you pay for a service, like $30 for a doctor's visit. You pay it no matter what the visit costs.", "Your card says \"Specialist $50.\" That's what you pay at the front desk for a specialist visit."),
  t("Coordination of benefits", "The rules for which plan pays first when you have more than one health plan.", "You're on your own job's plan and your spouse's plan. Your own plan pays first, then your spouse's plan may pay some of what's left."),
  t("Covered service", "Care your plan agrees to help pay for.", "Most plans cover a yearly checkup. Cosmetic surgery usually isn't a covered service."),
  t("CPT code", "A five-digit code that tells the insurance company exactly what service you got.", "CPT code 99213 is a common code for a standard office visit with an established patient."),
  t("Deductible", "The amount you pay for covered care each year before your plan starts sharing the cost.", "With a $1,500 deductible, you pay the first $1,500 of covered bills yourself. After that, coinsurance kicks in."),
  t("Denial", "When your plan refuses to pay for all or part of a claim or a request for care.", "Your EOB says \"Denied: service not covered.\" That's a denial, and you can usually appeal it."),
  t("EOB", "A statement from your insurance company that shows what a provider billed, what the plan paid, and what you may owe. It is not a bill.", "Two weeks after an ER visit you get an EOB showing $2,400 billed, $1,700 paid by the plan, and $300 \"patient responsibility.\"", "Explanation of Benefits"),
  t("Exclusion", "Something your plan says it will not cover at all. Exclusions are listed in your plan documents.", "Many plans list weight-loss surgery or adult dental care as an exclusion."),
  t("External review", "A review of your plan's decision by an independent group outside the insurance company. You can usually ask for one after an internal appeal is denied.", "Your plan says no twice. You ask for an external review, and an independent doctor decides the plan has to pay."),
  t("Formulary", "Your plan's list of covered prescription drugs, often split into price levels called tiers.", "Your new medicine isn't on the formulary, so you ask your doctor about a covered option or request an exception."),
  t("FSA", "A Flexible Spending Account. An account through your job where you set aside money before taxes to pay for health costs. Most of it must be used within the plan year.", "You put $1,000 in your FSA and use it to pay for glasses and copays.", "Flexible Spending Account"),
  t("HDHP", "A High Deductible Health Plan. A plan with a lower monthly premium and a higher deductible. It can be paired with an HSA.", "Your HDHP has a $3,200 deductible, so you pay more up front for most care, but less each month.", "High Deductible Health Plan"),
  t("HMO", "A Health Maintenance Organization. A plan that usually only covers care from its own network and often needs a referral to see a specialist.", "In your HMO, you see your primary doctor first, who refers you to a dermatologist in the network.", "Health Maintenance Organization"),
  t("HSA", "A Health Savings Account. A savings account for health costs that you can use with an HDHP. The money is yours to keep, even if you change jobs.", "You save $50 a month in your HSA and use it to pay your deductible after a hospital stay.", "Health Savings Account"),
  t("ICD-10 code", "A code that tells the insurance company why you got care, meaning your diagnosis.", "The code for a sprained ankle is different from the code for a broken ankle. The wrong code can cause a denial."),
  t("In-network", "Doctors, hospitals and other providers that have a contract with your plan. You usually pay less when you use them.", "Your plan's website shows the urgent care clinic down the street is in-network."),
  t("Internal appeal", "The first step of an appeal, where you ask your own insurance company to review its decision.", "You mail your internal appeal to the address on the denial letter within 180 days."),
  t("Medically necessary", "Care that's needed to diagnose or treat an illness, injury or condition, and that meets accepted standards of medicine.", "Your plan denies a sleep study as \"not medically necessary.\" A letter from your doctor explaining your symptoms can change that."),
  t("Medicaid", "A public health program for people with lower incomes, run by each state with federal help.", "Your sister qualifies for Medicaid after losing her job, so her doctor visits now cost little or nothing."),
  t("Medicare", "The federal health program for people 65 and older, and some younger people with disabilities or certain conditions.", "Your dad turns 65 and signs up for Medicare Parts A and B."),
  t("Medicare Advantage", "A private plan that replaces Original Medicare. It often has extra benefits but usually uses a network and prior authorization.", "Your neighbor picked a Medicare Advantage plan that includes dental, but she needs approval before some procedures.", "Medicare Part C"),
  t("Network", "The group of providers your plan has contracts with.", "Before you book a surgeon, you check that they're in your plan's network."),
  t("No Surprises Act", "A federal law that protects you from most surprise bills for emergency care and for out-of-network providers at in-network hospitals.", "An out-of-network anesthesiologist works on your surgery at an in-network hospital. You only owe your normal in-network share."),
  t("Out-of-network", "Providers that don't have a contract with your plan. Care from them usually costs you more, or isn't covered at all.", "You see a specialist who isn't in your network and your plan only pays half of what it would have."),
  t("Out-of-pocket maximum", "The most you'll pay for covered, in-network care in a year. After you reach it, your plan pays 100% of covered costs.", "Your out-of-pocket maximum is $6,000. After a big surgery you hit it in July, and covered care is free for the rest of the year.", "Out-of-pocket limit"),
  t("PPO", "A Preferred Provider Organization. A plan that lets you see providers in or out of network without a referral, though in-network costs less.", "With your PPO, you book a specialist directly without seeing your regular doctor first.", "Preferred Provider Organization"),
  t("EPO", "An Exclusive Provider Organization. A plan that only covers in-network care (except emergencies) but usually doesn't need referrals.", "Your EPO won't pay for an out-of-network dermatologist, but you don't need a referral to see one in the network.", "Exclusive Provider Organization"),
  t("Pre-existing condition", "A health problem you had before your new coverage started. Under the ACA, most plans can't refuse you or charge you more because of one.", "You've had asthma since childhood. Your new Marketplace plan still has to cover your inhalers."),
  t("Preventive care", "Checkups, screenings and shots that help catch problems early. Most plans must cover many of them at no cost when you use an in-network provider.", "Your yearly flu shot and a screening mammogram should cost you $0 in-network."),
  t("Premium", "The amount you pay for your health plan, usually every month, whether you use care or not.", "Your premium is $420 a month, taken out of your paycheck."),
  t("Prior authorization", "Approval you or your doctor must get from your plan before certain care, or the plan may refuse to pay.", "Your doctor's office asks your plan to approve your MRI before you go. That's prior authorization.", "Pre-approval, precertification"),
  t("Provider", "Any person or place that gives you health care, like a doctor, nurse, hospital, lab or pharmacy.", "Your physical therapist and the lab that ran your blood test are both providers."),
  t("Referral", "A written OK from your primary doctor to see a specialist. Some plans, like HMOs, require one.", "Your HMO won't pay for the cardiologist unless your family doctor sends a referral first."),
  t("Remark code", "A short code on your EOB that explains why a claim was paid the way it was, or why it was denied.", "Code CO-50 on your EOB means the plan decided the service wasn't medically necessary."),
  t("Step therapy", "A rule where your plan asks you to try a cheaper treatment first before it covers a more expensive one.", "Your plan wants you to try two generic medicines before it covers the brand-name one your doctor picked."),
  t("Summary of Benefits and Coverage", "A short, standard document every plan must give you that shows what it covers and what you'll pay.", "Comparing two jobs' plans, you put their SBCs side by side to compare deductibles and copays.", "SBC"),
  t("Superbill", "A detailed receipt from your provider that you can send to your insurance company yourself to get paid back.", "Your therapist doesn't take insurance, so she gives you a superbill to send in for out-of-network reimbursement."),
  t("Usual and customary", "The amount your plan thinks a service normally costs in your area. Plans often use it to decide how much to pay out-of-network providers.", "Your plan says $180 is usual and customary for the visit, so it pays based on $180, not the $300 you were charged.", "UCR"),
];

export const TERM_BY_ID = new Map(GLOSSARY.map((g) => [g.id, g]));

export function findTerm(nameOrId: string): Term | undefined {
  const key = nameOrId.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  return TERM_BY_ID.get(key) ?? GLOSSARY.find((g) => g.aka?.toLowerCase().includes(nameOrId.toLowerCase()));
}

import { GLOSSARY_ES } from "./glossary.es";
import type { Lang } from "../prefs";

/** The term in the visitor's language (falls back to English). */
export function localize(t: Term, lang: Lang): Term {
  if (lang === "en") return t;
  const es = GLOSSARY_ES[t.id];
  return es ? { ...t, ...es } : t;
}
