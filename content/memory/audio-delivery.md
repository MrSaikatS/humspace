---
name: audio-delivery
description: Audio goes directly between the browser and a private Neon bucket through presigned URLs
type: project
---

Audio and covers live in a private Neon Object Storage bucket. The browser uploads and plays them through presigned URLs, so the files never pass through the app server. Decided on 2027-01-01.

**Why:** A public file URL would let anyone play the music without logging in. Sending audio through the server would also use Render's small bandwidth allowance and run into upload limits.

**How to apply:** Check the session before creating any presigned URL. Read tags, make thumbnails, and extract colors in the browser during upload. See [[render-free-hosting]] and [[cover-colors]].
