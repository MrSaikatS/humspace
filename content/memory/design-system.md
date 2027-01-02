---
name: design-system
description: A design system comes before any new screen, which parts it has, and the order to settle them
type: project
---

Humspace needs a full design system before more screens are built, not only a color. Stated by the owner on 2027-01-02.

**Why:** The app still uses the shadcn defaults for almost everything. Screens such as the player and the admin pages would have to be redone if the shared look were settled after them.

**How to apply:** The agent proposed this order, because each part depends on the ones before it. Settle one part at a time with the owner:

1. **Colors:** settled. See [[theme-colors]].
2. **Fonts:** Nunito Sans for text and Noto Sans for headings are in the code, but there is no rule for sizes yet.
3. **Spacing, corners, and surfaces:** not settled. The agent suggested keeping the current `--radius`. Surfaces means when to use the page, a card, a popup, or glass. The login card is glass, as described in [[login-page-design]], and glass is planned for the Header in [[header-glass]].
4. **Components:** how buttons, inputs, song rows, the player, and admin tables look in each state. Not settled.
5. **Animation:** see [[animation-feel]].
