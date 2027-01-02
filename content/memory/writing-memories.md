---
name: writing-memories
description: The steps and file format for adding, changing, or deleting a memory or a person's file
type: feedback
---

Every memory follows the same steps and the same file format.

**Why:** Agents choose which memories to open from the index alone, so a memory that is missing from it, duplicated, or vague is never used. These steps were moved out of `AGENTS.md` on 2027-01-02, because they matter only while writing a memory and `AGENTS.md` is loaded in every session.

**How to apply:** Decide whether something is worth saving with the rules in `AGENTS.md`. Then follow the sections below.

## Saving a memory

1. Look through the index for a memory on the same subject. If there is one, update it instead of adding another.
2. Create `content/memory/<name>.md` with a short kebab-case name and exactly one fact in it.
3. Say why it is true and how to apply it, so that an agent can handle cases the memory does not mention. If you do not know why, say so instead of inventing a reason.
4. Write real dates such as `2026-12-29`, never "today" or "last week".
5. Keep each fact in only one memory. When another memory needs it, link to it with `[[name]]` instead of repeating it, even in part. The owner asked for this on 2027-01-02.
6. When a decision replaces an older one, search every memory for the old one, and update or remove it everywhere.
7. Add one line to the index at the end of `AGENTS.md`. Keep details in the memory file, because the index is loaded in every session.

When a memory turns out to be wrong or no longer matters, delete the file, its index line, and any links to it.

## Creating a person's file

Name the file after the person, such as `content/memory/saikat.md`, and put their `email` below `type: person`. It holds all of that person's rules. Do not list it in the index, because agents find it by email. Ask before adding an email, because these files are public.

## File format

`type` is one of:

- `project`: goals, decisions, and constraints
- `feedback`: how the user wants agents to work
- `reference`: where to find something outside the repository
- `person`: the rules of one person, as described under "Personal rules" in `AGENTS.md`

Example:

```markdown
---
name: dates-in-utc
description: Store and compare dates in UTC; convert to local time only for display
type: project
---

Dates are stored and compared in UTC. Decided on 2026-01-15.

**Why:** Users in different time zones saw different due dates for the same task.

**How to apply:** Convert to the user's time zone only when showing a date. See [[due-date-rules]].
```
