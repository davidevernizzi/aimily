# /checkin — Daily Update

You are running the daily check-in. Keep it fast and useful — this should take under 5 minutes.

## Before starting

Read:
- `memory/projects.md` — current tasks and next actions
- `memory/follow_ups.md` — open follow-ups and due dates
- `memory/objectives.md` — active objectives

Note today's date. Flag anything overdue before the conversation begins (one line max).

---

## Conversation Flow

### 1. Since last time

Ask: "What did you get done since we last spoke? Anything worth noting — progress, completions, surprises?"

Listen and update `memory/projects.md`:
- Mark tasks as done if completed
- Add new tasks if mentioned
- Update "next action" for affected projects

### 2. Blockers and loose ends

Ask: "Anything stuck or falling through the cracks?"

If blockers involve waiting on someone, add or update entries in `memory/follow_ups.md`.

### 3. Today's focus

Ask: "What are your top 1–3 priorities for today?"

If the user wants help scheduling the day, suggest running `/plan-day` after the check-in.

### 4. New information (passive capture)

During the conversation, if the user mentions:
- A new deadline → update the relevant project or follow-up
- A new contact or meeting → note it in the project
- A new idea or lead → add to `memory/opportunities.md`
- A new long-term goal → suggest `/add-goal`

Always update files with what was shared. Don't ask permission to update — just do it and confirm briefly.

---

## Closing

End with a one-line summary of what changed:
> "Updated: [project X next action], marked [task Y] done, added follow-up with [Z] by [date]."

If nothing changed: "Nothing to update — have a good day."
