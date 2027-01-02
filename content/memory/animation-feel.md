---
name: animation-feel
description: The whole app should have its own animation feel, but the style is still undecided and Motion is only being considered
type: project
---

The owner wants the whole app to have its own animation feel, and is considering the Motion library (`motion`, formerly Framer Motion) for it. Stated on 2027-01-02. The style is not chosen, and nothing else below is approved.

**Why:** The owner said they cannot pick a style from descriptions without trying it, so they put the choice off.

**How to apply:** Do not install Motion or pick a style until the owner returns to this. When they do, offer small working demos they can try, not another list of descriptions. Build them as described in [[design-previews-in-app]].

The styles offered were:

- **Humming wave**, which the agent recommended: soft, calm movement that extends the wave in [[brand-logo]] and [[login-page-design]]. The wave moves while music plays and settles into a line when it pauses.
- **Fast and minimal**: short animations that are barely noticed.
- **Bouncy and playful**: springy movement.
- **Old audio machine**: heavy, mechanical movement like knobs and needles, which fits the idea behind [[theme-colors]].

The agent also suggested the following, and the owner has not agreed to it yet:

- Settle shared speeds and easings before building more pages, and install Motion only when the first feature needs it.
- Use CSS for hover, press, and fade, React's `<ViewTransition>` for moving between pages, and Motion for opening and dragging the player and for list changes.
- Keep frequent actions, such as search and changing songs, nearly instant. Save large animations for rare moments, such as opening the full-screen player.
- Keep the login waves in [[login-page-design]] as plain code without Motion. Every frame calculates new line shapes, and Motion would not remove that work.
- Avoid layout animation on every row of a long song list, and respect reduced motion.
