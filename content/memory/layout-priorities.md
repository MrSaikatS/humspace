---
name: layout-priorities
description: Design for desktop browsers first while supporting phones, and give dark and light mode equal care
type: project
---

The app is used in desktop and phone browsers, mostly on desktop, and mostly in dark mode. Stated by the owner on 2027-01-01. Dark mode being used more does not make light mode second: every design has to work in both.

**Why:** On 2027-01-02 the owner objected to a glass card that looked like glass in dark mode but like a solid card in light mode. They said that work should always look at both modes.

**How to apply:** Design each screen for desktop first, then check it on a phone. Design and check dark and light mode together, before showing anything to the owner. When an effect does not show in one mode, give that mode its own values instead of only reporting it. On desktop, the menu is on the left, the song list is in the middle, and the player stays at the bottom. On a phone, the menu moves to the bottom and the small player opens into a full-screen one. Test on a real phone that the next song starts while the screen is locked, because browsers differ.
