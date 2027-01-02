---
name: build-order
description: The order for building the first version, and which steps have the owner's go-ahead
type: project
---

The first version is built in this order. Proposed to the owner on 2027-01-01:

1. Move the template from SQLite to Neon Postgres.
2. Add login, then make the first deploy to Render.
3. Add uploads, with tags, thumbnails, and cover colors.
4. Add the song list, search, sort, filters, artist page, editing, and deleting.
5. Add the player, the browser cache, and the keyboard and lock screen controls.
6. Finish the phone layout and do the final checks.

**Why:** Login depends on the newest and least proven package, described in [[better-auth-with-prisma-8]], so a problem there should show up before other work depends on it.

**How to apply:** The owner asked that no app code change until they say to start. On 2027-01-02 they gave the go-ahead for step 1, for the design of the login page, described in [[login-page-design]], for the login itself, and for the home page, described in [[public-home-page]]. The same day they asked to do only the home page for now, so the music pages, the player, and `/admin` wait until they say to start. On 2027-01-03 the owner said that they will bring up the deploy to Render themselves, so do not remind them. When they do, set the secret and the address for production, check [[login-account]], and test login and logout with the real account, on a real phone, and in Safari and Firefox. Ask before each later step. Check the Git history for progress since then. Ask for secrets through a private input, never in chat. See [[product-scope]] for what each step covers. Work on [[design-system]] comes before the next screens.
