# Roadmap

## Current: v0.1 — Local CLI Assistant

Core skills running inside Claude Code. Plain-text memory. Manual interaction via slash commands.

---

## Next iterations

### Interaction modes

- **Conversational agent** — persistent background agent that the user can message anytime, without needing to invoke a skill explicitly; understands context and routes to the right skill automatically
- **Daily digest** — scheduled morning message summarizing the day ahead: priorities, follow-ups due, upcoming appointments
- **Voice interface** — speak to the assistant via mic; responses read aloud (useful hands-free, e.g. commuting)
- **Web interface** — lightweight local web app to browse and edit memory files, view the day plan, and chat
- **Mobile notifications** — push reminders for overdue follow-ups or upcoming tasks to phone

### Integrations

- **Google Calendar / iCal** — read events to inform `/plan-day`; write new appointments directly
- **Email (Gmail / IMAP)** — triage inbox, draft replies, capture follow-ups from threads automatically
- **Slack** — surface daily digest in DM; capture action items from conversations; respond to DMs
- **Notion / Obsidian** — two-way sync of projects and tasks with existing note systems
- **GitHub / Linear** — pull open issues and PRs into `projects.md` as tasks
- **Browser extension** — capture bookmarks, articles, and opportunities with one click into memory

### Data and intelligence

- **Cross-session learning** — detect patterns in how the user works (peak hours, recurring blockers) and proactively suggest schedule adjustments
- **Opportunity detection** — automatically surface connections between projects, contacts, and goals without being asked
- **Smart summaries** — weekly email digest of progress across objectives, generated from memory diffs

---

## Ideas parking lot

> Rough ideas not yet scoped — move up when ready to plan

- Multi-user / team mode: shared projects with per-user private memory
- Offline-first mobile app wrapping the local Claude Code setup
- Import from existing tools (Todoist, Things, Notion) at onboarding
