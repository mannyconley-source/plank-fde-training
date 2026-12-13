# AGENTS.md

## Project

Training app for Plank's AI FDE course. Next.js (App Router) with TypeScript,
Tailwind CSS v4 and shadcn/ui, managed with pnpm. CI runs `pnpm check` on every
push to `main` and on every pull request; a change is done only when it passes.

## Commands

| Command                             | What it does                                                 |
| ----------------------------------- | ------------------------------------------------------------ |
| `pnpm install`                      | Install dependencies                                         |
| `pnpm dev`                          | Start the dev server at http://localhost:3000                |
| `pnpm check`                        | ESLint, Prettier check, type generation, `tsc`, `next build` |
| `pnpm format`                       | Fix formatting with Prettier                                 |
| `pnpm dlx shadcn@latest add <name>` | Add a shadcn/ui component                                    |

Run `pnpm check` before every commit.

## Conventions

**Where files go**

- `src/app/` — routes only: `page.tsx`, `layout.tsx`, `route.ts`, and files
  used by one route alone.
- `src/components/ui/` — shadcn/ui components. Add them with the shadcn CLI;
  don't write them by hand.
- `src/components/` — the app's own shared components.
- `src/lib/` — shared logic and helpers with no UI.
- Use the `@/` import alias, not long relative paths.

**Server Components by default**
A Server Component renders on the server and sends no JavaScript to the
browser. Every component is one unless it needs state, effects, event handlers
or browser APIs. Only then add `"use client"`, and put it on the smallest
component that needs it, not on a page or layout. Fetch data in Server
Components.

**One module reads **`process.env`
`src/lib/config.ts` is the only file that reads `process.env`. It checks that
each variable is present and exports typed values; everything else imports
from it. Secrets never go in variables prefixed `NEXT_PUBLIC_`, because those
are sent to the browser.

**Every change**

- Keeps `pnpm check` passing.
- Stays small and focused: one concern per commit.
