---
name: admin-routes
description: The app is managed under a protected /admin route with more routes inside it, and it needs no role system
type: project
---

Managing the app happens under a protected `/admin` route, with more internal routes inside it. Decided by the owner on 2027-01-02. It is not built yet.

The owner wants file management, analytics, metrics, and performance there.

**Why:** The owner wants a place of their own to manage the app. The agent had suggested leaving `/admin` out, because the app has only one user, and the owner said that it is definitely needed.

**How to apply:** The owner has not chosen the internal routes yet. The agent proposed these, so confirm them before building:

- `/admin`: an overview with the number of songs and artists, and the storage used
- `/admin/upload`: uploading many MP3 files at once
- `/admin/songs`: a table of all songs, with editing and deleting
- `/admin/account`: the devices that are logged in, with a way to log them out

The overview and the account page are not in the first version described in [[product-scope]], so they can come later. Listening stays outside `/admin`, in a route such as `/songs`, which needs a login too, as described in [[public-home-page]].

- Do not add a `role` field while there is only one account. Being logged in already means being the owner. See [[login-account]].
- Keep the player in the root layout, so that music does not stop when the owner opens `/admin`.
