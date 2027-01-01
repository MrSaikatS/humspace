<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://img.shields.io/badge/nextjs--starter--fullstack--node-0a0a0a?style=for-the-badge&logo=next.js&logoColor=white">
    <img alt="nextjs-starter-fullstack-node" src="https://img.shields.io/badge/nextjs--starter--fullstack--node-ffffff?style=for-the-badge&logo=next.js&logoColor=black">
  </picture>
</p>

<p align="center">
  <a href="https://github.com/MrSaikatS/nextjs-starter-fullstack-node/stargazers">
    <img src="https://img.shields.io/github/stars/MrSaikatS/nextjs-starter-fullstack-node?style=for-the-badge&logo=github&color=gold" alt="GitHub Stars">
  </a>
  <a href="https://github.com/MrSaikatS/nextjs-starter-fullstack-node/issues">
    <img src="https://img.shields.io/github/issues/MrSaikatS/nextjs-starter-fullstack-node?style=for-the-badge&logo=github" alt="GitHub Issues">
  </a>
  <a href="https://github.com/MrSaikatS/nextjs-starter-fullstack-node/blob/main/LICENSE">
    <img src="https://img.shields.io/github/license/MrSaikatS/nextjs-starter-fullstack-node?style=for-the-badge&logo=github" alt="License">
  </a>
</p>

<p align="center">
  ⭐ If you find this project useful, consider giving it a star. It helps others discover it!
</p>

<p align="center">A blank canvas for fullstack Next.js apps. The database, forms, theming, and tooling are set up, and there is no example content to delete.</p>

---

## 🧰 What's Inside

| Feature                   | Description                                                             |
| ------------------------- | ----------------------------------------------------------------------- |
| **Next.js 16**            | App Router, React 19, Cache Components, React Compiler                  |
| **Prisma 8 + PostgreSQL** | Typed queries and migrations, on Neon Postgres 18                       |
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
git clone https://github.com/MrSaikatS/nextjs-starter-fullstack-node.git
cd nextjs-starter-fullstack-node
bun install
cp .env.example .env
```

Fill in both connection strings in `.env`. The app uses the pooled one, and the Prisma CLI uses the direct one. Then start the app:

```bash
bun run dev
```

Open [http://localhost:3000](http://localhost:3000). There are no tables yet, so there is nothing to migrate until you add your first model.

## 🗄️ Add Your First Model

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

Do not leave out `await connection()`. It tells Next.js to run the query on every request. Without it, Next.js may run the query during the build and save the result in the page, so visitors would keep seeing old data.

Repeat step 2 after every change to the contract. Commit the `migrations` folder and the generated `contract.json` and `contract.d.ts` files.

## 📝 Forms, Toasts, and Environment Variables

- **Forms:** copy the pattern in [form-pattern.md](content/memory/form-pattern.md). Import shadcn components from `@/components/shadcnui`. Add more with `bunx shadcn add <name>`.
- **Toasts:** import `toast` from `@/components/shadcnui/toast` and call `toast.add({ title: "Saved" })`.
- **Environment variables:** add each one to `.env`, `.env.example`, and the schema in `src/lib/env`. Then read it from `serverEnv` or `clientEnv` instead of `process.env`.

## ⚙️ Scripts

| Script           | What it does                                               |
| ---------------- | ---------------------------------------------------------- |
| `dev`            | Start the development server                               |
| `build`          | Build for production. Needs `DATABASE_URL`, not a database |
| `start`          | Run the production build                                   |
| `check`          | Run `typecheck`, `lint`, and `format:check`                |
| `format`         | Format all files with Prettier                             |
| `release`        | Bump the version, update the changelog, tag, and publish   |
| `contract:emit`  | Regenerate the types after changing the contract           |
| `migration:plan` | Write a migration for the change, named with `--name`      |
| `migrate`        | Apply pending migrations through `DATABASE_URL_UNPOOLED`   |
| `studio`         | Browse and edit your data at the URL it prints             |

## 📦 Releases

[release-it](https://github.com/release-it/release-it) makes releases from the `main` branch. It needs Node.js 24.15 or newer on the 24 line, or 26 and newer.

```bash
git switch main
git pull
bun run release --dry-run
bun run release
```

It runs `check`, picks the next version from the [conventional commits](https://www.conventionalcommits.org/) since the last release, and updates `package.json` and `CHANGELOG.md`. Then it asks before it commits, tags, pushes, and creates the GitHub release. Nothing is published to npm.

| Commit                                                                                          | Version change                            |
| ----------------------------------------------------------------------------------------------- | ----------------------------------------- |
| `feat`                                                                                          | `0.1.0` to `0.2.0`                        |
| `improve`, `fix`, `perf`, `refactor`, `docs`, `test`, `build`, `ci`, `style`, `chore`, `revert` | `0.1.0` to `0.1.1`                        |
| Any type with `!`, or a `BREAKING CHANGE` footer                                                | `0.1.0` to `0.2.0`, or `1.1.0` to `2.0.0` |

Every type in this table gets its own section in the changelog. Only the release commit itself is left out. A commit with any other type is not listed, so add new types to `.release-it.ts` first.

Version `1.0.0` is never released by accident. Run `bun run release major` when it is time.

Without a `GITHUB_TOKEN` environment variable, the GitHub release form opens in the browser with everything filled in. Afterwards, merge `main` back into `development` so that both have the new version.

## 📁 Project Structure

```text
content/memory/     Notes that coding agents share, indexed in AGENTS.md
src/app/            Pages and layouts
src/components/     Header, theme provider, and shadcn/ui components
src/lib/            Fonts, utilities, and environment variable schemas
src/prisma/         Data contract, generated types, and database client
prisma.config.ts    Prisma CLI settings
```

`AGENTS.md` holds the rules for coding agents, along with a shared project memory. Agents save decisions and preferences in `content/memory`.

## 🤝 Contributing

1. 🍴 Fork the repository
2. 🌿 Create a feature branch: `git checkout -b feat/amazing-feature`
3. 💻 Make your changes
4. 📝 Commit using [conventional commits](https://www.conventionalcommits.org/)
5. 🚀 Open a Pull Request

Check the [issues page](https://github.com/MrSaikatS/nextjs-starter-fullstack-node/issues) for bugs or feature requests.

---

<p align="center">
  Made with ❤️ by <a href="https://github.com/MrSaikatS">Saikat Sardar</a>
  <br>
  🐛 Report Bug · 💡 Suggest Feature
</p>
