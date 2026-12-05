# Pendo

Pendo is an interactive AI digital personality designed for natural,
voice-first conversations and live audience interaction.

## Project structure

- `apps/web` - Pendo browser application
- `apps/api` - Backend API
- `packages/shared` - Shared types and contracts
- `docs` - Product and engineering documentation
- `infrastructure` - Local and deployment infrastructure
- `tests` - Cross-application tests

## Technology

- Bun workspaces
- Turborepo
- TypeScript
- Next.js
- Fastify
- PostgreSQL

## Development

Install dependencies:

```bash
bun install
```

Run applications:

```bash
bun run dev
```

Run checks:

```bash
bun run typecheck
bun run test
bun run build
```

## Project principles

- Pendo is the first flagship personality.
- Amani is outside the initial Alpha scope.
- Application logic and personality configuration remain separate.
- Secrets must never be committed to source control.
