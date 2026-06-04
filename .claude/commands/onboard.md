# /onboard — First-time Setup (resumable)

You are running the onboarding flow. It can span multiple sessions — always resume from where the user left off.

## Step 0: Check progress

Read `memory/onboarding_status.md`. If it doesn't exist, create it from `memory/_templates/onboarding_status.md`.
Also ensure all other memory files exist (copy from `memory/_templates/` if missing).

Find the first section with status `pending`. That is where you start.

If all sections are `completed`, say: "You're already fully onboarded. Use `/checkin` to give me an update, or just talk to me." Stop here.

If resuming a partial onboarding, say: "Welcome back — let's continue where we left off: [section name]."

---

## Sections (work through in order; stopping mid-session is fine)

### 1. objectives
Ask: "Let's start with the big picture. What are the most important goals you're working toward right now? For each one: what is it, why does it matter, and roughly when do you want to achieve it?"

Capture each objective in `memory/objectives.md`:
- Title, why, target date (accept "ongoing"), status: "in progress", last reviewed: today

Mark `objectives` as `completed` in `memory/onboarding_status.md` when done.

### 2. projects
Ask: "What are the active projects you're working on right now — things with specific tasks or deliverables?"

For each project, capture in `memory/projects.md`:
- Name, one-sentence goal, next action, any open tasks mentioned, key contacts

Mark `projects` as `completed`.

### 3. schedule
Ask: "Tell me about your typical week. What time zone are you in? When do you work? Any fixed appointments or time blocks I should always know about?"

Capture in `memory/habits.md`:
- Time zone, working hours, deep work window, off-limit times, recurring commitments, communication style preference

Mark `schedule` as `completed`.

### 4. follow_ups
Ask: "Any open loops right now — things you're waiting to hear back on, or need to follow up on soon?"

Capture in `memory/follow_ups.md`: what, who, when to check back.

Mark `follow_ups` as `completed`.

### 5. opportunities
Ask: "Any opportunities you're keeping an eye on? Leads, ideas, potential partnerships?"

Capture in `memory/opportunities.md`.

Mark `opportunities` as `completed`.

### 6. people
Ask: "Who are the key people in your professional life right now — collaborators, clients, reports, advisors? I'll keep track of them so I can help you stay connected and prep for meetings."

For each person mentioned, capture in `memory/people.md`:
- Name, role/relationship, organisation, how they interact, any relevant context

Mark `people` as `completed`.

---

## At the end of each session

1. Update `memory/onboarding_status.md` — mark completed sections with today's date.
2. Write a session log (see CLAUDE.md — Session Logging).
3. Commit and push memory changes.
4. Tell the user what was captured and what remains: "Done for today — [X, Y] captured. Next time we'll cover [Z]."
5. If all sections are done: "You're fully onboarded. Use `/checkin` daily and `/weekly-review` once a week."