---
name: light-checks
description: Run only the checks that a change needs, and no production build or full check for small changes or before a commit
type: feedback
---

Match the checks to the change. Do not run a production build or the full `bun run check` for a small change, or again before a commit when the code was already checked. The owner objected to this on 2027-01-02.

**Why:** The owner called these runs unnecessary. They make the owner wait, and here they repeated checks that had already passed.

**How to apply:** For a text or style change, look at the page and check the changed files. Run the type check when types or logic change. Run a production build only when the change can break the build, such as a new dependency or a change to the Next.js config, or when the owner asks.
