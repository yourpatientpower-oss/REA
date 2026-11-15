# Personal Agentic OS: Outline

This is modeled on an "Agentic OS" dashboard seen in a video, rebuilt around four questions and the Command Center structure below.

---

## 1. What it's for

One home screen that answers four questions in under 30 seconds:

| Question | Where it's answered |
|---|---|
| What needs my attention today? | **Today's Focus** (hero panel) |
| What's moving, waiting, or blocked? | **Project Pulse** (status rows) and the **Waiting** and **Blocked** lanes |
| What are the next three actions across all projects? | **Top 3 Actions** (ranked by an agent across every project) |
| What content or business asset should I produce next? | **Content Pipeline**, with a "Produce next" card |

```
COMMAND CENTER
├── Today's focus
│   ├── Top 3 actions
│   ├── Deadlines this week
│   └── Decisions needed
├── Active projects
│   ├── Mental-health practice
│   ├── Startup / product
│   ├── Content and visibility
│   └── Admin, finance, and compliance
├── Waiting on others
├── Blocked / needs decision
├── Content pipeline
└── Weekly review
```

---

## 2. Layout (taken from the video)

```
┌ Sidebar ─────────┐ ┌ Top bar: Workspace / view · Chat · Voice · Cloud/Local · theme ┐
│ WORKSPACE        │ │                                                                 │
│  Command Center  │ │ [HERO] Today's Focus ── Top 3 · Deadlines · Decisions          │
│  Inbox           │ │ [ORBS] Project health: 4 orbs, fill = momentum %               │
│  Chat            │ │ [FLOW] Agent routing: your data → models → tools (like video)  │
│  Calendar        │ │ ───────────────────────────────────────────────────────────── │
│  Memory          │ │ "Room to grow."  tabs: Overview · Projects · Content · Review  │
│ PROJECTS         │ │ [Waiting on others] [Blocked / needs decision] [Pipeline]      │
│  Practice        │ │                                                                 │
│  Startup         │ │                                                                 │
│  Content         │ │                                                                 │
│  Admin/Finance   │ │                                                                 │
│ [Live voice orb] │ │                                                                 │
│ Settings · You   │ └─────────────────────────────────────────────────────────────────┘
└──────────────────┘
```

Visual direction: a dark glass theme, one accent color per project, animated orbs for health, and large editorial headlines like "Room to grow."

---

## 3. Command Center modules

### 3.1 Today's Focus (hero)
- **Top 3 actions.** An agent picks these each morning from every project's open tasks. It scores each task on deadline proximity, whether it unblocks something else, revenue or impact weight, and energy fit. Each one shows a one-line "why this."
- **Deadlines this week.** A seven-day strip from your calendar plus task due dates, color-coded by project.
- **Decisions needed.** Items that only you can resolve, each with context and the options laid out, so you can decide in place.

### 3.2 Active projects (four workspaces)
Each project gets the same template:
- Status: 🟢 Moving / 🟡 Waiting / 🔴 Blocked / ⚪ Paused
- Goal for this quarter, plus a progress bar or orb
- The single next action
- Open loops (count), last activity, and a staleness warning after 7 days without movement
- Linked notes, files and contacts

| Project | Project-specific panels |
|---|---|
| **Mental-health practice** | Caseload capacity, open slots, CE credits, licensure renewals, referral sources. **Store no client or patient information (PHI) here, only counts and admin items.** |
| **Startup / product** | Roadmap milestones, a build or bug queue, user feedback, metrics, investor or partner follow-ups |
| **Content and visibility** | Pipeline stages, publishing cadence, audience growth, ideas backlog |
| **Admin, finance, and compliance** | Cash, income vs. target, bills due, tax dates, insurance, HIPAA and license compliance checklist |

### 3.3 Waiting on others
- Who, what, since when, and when to nudge
- One click drafts a follow-up email for you to review before sending
- Items move to Blocked automatically after X days

### 3.4 Blocked / needs decision
- What's blocked, what it's blocking downstream, and the decision or resource needed
- Sorted by how much stalled work each item holds up

### 3.5 Content pipeline
- Stages: **Idea → Outline → Draft → Edit → Scheduled → Published → Repurposed**
- **"Produce next" card.** The agent recommends one asset based on what's moving in your projects, gaps in your cadence, past performance, and seasonality. Example: "A 60-sec reel on burnout signs, reusing last week's newsletter."
- A separate track for business assets such as the intake packet, landing page, pitch deck and SOPs

### 3.6 Weekly review (guided, about 20 minutes, Fridays)
1. Wins and what shipped
2. Health check for each project, where you confirm or change its status
3. Clear the Waiting list by nudging, dropping or escalating each item
4. Make decisions on everything that's blocked
5. Choose next week's top three outcomes
6. Content: what to publish and what to repurpose
7. The agent writes a summary, saves it to Memory, and seeds Monday's Today's Focus

---

## 4. The agent layer (what makes it an OS)

| Agent | When it runs | What it does |
|---|---|---|
| **Morning Brief** | Daily at 7am | Builds Today's Focus and sends a short voice or text brief |
| **Triage** | When new email or messages arrive | Turns them into tasks, Waiting items or Decisions |
| **Project Steward** (one per project) | On demand or nightly | Updates status, flags stalls, proposes the next action |
| **Content Strategist** | Weekly | Fills the "Produce next" card and drafts outlines |
| **Follow-up** | Daily | Drafts nudges for overdue Waiting items |
| **Weekly Reviewer** | Fridays | Runs the guided review and writes the summary to Memory |

Guardrails: agents draft and suggest, and you approve anything that leaves the system, such as emails or posts. Practice data stays on the **Local** side of the Cloud/Local toggle, just as in the video.

---

## 5. Data model (minimum)

```
Project   { id, name, color, goal, status, health%, next_action_id }
Task      { id, project_id, title, due, impact(1-5), effort(1-5),
            state: todo|doing|waiting|blocked|done, waiting_on, blocked_by }
Decision  { id, project_id, question, options[], deadline, decided }
Content   { id, title, format, stage, channel, publish_date, source_asset }
Review    { week, wins, decisions, next_week_top3, notes }
Memory    { key facts, preferences, past reviews (for agent context) }
```

Top 3 ranking: `score = urgency(due) + 2·unblocks + impact − effort/2`. The agent can then adjust the order and adds a reason for each pick.

---

## 6. Integrations (add in phases)

- **Phase 1:** Google Calendar, Gmail and Notion or Drive
- **Phase 2:** Slack, a scheduler for social posts, and your finance tool
- **Phase 3:** Voice mode (the "Live" orb) and a local model for sensitive practice items

---

## 7. Build roadmap

| Phase | Deliverable | Rough time |
|---|---|---|
| **0. Spec** | This outline, the data model and wireframe | Done |
| **1. Static MVP** | Dashboard UI with manual data entry, all six modules, dark theme | Done: see `index.html` |
| **2. Persistence** | Database (Supabase or SQLite) and the project and task editors | 2–3 days |
| **3. Agents v1** | Morning Brief and Top 3 ranking through the Claude API | 2–3 days |
| **4. Connectors** | Calendar and Gmail sync, Waiting-item follow-ups | 3–5 days |
| **5. Content engine** | Pipeline board, "Produce next" recommendations, repurposing | 3 days |
| **6. Polish** | Health orbs, routing visual, voice, weekly-review flow | Ongoing |

**Suggested stack:** Next.js, Tailwind and shadcn/ui, with Supabase for storage, the Claude API for the agents, and scheduled jobs for the daily and weekly runs.
