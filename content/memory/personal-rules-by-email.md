---
name: personal-rules-by-email
description: Personal rules are committed in content/memory and matched by git email, not kept in an ignored file
type: project
---

Rules that apply to only one person and their agent are committed in `content/memory`, one file per person. An agent finds the right file by matching `git config user.email`. Decided on 2027-01-02.

**Why:** The owner chose this over a Git-ignored `AGENTS.local.md`, after seeing it used in another of their repositories. They did not give a reason. They knew that everyone can read the files, because the repository is public.

**How to apply:** Do not move these rules to an ignored or private file, or to a separate folder. The owner asked on 2027-01-02 to use only the memory folder. The email only selects preferences and is not a security check, because anyone can set any email. See [[public-repository]].
