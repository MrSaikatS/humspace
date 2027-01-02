---
name: public-home-page
description: The home page is open to everyone and uses the "String" design, while the music pages and /admin each need a login
type: project
---

The home page at `/` is open to everyone. It shows the "String" design: a large headline and one gold string that can be plucked with the pointer. Every other page except `/login` needs a login. The pages for listening, with the song list, the search, and the player, are protected too, but they are separate from `/admin`. Decided by the owner on 2027-01-02.

**Why:** The owner said that the home page should not be a protected route, and did not give a further reason. They chose this design over "Waveform" and "Waves". The music pages are outside `/admin`, because `/admin` is only for managing the app, as described in [[admin-routes]].

**How to apply:** Never show songs, artists, or anything else private on the home page. Call `verifySession` in every music page and every admin page. The agent suggested `/songs` for the song list, and sending the owner there after login, and the owner has not confirmed either. Let the string stop by itself within about five seconds, because endless movement needs a pause button to be accessible.
