---
name: app-background
description: Every page has a still background of faint gold light in two corners and gold wave lines
type: project
---

Every page has the same background: faint gold light in the top left and bottom right corners, with thin gold wave lines over the whole page. The owner asked for a gold background on every page and chose this design, at medium strength, over three others on 2027-01-02.

**Why:** The owner wanted the whole app to share one look. The lines continue the wave in [[brand-logo]]. It is made with CSS and one SVG instead of an image, because the owner asked for it to be light on performance.

**How to apply:** Keep it still and faint, so that text on top stays easy to read. Keep the player partly see-through, so that it does not cut the light off. The Header is covered in [[header-glass]], and the home page and the login page hide the lines because they draw their own, as described in [[public-home-page]] and [[login-page-design]]. The agent proposed the following with the design, and it is not built yet:

- The light gets a little stronger while a song plays. `/preview` shows this.
- The full-screen player hides this background, because it is tinted with the cover instead. See [[cover-colors]].
