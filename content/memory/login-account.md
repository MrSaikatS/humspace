---
name: login-account
description: The only account is created, and its password reset, with the seed script, and login tries need checking on Render
type: project
---

Public sign-up is closed, and `bun run seed` creates the only account. When the account exists, it sets a new password and logs out every device. The owner chose this on 2027-01-02, so the app needs no email service.

**Why:** `disableSignUp` in Better Auth 1.7.32 also blocks sign-up from server code, so the script uses Better Auth's internal adapter instead. Prisma 8.0.1 has no `prisma db seed` command, and its docs recommend a script in `package.json`.

**How to apply:** Run the script on the owner's computer, and let the owner type the password. Keep login going through the browser client, because Better Auth does not limit repeated tries made through `auth.api`.

At the first deploy, check which header on Render holds the visitor's address, and set `advanced.ipAddress` to match. Better Auth counts login tries by address, and on 2027-01-02 the Render docs did not name a header to trust. See [[render-free-hosting]] and [[better-auth-with-prisma-8]].
