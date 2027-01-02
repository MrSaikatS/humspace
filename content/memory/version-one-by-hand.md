---
name: version-one-by-hand
description: Version 1.0.0 is released only on purpose, so a breaking change before it bumps the minor version
type: project
---

Before 1.0, a breaking change bumps the minor version, such as `0.1.0` to `0.2.0`. Version 1.0.0 is released only on purpose, with the `major` label on the pull request. Decided on 2027-01-02.

**Why:** A breaking change note in a commit should never release 1.0.0 by accident.

**How to apply:** Never release 1.0.0 unless the owner asks for it. Keep the `whatBump` function in `.release-it.ts`, and do not replace it with the preset's `preMajor` option, because that also turns a `feat` into a patch. From 1.0.0 on, a breaking change bumps the major version as usual. See [[changelog-commit-types]].
