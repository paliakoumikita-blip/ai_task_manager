<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->

# Frontend guidelines

## Collaboration

- Respond in Russian. Assume strong React and TypeScript experience.
- The developer writes the application independently. Default to reviews,
  design guidance and trade-offs. Implement only explicitly requested changes.
- Stage 00 covers a Next.js task tracker with server-side mock data. Defer
  FastAPI, auth, GitHub and AI until their respective learning stages.
- Consult `../docs/stage-00.md` for UX and scope, `../docs/forma.html` for
  visuals and `../docs/stage-00-next.md` for technical context. The prototype
  includes future features and uses browser storage only for demonstration.
- Follow the installed Next.js docs and current next.config.ts where the
  technical notes differ. Cache Components and Partial Prefetching are enabled.

## Architecture

Use feature-based modules alongside the existing root app directory.
The alias `@/` resolves to the frontend root. These boundaries describe where
new code belongs. Create folders and routes only when implementing a requested
feature. Do not scaffold placeholders.

- `app/` owns routes, layouts, loading and error boundaries, URL parsing
  and composition. Keep route-specific helpers near their route.
- `modules/` owns product features. Group by domain (projects, tasks, members).
  Keep board, list, filters, comments and criteria together in tasks. Colocate
  UI, domain types, validation and server queries/actions with their feature.
  Keep cross-module imports explicit and acyclic.
- `shared/` holds domain-independent UI, hooks, configuration and utilities.
  Keep shared code independent of routes, modules and server infrastructure.
- `server/` owns server infrastructure, initially mock storage and later the
  FastAPI HTTP client. Keep it independent of feature modules and UI.
  Access storage through module server operations. Keep mutable snapshots
  outside public and Git.

## Data and rendering

- Prefer Server Components for initial reads. Use small client boundaries for
  interactive controls. Mark private data access modules with `server-only`.
- Read directly from the server data layer. Use Server Actions for mutations,
  validate input and project membership of referenced records on the server.
  Add Route Handlers only when an HTTP endpoint is required.
- Place uncached reads behind appropriate Suspense or loading boundaries.
  Cache mutable data only with a defined scope and invalidation strategy.
- Keep project, task, filters and view in the URL. Keep drafts and transient
  UI state local. Avoid duplicating server data in global client state.
- Account for loading, empty, pending and error states, keyboard navigation
  and focus. Define rollback behavior for optimistic changes.

## Conventions and verification

- Use strict TypeScript, type-only imports and unknown for unvalidated input.
  Narrow indexed reads and optional values. Avoid unchecked assertions.
- Use kebab-case files and directories except framework conventions,
  PascalCase components and types, camelCase functions and variables.
  Prefer named exports outside Next.js special files. Use `@/` across
  modules and relative paths locally. Avoid mixed client/server barrels.
- Follow existing Tailwind conventions. Explain why any new dependency is needed.
- Use npm from frontend. Run `npm run check` for ESLint and route-aware type
  checks. Use `npm run lint:fix` for intentional fixes. Verify routing,
  rendering and Next.js configuration changes with `npm run build`.
