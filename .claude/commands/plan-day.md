# /plan-day — Schedule Today

Build a practical, time-blocked plan for the day.

## Before starting

Read:
- `memory/habits.md` — working hours, recurring appointments, focus block preferences, off-limit times
- `memory/projects.md` — open tasks and next actions across active projects
- `memory/follow_ups.md` — anything due today or overdue
- `memory/objectives.md` — to weight priorities toward what matters most

Note today's date and day of week. Check `habits.md` for any recurring appointments on this day.

---

## Process

### Step 1: Confirm constraints

Ask: "Any fixed commitments today I should know about that aren't in your regular schedule?" (meetings, appointments, travel, etc.)

Add these to the day's plan as fixed blocks.

### Step 2: Propose a time-blocked schedule

Based on:
- Fixed blocks from `habits.md` and what the user just told you
- The user's preferred deep work window
- Open tasks from `projects.md` (prioritize next actions)
- Overdue follow-ups
- The user's stated priorities from the most recent `/checkin` (if available)

Propose a concrete schedule. Format:

```
09:00–11:00  Deep work: [project X — task Y]
11:00–11:30  [recurring meeting]
11:30–12:00  Admin: follow up with [Z]
12:00–13:00  Lunch (off)
13:00–15:00  Deep work: [project A — task B]
15:00–15:15  Review and respond to messages
...
```

Keep blocks realistic. Leave buffer between tasks. Don't overload.

### Step 3: Confirm or adjust

Ask: "Does this work, or do you want to adjust anything?"

Accept changes and re-output the final schedule cleanly.

### Step 4: Save

Write the agreed schedule as a dated note at the bottom of `memory/projects.md` under a `## Daily Plans` section (create if not present), formatted as:

```
### YYYY-MM-DD
[schedule here]
```

Confirm: "Plan set for [date]. Good luck."