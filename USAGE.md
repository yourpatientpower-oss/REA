# REA Usage

REA ("Reverse Engineer Anything") is a local tool for inspecting binaries, JavaScript/Electron apps, .NET assemblies, Android apps, firmware and websites. It runs as a **CLI** (`rea`) and as an **MCP server** for AI agents. Both share the same workflows and return results with the evidence behind each conclusion. Analysis runs locally.

## Setup

```bash
npm ci
npm run build:cached
node scripts/rea.mjs setup            # register the MCP server + skill with your agent (shows a plan, asks first)
node scripts/rea.mjs doctor           # check what is installed and working
```

Restart your agent after setup. Add `--client claude_code` to configure only Claude Code, `--dry-run` to preview, `--yes` to skip prompts.

`rea` below means `node scripts/rea.mjs` (or the `rea` command if installed globally with `npm install -g rea-agents`).

## Analysis engines

| Target                                        | Needs                                                                                                              |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| JavaScript / Electron / ASAR, .NET assemblies | Nothing extra                                                                                                      |
| Native binaries                               | One of: Ghidra 12.1.x (`GHIDRA_INSTALL_DIR`), Hopper (`rea setup --install-hopper`), or IDA (`REA_IDA_MCP_CONFIG`) |
| Android                                       | `REA_JADX_MCP_JAR` (caller-supplied jadx-headless-mcp)                                                             |

Ghidra also needs a JDK 21+. Run `rea doctor` to see what is missing.

## CLI

```bash
rea --help                                          # list all commands
rea capabilities                                    # providers and their side effects
rea analyze /path/to/app-or-binary                  # overview of a target
rea analyze-javascript-application /path/to/app --json > evidence.json
rea inspect-managed-artifact /path/Assembly.dll --json
rea <command> --help                                # options for one command
```

Each CLI call is a separate process, so save output to a file if you need it later. `--json` gives machine-readable output.

## Using it from an agent

After `rea setup`, ask in plain language:

> Understand how search works in the Notes app, show me the evidence, and build a similar feature for my project.

### Slash commands (Claude Code)

| Command                                      | What it does                                                      |
| -------------------------------------------- | ----------------------------------------------------------------- |
| `/reverse-engineer-anything`                 | The installed skill: workflow guidance for using REA's tools.     |
| `/mcp__rea__investigate_feature`             | Trace a feature from discovery into function-level evidence.      |
| `/mcp__rea__compare_application_versions`    | Compare two shipped versions of an app.                           |
| `/mcp__rea__verify_reconstruction`           | Check a reconstruction against retained comparison evidence.      |
| `/mcp__rea__trace_crash`                     | Correlate a crash with static paths and optional process capture. |
| `/mcp__rea__audit_residual_unknowns`         | List what is still unknown and what would resolve it.             |
| `/mcp__rea__prepare_bounded_process_capture` | Design a bounded process experiment before running it.            |

The `/mcp__rea__*` commands are MCP prompts, so they appear only once the REA server is registered and connected. They are starting points, not required steps: the agent can call the tools directly.

## Developing in this repo

```bash
npm run check:fast                        # typecheck + lint
npm run test:local -- src/config.test.ts  # one source test file, no build
npm test                                  # full suite (long)
npm run verify:ghidra                     # real-Ghidra check (needs GHIDRA_INSTALL_DIR)
```

See `CLAUDE.md` for commands and architecture, `AGENTS.md` and `CONTRIBUTING.md` for rules, and `docs/` for per-provider guides.
