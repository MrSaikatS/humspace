---
name: cover-colors
description: Color Thief extracts cover colors at upload, and they tint only the full-screen player
type: project
---

Color Thief, the `colorthief` package, extracts colors from each cover during upload, and the result is saved in the database. This is part of the first version. Decided on 2027-01-01.

**Why:** Saving the colors avoids repeating the work on every play. Adding them later would mean processing every uploaded song again. Color Thief was chosen over node-vibrant because it was more actively maintained, had the same kinds of swatches, and node-vibrant's worker setup expects Vite-style imports, while this project uses Turbopack.

**How to apply:** Use the colors only as a soft glow behind the full-screen player, darkened in dark mode so that a white cover does not glare. Buttons, the seek bar, and the current song stay gold, as described in [[accent-color]].
