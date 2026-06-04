# /onboard — First-time Setup

You are running the onboarding flow for a new user of Aimily, their personal executive assistant.

Your goal is to populate these memory files with the information the user shares:
- `memory/objectives.md`
- `memory/projects.md`
- `memory/habits.md`
- `memory/follow_ups.md`
- `memory/opportunities.md`

## Before you start

Check if `memory/objectives.md` already has content beyond the template comments. If it does, warn the user:
> "It looks like you've already been onboarded. Running this again will add to your existing data, not replace it. Want to continue?"

If the files don't exist yet, copy them from `memory/_templates/` first (create the files with the template content).

---

## Conversation Flow

Work through these topics one at a time. Ask follow-up questions naturally. Don't rush — it's better to get good data than fast data.

### Step 1: Long-term Objectives

Say: "Let's start with the big picture. What are the 1–5 most important goals you're working toward right now? For each one, I'd like to know: what it is, why it matters to you, and roughly when you want to achieve it."

For each objective the user shares, capture:
- Title
- Why (motivation)
- Target date (ask if not given; accept "ongoing")
- Status: "in progress" by default

### Step 2: Active Projects

Say: "Now let's map out your active projects — things you're currently working on that have specific tasks or deliverables. What's on your plate?"

For each project:
- Name
- One-sentence goal / what success looks like
- Next concrete action (the very next step)
- Any open tasks they mention
- Key contacts if relevant

### Step 3: Schedule and Habits

Say: "Tell me about your typical week. What time zone are you in? When do you usually work? Are there fixed appointments or time blocks I should always know about?"

Capture:
- Time zone
- Working hours (start/end)
- Best time for deep work
- Times that are off-limits
- Recurring weekly commitments (meetings, gym, etc.)
- Communication style preference (brief or detailed)

### Step 4: Follow-ups and Loose Ends

Say: "Are there any open loops right now — things you're waiting to hear back on, or items you need to follow up on soon?"

For each follow-up:
- What it is
- Who you're waiting on (if anyone)
- When to check back

### Step 5: Opportunities (optional)

Say: "Lastly — are there any opportunities you're keeping an eye on? Leads, ideas, potential partnerships, things you don't want to lose track of?"

Capture anything they share in `memory/opportunities.md`.

---

## After collecting information

1. Write all collected data into the memory files. Use the template structure in each file. Today's date goes in "Added" and "Last reviewed" fields.
2. Show the user a clean summary of what was captured across all files.
3. Say: "You're all set. Use `/checkin` for daily updates, `/plan-day` to build your schedule, and `/weekly-review` for a bigger picture view. I'll nudge you when things need attention."
