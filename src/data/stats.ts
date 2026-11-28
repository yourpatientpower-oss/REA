export type Source = { label: string; url: string };

export const SOURCES = {
  kffAca: {
    label: "KFF, \"Claims Denials and Appeals in ACA Marketplace Plans in 2023\" (Jan. 2025)",
    url: "https://www.kff.org/private-insurance/claims-denials-and-appeals-in-aca-marketplace-plans-in-2023/",
  },
  kffMa: {
    label: "KFF, \"Nearly 50 Million Prior Authorization Requests Were Sent to Medicare Advantage Insurers in 2023\"",
    url: "https://www.kff.org/medicare/nearly-50-million-prior-authorization-requests-were-sent-to-medicare-advantage-insurers-in-2023/",
  },
  kffSurvey: {
    label: "KFF, \"Consumer Survey Highlights Problems with Denied Health Insurance Claims\" (2023)",
    url: "https://www.kff.org/affordable-care-act/issue-brief/consumer-survey-highlights-problems-with-denied-health-insurance-claims/",
  },
  kffDebt: {
    label: "Peterson-KFF Health System Tracker, \"The Burden of Medical Debt in the United States\" (Feb. 2024)",
    url: "https://www.healthsystemtracker.org/brief/the-burden-of-medical-debt-in-the-united-states/",
  },
  commonwealth: {
    label: "Commonwealth Fund, \"Unforeseen Health Care Bills and Coverage Denials by Insurers\" (Aug. 2024)",
    url: "https://www.commonwealthfund.org/publications/issue-briefs/2024/aug/unforeseen-health-care-bills-coverage-denials-by-insurers",
  },
} satisfies Record<string, Source>;
