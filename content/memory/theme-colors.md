---
name: theme-colors
description: Gold is the primary color, the whole theme is built from it, and how the shadcn tokens use it
type: project
---

Gold is the primary color, and the backgrounds, borders, and text colors are built from it too, with only a trace of gold in them. The owner chose gold on 2027-01-01, and approved the full theme based on it on 2027-01-02.

**Why:** Gold recalls the amber glow of old audio equipment. The owner wanted a color based on real music players, not a framework's default palette. Light mode needs a darker gold, because the bright one cannot be read on white.

**How to apply:** The values are in `src/app/globals.css`. Use the theme tokens, never a gold written directly in a component.

- Use `primary` for the main button of a screen, the play button, the seek bar, the current song, and active filters. Give each screen only one gold button, and use the `secondary`, `outline`, or `ghost` variant for the others.
- Never make `accent` gold, because shadcn uses that token for hovered rows.
- Give the sidebar tokens the same colors. The dark `sidebar-primary` from the shadcn defaults is blue.
- Keep the two changes to the hover colors in `src/components/shadcnui/button.tsx` when updating that file from shadcn. The shadcn style makes the gold button lighter in light mode, and its white text then has a contrast of only 3.86. It also mixes the `secondary` button in `oklch`, which turns grays with a trace of gold slightly pink in Chrome.
- Give delete buttons an icon or a label as well as the red color, because gold is close to red.
