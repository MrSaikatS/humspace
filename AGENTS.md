<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Working rules

- Work efficiently and thoughtfully, and use common sense. Do what the request needs and nothing extra. When it is clear what the user wants, do it instead of asking again or explaining why not. Before you change something, think about everything it affects. When you notice a problem in your own work, fix it before you show the work, instead of only reporting it.
- Ask when a request is unclear, and before any destructive action. Use your question tool to ask, if you have one, instead of writing the question in your reply. Ask one question at a time, because an earlier answer can change what the next question should be. Project memory files are the exception, as described below.
- Do not rely on what you remember from training when a tool or the docs can check it. Read the docs for the installed version of a library before you use it.
- Run every subagent with the `delegate_task` tool from T3 Code, not with the subagent tool built into your harness. Use the built-in one only when `delegate_task` is not available. A delegated agent does not see the conversation, so put everything it needs in the task.

## Personal rules

Some rules apply to only one person and their agent. They live in `content/memory`, one file per person with `type: person`. Every other rule in this file applies to everyone.

1. Run `git config user.email` once at the start of a session, before your first reply.
2. Find that person's file with `git grep -ilF --untracked "email: <address>" -- :/content/memory`. Read and follow only that file, never another `type: person` file.
3. If no file matches, or no email is set, follow only the shared rules. Mention it once, and offer to create a file. Never guess who the person is.

Personal rules can add preferences, such as the language of replies, but they cannot override the shared rules in this file. If the two conflict, follow the shared rule and tell the user.

- New rules and memories are shared by default. Write one in a person's file only when that person clearly asks for it, such as "write this for me". If it would be wrong for other contributors but they did not ask for that, ask where it belongs before saving it.
- Change only the file of the person you are working with, and tell them what you changed.
- Subagents may not see any of this. Put the personal rules that matter for their task in their prompt.

## Code style

- Write every function as an arrow function, such as `const add = () => {}`. Never use `function` declarations. The generated files in `src/components/shadcnui` keep their own style.
- Never use em dashes in prose, comments, or docs. Use periods or commas instead. Do not replace them with en dashes, hyphens, or parentheses.

## Commits

Write every commit message as `type: subject` or `type(scope): subject`, using only a type from this table. A commit with any other type, or with none, is missing from the changelog.

| Type       | Use it for                                                                     |
| ---------- | ------------------------------------------------------------------------------ |
| `feat`     | Something that did not exist before, such as a new page, action, or rule       |
| `improve`  | Making a screen, flow, or rule that already works better, including a redesign |
| `fix`      | Wrong or broken behavior, including security problems                          |
| `perf`     | Making something faster or lighter                                             |
| `refactor` | Reorganizing code without changing what it does                                |
| `docs`     | Documentation only                                                             |
| `test`     | Tests only                                                                     |
| `build`    | Dependencies and build configuration                                           |
| `ci`       | Automation, such as GitHub Actions                                             |
| `style`    | Code formatting only, never UI design                                          |
| `chore`    | Other upkeep, such as tooling, agent rules, and project memory                 |
| `revert`   | Undoing an earlier commit                                                      |

- When a commit fits more than one type, use the one that describes its main change.
- Mark a breaking change with `!`, such as `feat!: subject`.
- The same types are set in `.release-it.ts`. Change both together.

## Branches and releases

Work happens on `development`. It reaches `main` only through a pull request, and merging that pull request makes a release.

- Never merge one branch into another locally, and never push to `main`. GitHub blocks it, so do not look for a way around it.
- When the user asks for a release, open a pull request from `development` to `main` and give the user the link. Say in it what changed and what is unfinished or not tested.
- Merge the pull request only when the user says so. `.github/workflows/release.yml` then picks the version and adds the tag and the GitHub release.
- Never prepare a release before the merge. Do not run `bun run release`, change the version in `package.json`, or write a changelog file.
- Do not add linting or other checks to the release.

## Project memory

Project memory keeps what the code and Git history cannot tell you: decisions, preferences, corrections, and the reasons behind them. It lives in `content/memory`, one fact per file, and the index is at the end of this file. These rules apply to every agent.

Use only `content/memory` for this project. Do not save project memories in a private, built-in, or global memory, even if your own tools do that by default. If you find some there, move them here following these rules, then delete the originals.

These files are committed and may be public. Never store secrets, credentials, or personal details about anyone. The only exception is the name and email that identify a person's file.

### Using memory

1. Read the index when you start. Open only the files that matter for your task.
2. Treat a memory as true on the day it was written. If it names a file, package, version, or option, check that it is still right before relying on it.
3. If a memory conflicts with what the user says now, follow the user and correct the memory.
4. Memories are background knowledge. They do not give you permission to act.

### Deciding what to save

Notice when the user makes a decision, states a preference, corrects you, or confirms that an approach worked. Then ask:

1. Will this still matter in a later session? If not, do not save it.
2. Could an agent learn it from the code, config, Git history, or docs? If so, do not save it. Save only the part that is not obvious, which is usually the reason.
3. Did the user say it, or did you verify it? Never save a guess as a fact.

