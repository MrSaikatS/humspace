---
name: render-free-hosting
description: The app runs as one free Render web service that sleeps and loses its disk
type: project
---

The app runs as one free Render web service in Singapore, the same region as Neon. Decided on 2027-01-01. The owner accepted the wait when the service wakes up.

**Why it matters:** The service sleeps after 15 minutes without requests and takes about one minute to wake. Its disk is erased on every sleep, restart, and deploy.

**How to apply:** Fetch presigned URLs for the next few songs ahead of time, so that playback continues while the server sleeps. Never store anything on the server's disk. A static site cannot run the server code, and a private service cannot be reached from a browser. See [[audio-delivery]].
