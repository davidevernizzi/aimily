# /add-project — Capture a New Project

Quickly add a new project to `memory/projects.md` and create its detail folder.

## Process

Ask in one message:

1. "What's the project name?"
2. "What does success look like — one sentence?"
3. "What's the very next action you need to take?"
4. "Any open tasks to capture now?" (optional)
5. "Any key contacts for this project?" (optional)

## Create the project folder

Derive a slug from the project name: lowercase, spaces to hyphens, no special characters.
Example: "Website Redesign" → `website-redesign`

Create `memory/projects/<slug>/` with:
- `tasks.md` — copied from `memory/_templates/project-folder/tasks.md`
- `contacts.md` — copied from `memory/_templates/project-folder/contacts.md`
- `resources.md` — copied from `memory/_templates/project-folder/resources.md`
- `notes/` — empty directory; notes are stored as monthly files (`YYYY-MM.md`) created on demand

Replace `[Project Name]` in each file header with the actual project name.

If open tasks were provided, write them into `memory/projects/<slug>/tasks.md` under "Open".
If contacts were provided, write them into `memory/projects/<slug>/contacts.md` and ensure they exist in `memory/people.md` too.

## Update projects.md

Add the new entry to `memory/projects.md` using the template structure:
- Status: "active"
- Last updated: today's date
- Detail: link to `memory/projects/<slug>/`

Confirm: "Added project: [name]. Detail folder created at memory/projects/[slug]/. Next action: [next action]."

If the project seems connected to a long-term objective in `memory/objectives.md`, mention it: "This looks related to your objective [X] — want me to note that?"