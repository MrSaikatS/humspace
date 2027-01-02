---
name: surfaces
description: Cards, popups, the Header, and the player are all glass, and which of the two glass classes each one uses
type: project
---

Everything that sits on the page is glass: cards, menus, popups, the Header, and the player. Lists, such as the song list, go directly on the page without a card. The owner chose this on 2027-01-03 over solid cards with a glass player, which the agent had suggested, and over solid cards with a solid player. The owner gave no reason.

**How to apply:** Use the two classes in `src/app/globals.css`, and never write the glass by hand:

- `glass` is for things that float above other content, such as the Header, the player, menus, and popups. It hides the text behind it.
- `glass-soft` is for cards on the page, such as the login card. Only the background is behind them, so the lines show through.

Fields on a card need a solid color, or the lines run through the text. The login form shows how. The player floats at the bottom with a gap around it, like the Header at the top, and the Songs screen at `/preview` shows it. Do not put a fading or see-through element around glass, because that turns the blur off.

Blur is slow on some phones. Test scrolling on a real phone when the song list is built, and lower the blur there if it is not smooth. The message popups in `src/components/shadcnui/toast.tsx` are still solid, because they stack on top of each other. See [[header-glass]], [[login-page-design]], and [[spacing-and-corners]].
