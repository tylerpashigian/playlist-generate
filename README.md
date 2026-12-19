# Encore

A TanStack Start app for generating playlists from recent Setlist.fm data,
scoring songs by confidence, and exporting saved playlists to linked streaming
providers. Spotify is the first supported provider.

## Routes

- `/` - public landing page
- `/auth` - app account sign-in and sign-up
- `/app` - core artist search, playlist generation, save, match, and export flow
- `/profile` - account summary, streaming connections, and saved playlists
- `/playlists/$playlistId` - saved playlist detail and Spotify export actions

API routes remain under `/api/trpc/$` and `/api/auth/$`.

## Workspace

- `apps/web` contains TanStack Start, Nitro, the router, API routes and Prisma.
- `packages/ui` contains the shared React components, theme and Storybook. Import public entry points such as `@encore/ui/button`. Keep router integrations in the web app.

Run workspace commands from the repository root. When switching from the single-app layout, move existing local environment files into `apps/web/` and reinstall dependencies. For a new checkout, copy `apps/web/.env.example` to `apps/web/.env.local` and fill in the provider credentials.

## Development

Use pnpm 12.4.2, pinned in `package.json` and shared with CI.

Dependencies must be at least 72 hours old before installation. Any reviewed
exceptions are limited to exact versions in `pnpm-workspace.yaml`.

```bash
pnpm install
pnpm dev
```

## Validation

```bash
pnpm typecheck
pnpm test
pnpm run build
pnpm run lint
pnpm run check
```

### Tests

Run `pnpm test` for unit and component tests across both packages, or scope the run with `pnpm test:web` or `pnpm test:ui`. Use `pnpm test:watch` during development. Vitest runs TypeScript tests in Node and TSX tests in jsdom without starting TanStack Start or requiring provider credentials.

With Docker running, use `pnpm test:integration` for the web app’s tRPC tests or `pnpm test:all` for both suites. Testcontainers starts a temporary PostgreSQL 16 database and applies the committed Prisma migrations. Tests call the router directly with explicit sessions and reset data between cases.

Pull requests run the build, quality checks (lint, typecheck and unit/component tests), and integration tests independently.

## Database

The database shortcuts load `apps/web/.env.local`. Use `pnpm prisma` for direct CLI access with exported environment variables.

```bash
pnpm db:generate
pnpm db:migrate
pnpm db:studio
```

Migration files should be generated only through Prisma commands.

## Storybook

Run the UI playground independently of TanStack Start.

```bash
pnpm storybook
pnpm build-storybook
```

## Deployment

Keep Vercel's project root at the repository root. The root build command uses Nitro's Vercel preset and copies the Build Output API files from the web package. Set `DATABASE_URL` in the build environment for Prisma generation. For local builds with a dotenv file, run `pnpm build:local`.
