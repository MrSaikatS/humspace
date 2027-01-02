---
name: public-home-page
description: The home page is open to everyone, while every other page except login needs a login
type: project
---

The home page at `/` does not need a login. Decided by the owner on 2027-01-02. Every other page except `/login` still does.

**Why:** The owner said that the home page should not be a protected route. They did not give a further reason.

**How to apply:** Never show songs, artists, or anything else private on the home page. Give the song list its own route and call `verifySession` there. What the home page should say is not decided yet, and it still shows the text of the starter template. See [[product-scope]].
