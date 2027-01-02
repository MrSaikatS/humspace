<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="public/logo/logo-dark.svg">
    <img alt="Humspace" src="public/logo/logo-light.svg" width="305">
  </picture>
</p>

<p align="center">
  <a href="https://github.com/MrSaikatS/humspace/stargazers">
    <img src="https://img.shields.io/github/stars/MrSaikatS/humspace?style=for-the-badge&logo=github&color=gold" alt="GitHub Stars">
  </a>
  <a href="https://github.com/MrSaikatS/humspace/issues">
    <img src="https://img.shields.io/github/issues/MrSaikatS/humspace?style=for-the-badge&logo=github" alt="GitHub Issues">
  </a>
  <a href="https://github.com/MrSaikatS/humspace/blob/main/LICENSE">
    <img src="https://img.shields.io/github/license/MrSaikatS/humspace?style=for-the-badge&logo=github" alt="License">
  </a>
</p>

<p align="center">
  ⭐ If you find this project useful, consider giving it a star. It helps others discover it!
</p>

<p align="center">A private, single-user web application for uploading, organizing, and listening to your personal music collection.</p>

> [!NOTE]
> Humspace is in early development. Login works. MP3 uploads, the song library, and the player are planned and do not work yet.

---

## 🧰 What's Inside

| Feature                   | Description                                                             |
| ------------------------- | ----------------------------------------------------------------------- |
| **Next.js 16**            | App Router, React 19, Cache Components, React Compiler                  |
| **Prisma 8 + PostgreSQL** | Typed queries and migrations, on Neon Postgres 18                       |
| **Better Auth**           | Email and password login for one account, with sign-up closed           |
| **Tailwind CSS 4**        | With shadcn/ui components built on Base UI                              |
| **React Hook Form + Zod** | Installed together with the shadcn field components                     |
| **Theming**               | Light and dark mode that follows the system setting, with a toggle      |
| **Toasts**                | Ready to call from any client component                                 |
| **Env validation**        | The app refuses to build or start when a variable is missing or invalid |
| **Code quality**          | TypeScript in strict mode, ESLint, Prettier with Tailwind class sorting |

## ✅ Prerequisites

