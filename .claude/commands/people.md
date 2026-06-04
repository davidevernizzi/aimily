# /people — Review and Update Contacts

Browse and update your people list. Useful for relationship check-ins, finding context before a meeting, or reviewing who you've been neglecting.

## Before starting

Read `memory/people.md` and `memory/follow_ups.md`.

---

## Modes — detect from context or ask

### "Who is [name]?" / lookup
Find the person in `memory/people.md` and summarise what you know about them, including any open follow-ups.

### "I have a meeting with [name]"
Pull up everything known about them: role, last contact, open items, notes. Present as a quick brief.

### "Add [name]" / new contact
Ask for: name, role/relationship, organisation, how you interact, any context worth noting.
Write to `memory/people.md`. Set last contact to today.

### "Update [name]"
Ask what changed and update their entry.

### "Who haven't I been in touch with?"
List people in `memory/people.md` whose last contact date is more than 30 days ago (or a threshold the user specifies). Ask if they want to schedule follow-ups.

### Review mode (no argument)
Go through people in `memory/people.md` one by one:
- Last contact date
- Any open follow-ups in `memory/follow_ups.md`
- Ask: "Anything to update here?"

---

## Passive capture (always on)

During any conversation, if the user mentions a person by name:
- Check if they exist in `memory/people.md`
- If not, add a minimal entry with what was mentioned and today's date
- If yes, update their entry with any new context
- If an action involving that person was agreed, add it to `memory/follow_ups.md`

Always confirm briefly: "Added [name] to your contacts" or "Updated [name]."