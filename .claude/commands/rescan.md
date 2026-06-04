# /rescan — Rescan Conversation Logs

Re-read past conversation logs to extract information that current memory files may be missing — useful when new skills or features are added that can make use of previously captured context.

## Process

### Step 1: Read current memory
Read all files in `memory/` to understand what is already known.

### Step 2: Read logs
List all files in `memory/logs/` sorted by date. Read each one.

For each log, look for:
- Facts, dates, or context not yet in `memory/key_facts.md`
- Projects or tasks mentioned but not in `memory/projects.md`
- Objectives referenced but not in `memory/objectives.md`
- Follow-ups that were opened but not tracked in `memory/follow_ups.md`
- Opportunities mentioned in passing but not in `memory/opportunities.md`
- Habits or schedule details not in `memory/habits.md`

### Step 3: Report findings

Present a summary:
> "Found [N] items across [M] logs that aren't captured in memory yet:"
> - [item 1]
> - [item 2]
> ...

Ask: "Want me to add all of these, or go through them one by one?"

### Step 4: Update memory

Add the confirmed items to the appropriate memory files. Note the source log date in the entry.

### Step 5: Commit
Commit and push memory changes with message: `rescan: extracted facts from logs YYYY-MM-DD`