# Plainly (working name)

A free, plain-English helper for health insurance. People can:

- **Understand their benefits**: plain explainers, a "What will I pay?" calculator, and an AI summary of their plan documents.
- **Make sense of a claim**: paste an EOB or denial letter and get it back marked up with highlights and margin notes, plus numbered cards covering what happened, what they owe, anything that looks off, and next steps. Includes a denial-code lookup.
- **Write an appeal letter**: a five-step form that produces a polite, firm letter to edit, copy, download (Word or .txt) or print.
- **Look things up**: a searchable A–Z glossary of 45 terms. Terms used across the site show their definition when hovered or tapped.
- **See the numbers**: sourced statistics on denials and appeals.

The site name is still a placeholder. Change it in `src/site.ts` (and the `<title>` in `index.html`).

## Run it locally

```bash
npm install
npm run dev
```

All pages work locally. The three AI tools need the serverless function, which runs on Vercel (or locally with `npx vercel dev`).

## Deploy to Vercel

1. Import this repository at vercel.com/new. Vercel detects the Vite settings automatically.
2. Under **Settings → Environment Variables**, add `ANTHROPIC_API_KEY` with a key from console.anthropic.com.
3. Deploy.

`vercel.json` sends every page route to the app and leaves `/api/*` for the function.

## How it's built

- `src/`: React + TypeScript + Tailwind CSS. The pages are in `src/pages`, and the design tokens are at the top of `src/index.css`.
- `api/ai.ts`: one Vercel function for all three AI tools. It calls Claude (`claude-opus-5-5`) and checks the answers against the shapes in `shared/schemas.ts`. Nothing people paste is stored or logged.
- `src/data/`: glossary terms, denial codes, statistics sources and the labelled example claim.

## Keep the numbers current

Every figure on The Numbers page links to its source (KFF, Peterson-KFF Health System Tracker, Commonwealth Fund). Check those sources about once a year and update `src/pages/Numbers.tsx` when newer data comes out.

## Design

The look and its rules are in `PRODUCT.md`, `DESIGN.md` and `.impeccable/`. The design skills used to build it (Impeccable and taste-skill) are saved in `.claude/skills/`.
