---
name: product-scope
description: What Humspace is, and what the first version includes and leaves out
type: project
---

Humspace is a private music web app for one person. It is not a public streaming service or a commercial product. Decided on 2027-01-01. The owner wants a top-class user experience, stated on 2027-01-02.

**In the first version:** login, uploading many MP3 files at once, a list of all songs with search and sort, the filters in [[song-grouping]], an artist page, editing title and artist, deleting, a player that keeps playing between pages, a seek bar that shows the waveform of the song, a full-screen player, and control from the keyboard and the lock screen.

**Not in the first version:** FLAC, playlists, and album, genre, and year views.

**Why:** FLAC files were several times larger than MP3 files and would use up the limit in [[neon-transfer-limit]]. The owner did not want playlists or any other manual grouping in the first version.

**How to apply:** Do not add the excluded features unless the owner asks. Reject a FLAC upload with a clear message. Describe the app as "single-user", not "self-hosted", because it runs on Render and Neon. Until a feature works, call it planned in the README.
