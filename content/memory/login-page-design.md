---
name: login-page-design
description: The login page uses the "Waves" design with a glass card, how its form behaves, and why there is no sign-up link or password reset link
type: project
---

The login page has the logo beside the form, or above it on a phone, and one set of gold lines that starts at the logo and spreads over the whole page. The owner chose the first version, called "Waves", over two others, and approved this one on 2027-01-02. The app Header is on this page too, also at their request.

On desktop, the form is on a see-through glass card. The owner chose the lightest of three strengths, called "Soft", on 2027-01-02. Phones have no card, because it would only take up space there.

**Why:** The lines crossed the text of the form, and the form seemed to float. A more solid card hid the lines completely, which would break up the design. The lines continue the wave in the logo, which stands for humming. The lines of [[app-background]] are hidden here, because the owner saw that two sets of lines clashed. There is no light behind the logo, because the owner asked to remove it. There is no sign-up link or password reset link, because of how [[login-account]] works.

**How to apply:** The lines hum while login is in progress and move a little with each key press. Keep them still at all other times, keep the lines behind the form still on desktop, and do not move them for people who prefer reduced motion. Redraw only the part that moves, because redrawing all of it dropped frames on large screens. Keep the lines visible through the card in both modes, which need different values, as described in [[layout-priorities]]. See [[theme-colors]] and [[brand-logo]].

These parts of the form came with the design and differ from [[form-pattern]]. The owner has not been asked whether other forms should follow them:

- An error appears after the user leaves a field, through `mode: "onTouched"`, not while they are still typing.
- Each field keeps space for its error, so that the page does not move when one appears.
- The button has no spinner, because the lines already show that login is in progress.

The form is cleared when the user leaves the page. Next.js keeps the page in memory, so the password would otherwise still be there after logging out.