- [Bun](https://bun.sh) as the package manager
- [Node.js](https://nodejs.org) 24.11 or newer on the 24 line, or 26 and newer. Prisma 8 does not support 25
- A PostgreSQL 18 database, such as a free [Neon](https://neon.com) project

## 🚀 Getting Started

```bash
git clone https://github.com/MrSaikatS/humspace.git
cd humspace
bun install
cp .env.example .env
```

Fill in both connection strings in `.env`. The app uses the pooled one, and the Prisma CLI uses the direct one. Put a random value in `BETTER_AUTH_SECRET`, which you can create with `openssl rand -base64 32`. Then create the tables and your account, and start the app:

```bash
bun run migrate
bun run seed
bun run dev
```

Open [http://localhost:3000](http://localhost:3000) and log in. `seed` asks for an email and a password. If you forget the password, run `bun run seed` again to set a new one. This also logs out every device.

## 🗄️ Add a Model

1. Add a model to the end of `src/prisma/contract.prisma`:

   ```prisma
   model Note {
     id        Int      @id @default(autoincrement())
     text      String
     createdAt DateTime @default(now())
   }
   ```

2. Update the generated types, plan a migration, and apply it:

   ```bash
   bun run contract:emit
   bun run migration:plan --name add-note
   bun run migrate
   ```

3. Query it from a Server Component:

   ```tsx
   // src/app/notes/page.tsx
   import { db } from "@/prisma/db";
   import { connection } from "next/server";
   import { Suspense } from "react";

   const NoteList = async () => {
     await connection();
     const notes = await db.orm.public.Note.orderBy((note) =>
       note.id.desc(),
     ).all();

     return (
       <ul>
         {notes.map((note) => (
           <li key={note.id}>{note.text}</li>
         ))}
       </ul>
     );
   };

   const NotesPage = () => {
     return (
       <main>
         <Suspense fallback={<p>Loading notes…</p>}>
           <NoteList />
         </Suspense>
       </main>
     );
   };

   export default NotesPage;
   ```

Call `await verifySession()` from `@/lib/session` first in every page, query, and Server Action that needs a login. The redirect in `src/proxy.ts` only looks for a cookie and does not check it.

Do not leave out `await connection()`. It tells Next.js to run the query on every request. Without it, Next.js may run the query during the build and save the result in the page, so visitors would keep seeing old data.

Repeat step 2 after every change to the contract. Commit the `migrations` folder and the generated `contract.json` and `contract.d.ts` files.

## 📝 Forms, Toasts, and Environment Variables

- **Forms:** copy the pattern in [form-pattern.md](content/memory/form-pattern.md). Import shadcn components from `@/components/shadcnui`. Add more with `bunx shadcn add <name>`.
- **Toasts:** import `toast` from `@/components/shadcnui/toast` and call `toast.add({ title: "Saved" })`.
- **Environment variables:** add each one to `.env`, `.env.example`, and the schema in `src/lib/env`. Then read it from `serverEnv` or `clientEnv` instead of `process.env`.

## ⚙️ Scripts

| Script           | What it does                                              |
| ---------------- | --------------------------------------------------------- |
| `dev`            | Start the development server                              |
| `build`          | Build for production. Needs the variables, not a database |
| `start`          | Run the production build                                  |
| `check`          | Run `typecheck`, `lint`, and `format:check`               |
| `format`         | Format all files with Prettier                            |
| `release`        | Write the next version and its changelog, then push       |
| `contract:emit`  | Regenerate the types after changing the contract          |
| `migration:plan` | Write a migration for the change, named with `--name`     |
| `migrate`        | Apply pending migrations through `DATABASE_URL_UNPOOLED`  |
| `seed`           | Create the account, or set a new password for it          |
| `studio`         | Browse and edit your data at the URL it prints            |

## 📦 Releases

Merging a pull request from `development` into `main` makes a release.

1. On `development`, write the next version and its changelog. This needs Node.js 24.15 or newer on the 24 line, or 26 and newer.

   ```bash
   bun run release --dry-run
   bun run release
   ```

   [release-it](https://github.com/release-it/release-it) picks the version from the [conventional commits](https://www.conventionalcommits.org/) since the last release, updates `package.json` and `CHANGELOG.md`, then commits and pushes without asking.

2. Open a pull request from `development` to `main`.
3. Merge it with a merge commit. The [release workflow](.github/workflows/release.yml) then adds the tag and the GitHub release. Without a new version, it does nothing.

Nobody can push to `main` directly. Nothing is published to npm.

| Commit                                                                                          | Version change                            |
| ----------------------------------------------------------------------------------------------- | ----------------------------------------- |
| `feat`                                                                                          | `0.1.0` to `0.2.0`                        |
| `improve`, `fix`, `perf`, `refactor`, `docs`, `test`, `build`, `ci`, `style`, `chore`, `revert` | `0.1.0` to `0.1.1`                        |
| Any type with `!`, or a `BREAKING CHANGE` footer                                                | `0.1.0` to `0.2.0`, or `1.1.0` to `2.0.0` |

Every type in this table gets its own section in the changelog. Only the release commit itself is left out. A commit with any other type is not listed, so add new types to `.release-it.ts` first.

Version `1.0.0` is never released by accident. Run `bun run release major` when it is time.

## 📁 Project Structure

```text
content/memory/     Notes that coding agents share, indexed in AGENTS.md
src/app/            Pages and layouts
src/components/     Header, theme provider, and shadcn/ui components
migrations/         Database migrations, written by Prisma
src/lib/            Login, fonts, utilities, and environment variable schemas
src/prisma/         Data contract, generated types, database client, and seed script
prisma.config.ts    Prisma CLI settings
```

`AGENTS.md` holds the rules for coding agents, along with a shared project memory. Agents save decisions and preferences in `content/memory`.

## 🤝 Contributing

1. 🍴 Fork the repository
2. 🌿 Create a feature branch: `git checkout -b feat/amazing-feature`
3. 💻 Make your changes
4. 📝 Commit using [conventional commits](https://www.conventionalcommits.org/)
5. 🚀 Open a Pull Request

Check the [issues page](https://github.com/MrSaikatS/humspace/issues) for bugs or feature requests.

---

<p align="center">
  Made with ❤️ by <a href="https://github.com/MrSaikatS">Saikat Sardar</a>
  <br>
  🐛 Report Bug · 💡 Suggest Feature
</p>
