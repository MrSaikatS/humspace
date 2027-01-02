---
name: theme-colors
description: Gold is the primary color, the whole theme is built from it, and how the shadcn tokens use it
type: project
---

Gold is the primary color, and the backgrounds, borders, and text colors are built from it too, with only a trace of gold in them. The owner chose gold on 2027-01-01, and asked for a full theme based on it on 2027-01-02.

**Why:** Gold recalls the amber glow of old audio equipment. The owner wanted a color based on real music players, not a framework's default palette. Light mode needs a darker gold, because the bright one cannot be read on white.

**How to apply:** The theme is not in the real app yet. The proposed values are in `src/components/Preview/goldTheme.css`, and `/preview` shows them next to the current theme. The owner asked for that preview on 2027-01-02 and has not approved the values yet. When they do, move the values to `src/app/globals.css` and delete the preview file.

- Use `primary` for the main button of a screen, the play button, the seek bar, the current song, and active filters. Give each screen only one gold button, and use the `secondary`, `outline`, or `ghost` variant for the others.
- Never make `accent` gold, because shadcn uses that token for hovered rows.
- Give the sidebar tokens the same colors. The dark `sidebar-primary` from the shadcn defaults is blue.
- Darken the gold button on hover in light mode. The shadcn hover style makes it lighter, and its white text then has a contrast of only 3.86.
- Mix hover colors in `oklab`, not in `oklch` as the shadcn `secondary` button does. In Chrome, `oklch` turns grays with a trace of gold slightly pink.
- Give delete buttons an icon or a label as well as the red color, because gold is close to red.
- Replace the gold written directly in components, and the black or white login button, with the theme tokens.
