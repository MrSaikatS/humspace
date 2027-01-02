---
name: public-home-page
description: The home page is open to everyone and uses the "String" design, while the music pages and /admin each need a login
type: project
---

The home page at `/` is open to everyone. It shows the "String" design: a large headline and one gold string that can be plucked with the pointer. Every other page except `/login` needs a login. The pages for listening, with the song list, the search, and the player, are protected too, but they are separate from `/admin`. Decided by the owner on 2027-01-02.

**Why:** The owner said that the home page should not be a protected route, and did not give a further reason. They chose this design over "Waveform" and "Waves". The music pages are outside `/admin`, because `/admin` is only for managing the app, as described in [[admin-routes]].

**How to apply:** Never show songs, artists, or anything else private on the home page. Call `verifySession` in every music page and every admin page. The agent suggested `/songs` as the address of the song list, and the owner has not confirmed it.

The owner agreed to this on 2027-01-03. Build the parts about the music page together with that page:

- After login, go straight to the music page instead of the home page.
- When logged in, the gold button on the home page says "Open my music" and leads there. Until that page exists, the button is hidden after login.
- Do not send a logged-in visitor away from the home page, because the logo leads there.
- The Header has no "Log in" button, because the one on the home page is enough. When logged in, it shows "Log out".

Let the string stop by itself within about five seconds, because endless movement needs a pause button to be accessible.
