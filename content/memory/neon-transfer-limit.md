---
name: neon-transfer-limit
description: Neon's free plan allows 5 GB of transfer a month, and passing it takes the whole app down
type: project
---

Postgres and Object Storage both run on Neon's free plan. On 2027-01-01 its docs listed 5 GB of object storage per project and 5 GB of public network transfer a month, shared by both services.

**Why it matters:** Passing the transfer limit suspends the database until the next month or an upgrade. That breaks login and the whole app, not only playback. Five GB is about 40 hours of listening at the library's usual MP3 bitrate.

The storage limit holds about 550 to 600 songs at the same bitrate. On 2027-01-02 the agent asked how many songs the owner has, and they have not answered yet.

**How to apply:** Cache played songs in the browser. Show small thumbnails in lists, because the embedded covers are often close to 1 MB. Keep the storage code compatible with S3, so that audio can move to another provider if listening outgrows the limit. On 2027-01-02 the agent suggested Cloudflare R2, whose [pricing page](https://developers.cloudflare.com/r2/pricing/) listed 10 GB of free storage and no charge for downloads. The owner has not decided, so ask before building uploads. Check the [current limits](https://neon.com/docs/introduction/plans) before relying on these numbers.
