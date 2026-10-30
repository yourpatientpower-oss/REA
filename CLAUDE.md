# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

REA ("Reverse Engineer Anything", npm package `rea-agents`) is a local-only reverse-engineering tool exposing the same workflows through two adapters: a one-shot **CLI** (`rea`) and an **MCP stdio server** (`rea mcp`). Both route through `scripts/rea.mjs`. It orchestrates external engines (Hopper, Ghidra, IDA, JADX, Frida, browsers via CDP/Playwright, Binwalk/Unblob, etc.) and returns results with Evidence provenance. TypeScript, ESM, Node `^22.19 || ^24.11 || >=26` (pinned in `.nvmrc`), built with Turborepo, tested with Vitest, linted/formatted with oxlint/oxfmt.

`AGENTS.md` and `CONTRIBUTING.md` are authoritative for repository invariants; read them before non-trivial changes. Key rules from them:

- Keep observations, derivations, inferences and unknowns distinct; preserve Evidence provenance and session semantics through both CLI and MCP.
- Fail-closed scope: don't integrate capabilities involving target execution, injection, mutation or protection recovery without a maintainer scope decision.
- Ghidra uses ephemeral databases and never modifies executable bytes; IDA analysis is read-only (never save/close an attached GUI database). Ghidra/IDA are bring-your-own; installers must not install unrelated software; config changes are additive, idempotent and backed up.
- Model expected failures with the tagged error algebra and `Result`; parse unknown boundary values once at the owning boundary. Fix the producing representation rather than adding downstream repairs, and delete superseded code in the same change.
- Optimize in this order: agent tokens/context, analysis time, CPU/memory.
- Conventional Commit subjects and PR titles (`!` or `BREAKING CHANGE:` for breaking changes). Don't attest to human review in PR readiness declarations.
- Never commit binaries, credentials, `dist/`, `node_modules/`, or the generated outputs `docs/public/product-catalog.json`, `docs/verification/managed-conformance-*.json`, `skills/`. Edit authored skill text in `.agents/skills/reverse-engineer-anything/` instead.

## Commands

```bash
nvm use && npm ci                      # install pinned deps (also sets up Husky hooks)
npm run build:cached                   # compile runtime + bundle packaged skill (build forces rerun)
npm run check:fast                     # cached typecheck + lint (what pre-push runs)
npm run check                          # typecheck, lint, format:check, knip, metadata:check, architecture guards
npm run check:pr                       # optional full local gate (broad changes / CI diagnosis)
npm run test:local -- src/config.test.ts          # source tests, no build
npm run test:focused -- tests/acceptance/applications/runtime.test.ts   # exact test files; builds if needed
npm run test:changed -- --dry-run      # tests affected since merge base with origin/main
npm run test:boundary | test:mcp | test:acceptance   # compiled boundary / MCP / CLI+MCP workflow projects
npm run test:python                    # LLDB + mitmproxy bridge producer tests
npm run docs:check                     # validate generated docs (run when contracts/metadata change)
npm run metadata:generate              # after package/lockfile/skill version changes, before building
npm run format / lint:fix              # oxfmt / oxlint --fix
npm start                              # run the MCP server (node scripts/rea.mjs mcp)
```

Run a single test file with `test:local` (source-only) or `test:focused` (anything under `tests/`, which builds first). Packaging/setup changes also need `npm run verify:package` and `npm pack --dry-run`. Provider changes need the matching real-provider lane (`npm run verify:ghidra`, `verify:hopper`, `verify:ida`, `verify:browser`, `verify:frida`, ...); simulated providers don't establish real-provider behavior. Pre-commit formats/lints staged files.

Build/generation commands serialize through `scripts/run-exclusive.mjs` using SQLite locks in `.cache/rea-command-locks/`; never delete those while commands run. Windows source checkouts lack the native addon (`native/windows/build/`); see `native/windows/README.md` to build it.

## Architecture

Layered (see `docs/architecture.mermaid`; layering is enforced by `scripts/verify-module-boundaries.mjs` as part of `lint`, and `scripts/verify/architecture-guards.mjs` in `check`):

- **Entry adapters**: `src/cli.ts` + `src/cli/` (one-shot commands, setup) and `src/main.ts` + `src/main/` (MCP stdio server lifetime). `src/server/` translates MCP requests and registers tools.
- **`src/composition/`**: production wiring — fresh typed provider/session factories, optional-provider loading, retryable lifetimes.
- **`src/application/`**: shared CLI/MCP workflows (analysis, investigations, setup/client configuration, Doctor). Session routing (`SessionProviderRouter`, `BinarySession`) binds one immutable deep provider per target; provider selection is deterministic with no fallback. Investigation records own the Evidence ledger and Unknowns.
- **`src/domain/` and `src/contracts/`**: pure layers (no I/O). `contracts/` holds caller-visible schemas, including the shared error schemas that generate `docs/error-contract.schema.json`. Handlers bind to named contracts; catalog ordering never selects an operation.
- **Provider/adapter packages** (one directory per engine or format): `hopper`, `ghidra`, `ida`, `jeb`, `cutter`, `rizin`, `gdb`, `frida`, `android`, `firmware`, `dotnet`, `browser`, `electron`, `inspector`, `javascript`, `wasm`, `evm`, `pcap`, `captures`, `sqlite`, `artifacts`, `native`, etc. Provider-specific protocols stay here, never in the application layer.
- **`src/process/` and `src/windows/`**: owned process groups, deadlines, private roots, cleanup; Windows Job Object/NTFS handling backed by `native/windows/`.
- **`bridge/`**: code that runs inside external tools (Hopper Python, Ghidra Java headless scripts, Cutter, JADX, mitmproxy, LLDB tracer, Swift native UI helpers). Ghidra bridge sources are verified by `verify:ghidra:bridge-sources`.
- **`third_party/`**: vendored/submoduled upstreams (binwalk, unblob, jadx-headless-mcp, ghidra-nativeaot, wakaru as git submodules; others vendored). Submodules are not populated in this checkout unless `git submodule update --init` is run.

Lifecycle ownership (late handshakes, cancellation during cleanup, retryable cleanup) is a recurring concern; consult `docs/tool-design.md#own-the-lifecycle` and `docs/testing.md#lifecycle-regressions` when touching process/session code.

## Tests

Vitest projects (`vitest.config.ts`): source-level (`domain`, `services`, `adapters`, `composition`, `conformance`, `evaluation`) colocated as `src/**/*.test.ts` or under `tests/`, plus compiled `boundary`, `cli-boundary`, `process-boundary`, `mcp-boundary`, `process-global` and `acceptance` projects. Prefer real public CLI/MCP workflows, then production-boundary integration, then producer goldens; see `docs/testing.md`. `.cache/mcp-tool-catalog.json` is generated test metadata (`npm run mcp-catalog:generate`).

## Docs

VitePress site in `docs/` (`npm run docs:dev|build|preview`); public marketing site in `website/`. Keep links in `docs/` relative; release notes are managed by release-please (`CHANGELOG.md` is generated). Tool-design guidance: `docs/tool-design.md`.
