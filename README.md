# Replere frontend

Next.js App Router, React, strict TypeScript, Tailwind CSS and TanStack Query.
The backend lives in a separate repository.

## Local development

Use npm with Node.js 22.13+ on the 22.x line, or Node.js 24 or newer.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). The root page is intentionally
blank. Start editing `src/app/page.tsx` to add content.

## Project layout

| Path | Responsibility |
| --- | --- |
| `src/app/` | App Router pages, layouts, metadata and global CSS |
| `src/features/` | Feature components and interaction state |
| `src/backend/` | Frontend request logic, response types, query keys and cache options |
| `src/providers/` | Shared React providers, including the TanStack Query client |

Use `@/` to import from `src/`. Keep pages as Server Components by default.
The root layout provides TanStack Query for Client Components.

## Checks and production preview

| Command | Purpose |
| --- | --- |
| `npm run lint` | Run ESLint with Next.js, TypeScript and React Hooks rules |
| `npm run typecheck` | Generate route types and run TypeScript without emitting files |
| `npm run build` | Create the optimized production build |
| `npm start` | Serve the production build locally after building |