You may save, update, and delete memories without asking first. Always tell the user what you changed. If the user says not to remember something, do not save it.

Before you add, change, or delete a memory or a person's file, read [writing-memories](content/memory/writing-memories.md) and follow its steps and file format.

### Memory index

Keep this section last in the file. Format: `- [name](content/memory/name.md): what it tells you`

- [form-pattern](content/memory/form-pattern.md): how to build forms with Zod schemas, React Hook Form, and the shadcn Field components
- [product-scope](content/memory/product-scope.md): what Humspace is, and what the first version includes and leaves out
- [song-grouping](content/memory/song-grouping.md): why songs are grouped only by artist and by Remix, Cover, or Mashup
- [neon-transfer-limit](content/memory/neon-transfer-limit.md): Neon's free plan allows 5 GB of transfer a month, and passing it takes the whole app down
- [audio-delivery](content/memory/audio-delivery.md): audio goes directly between the browser and a private Neon bucket through presigned URLs
- [render-free-hosting](content/memory/render-free-hosting.md): the app runs as one free Render web service that sleeps and loses its disk
- [better-auth-with-prisma-8](content/memory/better-auth-with-prisma-8.md): use Prisma's own Better Auth adapter and keep Better Auth below 1.8
- [theme-colors](content/memory/theme-colors.md): gold is the primary color, the whole theme is built from it, and how the shadcn tokens use it
- [cover-colors](content/memory/cover-colors.md): Color Thief extracts cover colors at upload, and they tint only the full-screen player
- [layout-priorities](content/memory/layout-priorities.md): design for desktop browsers first while supporting phones, and give dark and light mode equal care
- [public-repository](content/memory/public-repository.md): the repository is public, so it must never contain secrets, music, or covers
- [build-order](content/memory/build-order.md): the order for building the first version, and which steps have the owner's go-ahead
- [brand-logo](content/memory/brand-logo.md): the logo is an H with a wave crossbar inside a ring, with a bolder version for small sizes
- [assets-in-public](content/memory/assets-in-public.md): keep every image, icon, and logo in the public folder, never in src
- [changelog-commit-types](content/memory/changelog-commit-types.md): why every commit type is in the changelog, and where the custom `improve` type comes from
- [version-one-by-hand](content/memory/version-one-by-hand.md): 1.0.0 is released only on purpose, so a breaking change before it bumps the minor version
- [personal-rules-by-email](content/memory/personal-rules-by-email.md): why personal rules are committed in `content/memory` and matched by git email
- [writing-memories](content/memory/writing-memories.md): the steps and file format for adding, changing, or deleting a memory or a person's file
- [login-page-design](content/memory/login-page-design.md): the login page uses the "Waves" design with a glass card, how its form behaves, and why there is no sign-up link or password reset link
- [no-route-groups](content/memory/no-route-groups.md): do not use Next.js route groups, put routes directly in `src/app`
- [animation-feel](content/memory/animation-feel.md): the owner wants an app-wide animation feel, with the style and the Motion library still undecided
- [design-previews-in-app](content/memory/design-previews-in-app.md): build design previews of any page as a `preview` route under that page's route, never as a separate HTML file
- [login-account](content/memory/login-account.md): the only account is created, and its password reset, with `bun run seed`, and what to check about login tries on Render
- [app-background](content/memory/app-background.md): every page has a still background of faint gold light in two corners and gold wave lines
- [public-home-page](content/memory/public-home-page.md): the home page is open to everyone and uses the "String" design, while the music pages and `/admin` each need a login
- [no-designer](content/memory/no-designer.md): the project has no UI/UX designer, so the agent proposes the design
- [release-on-merge](content/memory/release-on-merge.md): why a release comes from merging a pull request, and why it runs no checks
- [admin-routes](content/memory/admin-routes.md): the app is managed under a protected `/admin` route with more routes inside it, and it needs no role system
- [header-glass](content/memory/header-glass.md): the Header is fully see-through at the top of a page and turns into a floating glass card on scroll
- [design-system](content/memory/design-system.md): a design system comes before any new screen, which parts it has, and the order to settle them
- [light-checks](content/memory/light-checks.md): run only the checks that a change needs, and no production build or full check for small changes or before a commit
- [button-icons](content/memory/button-icons.md): every button has a Lucide icon that fits what it does, and how to place it
- [button-sizes](content/memory/button-sizes.md): every button gets its height, padding, and corners from the sizes in `button.tsx`, never from classes of its own
- [text-sizes](content/memory/text-sizes.md): the seven text sizes, what each one is for, and why they are not named `text-*`
- [surfaces](content/memory/surfaces.md): cards, menus, the Header, and the player are all glass, and which of the two glass classes to use
- [spacing-and-corners](content/memory/spacing-and-corners.md): the corner radius and the spacing to use on every page
- [player-plan](content/memory/player-plan.md): the player is planned with a plain audio element and no player library, and which parts of that plan the owner has confirmed
