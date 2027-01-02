---
name: header-glass
description: The Header is fully see-through at the top of a page and turns into a floating glass card on scroll
type: project
---

At the top of a page, the Header has no blur and no tint, so the gold light and the wave lines run straight through it. After scrolling, a glass card with round corners fades in behind it. The owner asked for a glass Header on 2027-01-02, and chose this design, called "Floating", over two bars across the full width on 2027-01-03.

**Why:** It matches the login card, and it looks like glass in light mode too. The earlier Header had a blur and a tint at all times and looked like a plain black bar, because the lines of [[app-background]] are so faint that even a small blur hides them. The glass is stronger than on the login card, because song titles pass behind it and would mix with the text of the Header.

**How to apply:** The Header takes 12 pixels more height than a bar would. A page that draws its own background has to reach up behind the Header, or its lines stop below it, as the login page does. Keep separate values for dark and light mode, as described in [[layout-priorities]]. See [[login-page-design]].
