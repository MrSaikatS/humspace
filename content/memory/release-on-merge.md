---
name: release-on-merge
description: A release is made by merging a pull request from development into main, and it runs no checks
type: feedback
---

Work moves from one branch to another only through a pull request, and merging one into `main` makes the release. Decided by the owner on 2027-01-02.

**Why:** An agent was asked for a release, fast-forwarded `main` to `development` by itself, and published the result. The owner had not reviewed it, and the separate branch had no purpose without that review. The owner also asked for the GitHub Action, and for no linting before a release. They rejected a version and changelog commit on `development` before the merge, and chose to have only a tag and a GitHub release, with no extra commit on any branch.

**How to apply:** Follow "Branches and releases" in `AGENTS.md`. When a tool or a config seems to need a step that the owner did not ask for, such as a merge, stop and ask before doing it. An apology afterwards is not a solution. See [[version-one-by-hand]].
