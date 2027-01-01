---
name: changelog-commit-types
description: Why every commit type is listed in the changelog, and where the custom improve type comes from
type: project
---

The changelog lists every commit type in its own section, not only features and fixes. Decided on 2027-01-02, following the release setup of another of the owner's projects.

**Why:** The owner wants every kind of commit to be visible, and did not give a further reason. The `improve` type is not a standard Conventional Commits type. The owner added it in the other project to keep improvements out of the Bug Fixes section.

**How to apply:** Do not hide types to shorten the changelog. The types and when to use them are in the Commits section of `AGENTS.md`. To add or remove one, change `AGENTS.md`, `.release-it.ts`, and the README together. See [[version-one-by-hand]].
