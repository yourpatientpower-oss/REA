import { Link } from "react-router-dom";
import { IndexCard, PageHead } from "../components/ui";
import { SITE_NAME } from "../site";

const HELP = [
  { name: "Your insurance company", body: "Call the member services number on the back of your card. Ask for a case number and write down who you talked to." },
  { name: "Your state's insurance department", body: "They handle complaints about job-based and Marketplace plans. Search \"[your state] department of insurance consumer help\"." },
  { name: "Medicare: 1-800-MEDICARE (1-800-633-4227)", body: "Help with Medicare and Medicare Advantage claims and appeals. Free counseling is also available through your state's SHIP program." },
  { name: "Your state Medicaid office", body: "For Medicaid denials, ask about an appeal or a state fair hearing." },
  { name: "A patient advocate", body: "Many hospitals have free patient advocates. Independent advocates also exist, some for a fee." },
];

export function About() {
  return (
    <>
      <PageHead title="About & privacy" lead={`${SITE_NAME} is a free helper for the paperwork side of health care. Here's how it works and how we treat your information.`} />
      <div className="mx-auto -mt-8 grid max-w-6xl gap-6 px-4 sm:px-6 lg:grid-cols-2">
        <IndexCard title="What this site is" as="div">
          <div className="space-y-3">
            <p>
              We explain health insurance in plain English, help you read a claim or denial, and write appeal letters. It's free, and
              there's nothing to sign up for or buy.
            </p>
            <p>
              The claim explainer, plan summary and letter writer use AI (Claude, made by Anthropic) to read what you paste. AI can make
              mistakes, so always check the answer against your paperwork.
            </p>
          </div>
        </IndexCard>
        <IndexCard title="Your privacy" as="div">
          <ul className="list-disc space-y-2 pl-5">
            <li>We don't store what you paste or type. It's sent to the AI once to write your answer, then it's gone.</li>
            <li>We don't use accounts, and we don't ask for your email.</li>
            <li>Please remove your Social Security number and anything you don't need before you paste.</li>
            <li>Your letter stays on your screen until you copy, download or print it.</li>
          </ul>
        </IndexCard>
        <IndexCard title="Not legal or medical advice" as="div">
          <p>
            This site gives general information, not legal or medical advice. Plans have their own rules and deadlines. For help with
            your specific situation, contact your insurer, your state's insurance department, or a patient advocate.
          </p>
        </IndexCard>
        <IndexCard title="Where else to get help" as="div">
          <ul className="grid gap-3">
            {HELP.map((h) => (
              <li key={h.name}>
                <p className="font-bold">{h.name}</p>
                <p className="text-[0.95rem] text-ink-soft">{h.body}</p>
              </li>
            ))}
          </ul>
        </IndexCard>
      </div>
      <p className="mx-auto mt-10 max-w-6xl px-4 sm:px-6">
        <Link to="/" className="font-bold text-enamel underline">Back to home</Link>
      </p>
    </>
  );
}

export function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <p className="font-typed text-6xl font-bold text-rule">404</p>
      <h1 className="mt-4 text-3xl">We couldn't find that page.</h1>
      <p className="mt-3 text-ink-soft">The link may be old, or there may be a typo in the address.</p>
      <Link to="/" className="btn btn-green mt-6">Go to the home page</Link>
    </div>
  );
}
