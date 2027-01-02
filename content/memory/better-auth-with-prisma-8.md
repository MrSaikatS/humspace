---
name: better-auth-with-prisma-8
description: Use Prisma's own Better Auth adapter and keep Better Auth below 1.8
type: project
---

Login uses Better Auth with `@prisma/orm-better-auth`, the adapter published by Prisma. There is one account and public sign-up is closed. Decided on 2027-01-01.

**Why:** On that date, Better Auth's own Prisma adapter did not support Prisma 8. Version 8.0.1 of Prisma's adapter accepted `@better-auth/core` from 1.7.22 up to, but not including, 1.8.0.

**How to apply:** Do not upgrade Better Auth to 1.8 until the adapter allows it. On 2027-01-02, login, logout, and sessions worked here with Better Auth 1.7.32 and version 8.0.1 of the adapter. If the adapter fails later, connect Better Auth directly to Postgres with a `pg` pool and keep Prisma 8 for everything else. [Issue 9636](https://github.com/better-auth/better-auth/issues/9636) tracks official support. See [[login-account]] for how the account is made.
