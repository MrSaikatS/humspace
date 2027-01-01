---
name: public-repository
description: The repository is public, so it must never contain secrets, music, or covers
type: project
---

The GitHub repository is public. Decided on 2027-01-01.

**Why:** The owner is fine with sharing the code, because the songs, the database, and the login data are stored elsewhere.

**How to apply:** Keep keys and connection strings in `.env` locally and in Render's settings in production. Never commit real songs or cover art, even as test files, because they are copyrighted. Create small test files instead. A committed key stays in the Git history, so replace it instead of only deleting it.
