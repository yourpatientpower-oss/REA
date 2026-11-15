# Agentic OS: Command Center (Phase 1 prototype)

A single-file, clickable prototype of a personal command center that answers four questions:

1. What needs my attention today? → **Today's focus** (Top 3 actions, deadlines this week, decisions needed)
2. What is moving well, waiting, or blocked? → **Project pulse** orbs plus the **Waiting** and **Blocked** lanes
3. What are the next three actions across all projects? → Ranked by `urgency + 2·unblocks + impact − effort/2`
4. What content or business asset should I produce next? → **Produce next** card and the **Content pipeline** board

## Preview

![Desktop](docs/preview-desktop.png)

| Phone | Content pipeline |
|---|---|
| ![Mobile](docs/preview-mobile.png) | ![Content](docs/preview-content.png) |

## Run
Open `index.html` in a browser. There is no build step and nothing to install. Data saves to your browser's localStorage; use **Reset demo data** in the sidebar to start over.

## What's clickable
- Complete tasks, change their state, edit them, or add new ones (`+ Add`)
- Make decisions. Choosing an option unblocks tasks that were waiting on that decision
- Draft follow-up nudges for items you're waiting on
- Move content through the stages Idea → Repurposed
- **Brief me** shows the morning brief
- Guided 7-step **Weekly review** that saves its summary
- A page for each project: health, next action, decisions, linked content

Phase 1 uses demo data only and connects to no external services. Practice data covers admin work only and stores no client information.
