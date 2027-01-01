---
name: assets-in-public
description: Keep every image, icon, and logo in the public folder, never in src
type: feedback
---

Store all images, icons, and logos in `public`, not in `src`. Requested by the owner on 2027-01-02. They did not give a reason.

**How to apply:** Do not use the Next.js file conventions that place `favicon.ico`, `icon`, `apple-icon`, or `opengraph-image` in `src/app`. Point to the files in `public` from the `metadata` export in the root layout instead. Songs and song covers belong in neither folder, as explained in [[public-repository]]. The logo files are described in [[brand-logo]].
