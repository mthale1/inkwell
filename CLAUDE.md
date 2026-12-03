# Inkwell — instructions for Claude

Inkwell is a blogging app built in CS 415. Users register, log in,
publish posts, and read a feed of published posts.

## Layout

- `server/` is an Express 5 API on Node 22 with ES modules, Prisma 7,
  and PostgreSQL. The layers are routes → services → repositories.
  Only `server/src/repositories/` and `server/src/db/client.js` may use Prisma.
- `client/` uses React 19, Vite, and Tailwind. Use relative `/api/...`
  paths. Vite proxies them to the server during development.
- `e2e/` contains Playwright tests that run against the real server and client.

## Commands

- Server: From `server/`, run `npm test` with the test database configured
  in `server/.env.test`. For coverage, run `npm test -- --coverage`.
  Never run plain `npx jest`.
- Client: From `client/`, run `npx vitest run`, `npx eslint .`,
  and `npm run build`.
- End-to-end: From the repository root, run
  `npx playwright test --project=chromium`. It starts the server and client.

## Rules

- Get the author's identity from `req.user.id`, which `requireAuth` sets
  from the verified token. Never trust identity from the request body.
- Use `toPublicUser()` from `server/src/dto/user.dto.js` for user data
  returned to the client. Never return a raw database row.
- Add tests that would fail without each change.
- Fix the cause of failures without weakening tests, CI jobs, lint rules,
  or rate limits.
- Keep secrets out of repository files. Never commit `.env` files.
- Work on a branch and open a pull request against protected `main`.
  Follow the Conventional Commit types in `docs/process/SCM-POLICY.md`:
  `feat`, `fix`, `test`, `docs`, `refactor`, `chore`, and `security`.