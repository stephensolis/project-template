This is a simple monorepo template for a web application with a Python backend and a React frontend. Before starting, replace this paragraph with a brief description of the actual project.

## Repository

- `backend/`: the Python/FastAPI REST backend.
- `frontend/`: the React frontend.
- `scripts/`: dev scripts.

## Commands

From the root:

- `scripts/start`: start everything locally (this command should also reset the local database with demo data, when implemented).
- `scripts/test`: lint and test the frontend and backend (does not run E2E tests).

From `backend/`: `uv run poe static-checks` (ruff + pyrefly), `uv run poe test` (pytest). Auto-fix: `uv run poe format`, `uv run poe lint-fix`. Tests that use the database start PostgreSQL with Docker.

From `frontend/`: `yarn lint` (ESLint + tsc), `yarn test` (Vitest), `yarn test-e2e` (E2E tests, needs `scripts/start` running).

## Backend

As you develop the application, fill in this section with helpful information about backend development.

## Frontend

As you develop the application, fill in this section with helpful information about frontend development.

## Git

- Commit messages are a single imperative subject line, with no type prefix, ticket reference, body or trailers: `Make textareas grow with their content`.
- Always prefer rebasing in your local branch over merge commits.

## Before you finish

- Run `uv run poe static-checks` and `uv run poe test` in the backend if changed, `yarn lint` and `yarn test` in the frontend if changed, and run the E2E tests when a change affects user-facing flows.
