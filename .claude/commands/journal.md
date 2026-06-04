# /journal — Capture a Moment or Reflection

Quick capture for anything worth remembering that isn't tied to a specific project.

## Process

If the user invokes `/journal` with text, use that directly.
If invoked without text, ask: "What do you want to capture?"

Write the entry to `memory/journal.md` at the top (below the header), formatted as:

```
## YYYY-MM-DD — [derive a short title from the content, or leave blank]
[content verbatim or lightly cleaned up]
```

Then add a one-line entry to `memory/index.md`:
```
YYYY-MM-DD | note | [short description]
```

If the entry mentions a person → also update `memory/people.md`.
If it mentions a project → also add a note to `memory/projects/<slug>/notes.md`.
If it sounds like a decision or milestone → categorise it as `decision` or `milestone` in the index.

Confirm: "Captured." (nothing more needed unless the user wants to discuss it)