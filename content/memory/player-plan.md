---
name: player-plan
description: The player is planned with a plain audio element and no player library, and which parts of that plan the owner has confirmed
type: project
---

The player is planned with one plain `<audio>` element, the Media Session API, and an interface built from shadcn components. The agent proposed this on 2027-01-02. The owner said that Video.js was only a reference, and did not object to the rest.

**Why:** Video.js 10 had no queue and no lock screen support on 2027-01-02, so the hard parts would still have to be built here. MP3 files are small and have one quality, so neither chunked uploads nor HLS would help.

**How to apply:** The owner confirmed only the waveform. Confirm these other proposals before building them:

- Measure the waveform and the loudness together during upload, because adding them later means processing every song again. Decode one file at a time, because a decoded song takes about 85 MB of memory.
- Upload three files at a time, and retry only the ones that fail.
- Add a queue, "Play next", shuffle, and repeat, and continue at the same place after a reload. A sleep timer can come later.
- Download the next song ahead of time and play it from the cache. Never download a song once to play it and again to cache it, because of [[neon-transfer-limit]].
- Keep the app, the song list, and played songs in the browser, so that it opens while the server in [[render-free-hosting]] sleeps.

The agent offered a working demo of the song list, the player bar, the waveform seek bar, and the full-screen player at `/preview`, with made-up songs and test audio. Offer it again when the owner returns to this. See [[design-previews-in-app]].

Before building the interface, test on a real iPhone, if the owner uses one, that the next song starts while the screen is locked. There are reports that it does not. See [[audio-delivery]] and [[cover-colors]].
