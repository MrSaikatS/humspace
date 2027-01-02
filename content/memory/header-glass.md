---
name: header-glass
description: The Header should be fully see-through at the top of a page and turn into glass on scroll
type: project
---

The Header should let the app background show through it and look like glass. The owner asked for this on 2027-01-02. The agent proposed how, and the owner agreed to it as the direction. It is not built, and the owner has not seen a preview yet.

- **At the top of a page:** no blur and no tint, so the gold light and the wave lines run straight through the Header.
- **After scrolling:** it changes smoothly to glass, with blur, a light tint, slightly stronger colors, and a thin bright edge in place of the bottom border.

**Why:** On 2027-01-02 the Header already had `bg-background/60` and `backdrop-blur-md`, but it looked like a plain black bar. The lines of [[app-background]] are so thin and faint that even a small blur hides them, so a lighter tint alone would bring back only the gold light. Removing the blur everywhere would let song titles mix with the Header text while scrolling.

**How to apply:** Ask before building it. The agent offered to show the current and the new Header side by side first, in dark and light mode, as described in [[design-previews-in-app]]. Check it on the login page too, because that page draws its own lines. See [[login-page-design]].
