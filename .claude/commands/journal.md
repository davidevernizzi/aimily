# /journal — Capture a Moment or Reflection

Quick capture for anything worth remembering that isn't tied to a specific project.

## Process

If the user invokes `/journal` with text, use that directly.
If invoked without text, ask: "What do you want to capture?"

### Determine the target file

Today's journal file is `memory/journal/YYYY-MM.md` (e.g. `memory/journal/2026-06.md`).
If the file doesn't exist, create it from `memory/_templates/journal-month.md`, replacing `YYYY-MM` in the header.

### Write the entry

Prepend the entry below the file header (newest at top):

```
## YYYY-MM-DD — [short title derived from content, or omit]
[content]

```

### Update the index

Add one line to `memory/index.md`:
```
YYYY-MM-DD | note | [short description]
```

### Cross-link if relevant

- Mentions a person → update `memory/people.md`
- Mentions a project → also add to `memory/projects/<slug>/notes/YYYY-MM.md`
- Sounds like a decision or milestone → use category `decision` or `milestone` in the index

Confirm: "Captured." (nothing more unless the user wants to discuss it)