# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Vite + React + TypeScript + Tailwind CSS, hosted on Vercel. The three AI tools run through Vercel serverless functions (`/api/*`) that call the Claude API, so the API key never reaches the browser. The user picked this option (the recommended one).

## Users

People in the US who have health insurance through an employer, the Marketplace (ACA), Medicare, Medicare Advantage or Medicaid, and the family members or caregivers who handle the paperwork for them. They usually arrive holding something stressful: a bill bigger than they expected, an Explanation of Benefits (EOB) they can't read, or a denial letter. Many are tired, anxious, older, or reading on a phone. Their job is to find out what happened, whether it's right, and what to do next.

## Product Purpose

The site turns insurance paperwork into plain English and into action. It explains how coverage works, reads a claim or denial and says what it means, and writes a ready-to-send appeal letter. Success means a visitor leaves knowing what they owe and why, and, when a denial looks wrong, sends an appeal they would otherwise have skipped.

## Positioning

A free, private helper that does the work for you: you paste the confusing paperwork in and get back a plain explanation and a finished letter. It takes no sign-up, stores nothing, and has nothing to sell, such as insurance or a paid advocate. It is honest that appeals succeed more often than people think.

## Operating Context

- Inputs people bring: EOB statements, denial letters, Summary of Benefits and Coverage (SBC) documents, itemized bills, denial and remark codes (CARC/RARC).
- Outputs they take away: a plain-English explanation, a list of next steps, and an appeal letter to print, mail, fax or upload to an insurer portal.
- Rules that apply: internal appeal (usually 180 days after a denial for employer and Marketplace plans), external review, and the separate Medicare and Medicaid appeal processes.

## Capabilities and Constraints

- Pages: Home; Understand My Benefits (explainers, a "What will I pay?" calculator, an AI summary of benefits); Interpret My Claim (paste text or fill a form, get an AI explanation, look up denial codes, hand the details to the appeal tool); Appeal Letter Generator (a step-by-step form, an AI-written letter that can be edited, copied, downloaded or printed, an attachments checklist, deadline tips); Glossary (40+ terms with search and A–Z links, plus definitions that appear on hover or tap elsewhere); The Numbers (sourced statistics); About / Privacy / Disclaimer.
- No accounts and no database. Pasted text is sent to the AI only to produce a response and is never stored.
- The site gives general information, not legal or medical advice. Every tool page carries that disclaimer.
- Undecided: the site name. Code uses a placeholder held in one constant so it can be swapped in one place.

## Brand Commitments

- Voice: plain English at about an 8th-grade reading level, warm, trustworthy and professional, like a knowledgeable friend who works in healthcare billing. Short sentences, "you" language, every term explained, never alarmist or salesy. (Set by the user.)

## Evidence on Hand

- Public statistics from KFF and other sources about claim denials, appeal rates, appeal success and medical debt. Each one must be checked against its source and linked on the page.
- There are no testimonials, user counts, partner logos or outcome claims. None may be invented.

## Product Principles

1. Plain words first: if a term needs explaining, explain it where it appears.
2. Every screen ends in a next step the visitor can take.
3. Respect privacy out loud: say what happens to pasted text and remind people to remove ID numbers.
4. Be honest about limits: point people to their insurer, their state insurance department or a patient advocate when the site can't settle the question.
5. Make it worth asking: frame denials as the start of a process, not the end.

## Accessibility & Inclusion

WCAG 2.2 AA. Large base text (18px), high contrast, full keyboard use, visible focus, and screen-reader labels. Many visitors are older, stressed or on a phone, so tap targets are generous and forms are forgiving.
