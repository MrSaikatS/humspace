---
name: no-route-groups
description: Do not use Next.js route groups; put routes directly in src/app
type: project
---

The app does not use Next.js route groups, which are folders such as `(public)`. Decided on 2027-01-02.

**Why:** The owner first asked for a `(public)` group for the login page, then called it a wrong decision. They did not give a further reason.

**How to apply:** Put routes directly in `src/app`, such as `src/app/login`. The Header is in the root layout, because the owner wants it on every page so far, including the one in [[login-page-design]].
