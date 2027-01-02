---
name: button-icons
description: Every button in the app has a Lucide icon that fits what the button does
type: feedback
---

Every button needs an icon from Lucide that fits what it does. This includes links that look like buttons. Asked for by the owner on 2027-01-03, who did not give a reason.

**How to apply:** Put the icon before the text with `data-icon="inline-start"`, and use the same icon for the same action everywhere, such as `LogInIcon` for every "Log in" button. Do not set a size on the icon, because the button does that. See [[button-sizes]]. A button with only an icon also needs an `aria-label`. Lucide has no brand logos, so the link to GitHub uses `FolderGit2Icon`, which stands for a Git repository.
