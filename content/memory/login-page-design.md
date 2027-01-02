---
name: login-page-design
description: The current login page design, the redesign in progress, and why there is no gold button, sign-up link, or password reset link
type: project
---

The login page shows the logo with a line running out of both sides of the ring, and the line hums while login is in progress. Approved by the owner on 2027-01-02. Later that day they asked for the app Header on this page too.

**Why:** The line continues the wave in the logo, which stands for humming. The button is black or white instead of gold, because gold is kept for a few player elements. There is no sign-up link, because public sign-up is closed. There is no password reset link, because no way to send email has been chosen.

**How to apply:** Keep the line still at all other times, and do not move it for people who prefer reduced motion. Keep the button neutral when `--primary` becomes gold. Decide how to recover a forgotten password when login is built. See [[accent-color]], [[brand-logo]], and [[better-auth-with-prisma-8]].

## Redesign in progress

Later on 2027-01-02, the owner asked to redo the whole look, the form behavior, the Header, and the phone layout of this page. Three designs were built at `/login/preview`, as described in [[design-previews-in-app]]. The owner said that they like "Waves", which has a panel of moving lines beside the form, or above it on a phone. They have not yet said to move it into the real page, so ask first.

The agent suggested these changes, and the owner has not agreed to them yet:

- Show an error after the user leaves a field, not while they are still typing. The preview uses `mode: "onTouched"` for this, which differs from [[form-pattern]], so change that memory too if it is approved.
- Keep space for error messages, so that the page does not move when one appears.
- Remove the spinner from the button, because the waves already show that login is in progress.
- Hide the Home link in the Header on this page only.
