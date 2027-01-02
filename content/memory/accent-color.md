---
name: accent-color
description: The accent is gold, set through the primary token and used only on a few player elements, the logo, and the app background
type: project
---

The accent color is gold: `#FFB638` with near-black icons in dark mode, and `#8F5A00` with white icons in light mode. Chosen on 2027-01-01.

**Why:** It recalls the amber glow of old audio equipment. The owner wanted a color based on real music players, not a framework's default palette. Dark mode is used far more than light mode, so it matters that gold looks best there, even though it turns brownish on white. The runner-up was blue-green, `#35D6BE` in dark mode and `#007A6C` in light mode.

**How to apply:** Set it on `--primary`, `--ring`, and `--sidebar-primary`. Leave `--accent` gray, because shadcn uses that token for hovered rows. Use gold only for the play button, the seek bar, the current song, active filters, the logo, and the faint light and lines of [[app-background]]. Other buttons stay neutral. Gold is close to red, so delete buttons need an icon or a label as well as the red color. See [[layout-priorities]].
