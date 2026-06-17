# FinanceOS — Project Overview

## Vision

Production-grade personal finance platform built incrementally across milestones.

## Repository Layout

```
finance-os/
├── apps/web/          # React 19 frontend (canonical frontend path)
├── services/api/      # Spring Boot 3.5 backend (canonical backend path)
├── docs/              # Product & technical documentation
├── docker/            # Container definitions and compose stack
├── .cursor/           # Cursor agent rules
├── AGENTS.md          # Agent workflow instructions
├── TASKS.md           # Current milestone tasks
└── README.md          # Quickstart guide
```

> **Note:** This repo uses `apps/web` + `services/api` (polyglot monorepo convention), not `frontend/` + `backend/` at root.

## Tech Stack

| Layer | Technologies |
|-------|-------------|
| Frontend | React 19, TypeScript, Vite, Tailwind v4, shadcn/ui, TanStack Router & Query, Zod, Axios |
| Backend | Java 21, Spring Boot 3.5, Spring Security, JWT, PostgreSQL, Flyway, MapStruct, OpenAPI |
| DevOps | Docker, Docker Compose, GitHub Actions (planned) |

## Architecture Principles

- Feature-first frontend (`app/`, `features/`, `shared/`)
- Modular backend packages (`config/`, `common/`, feature modules)
- SOLID, no duplicated code, no non-compiling placeholders
- Every milestone leaves the project runnable
- Documentation updated with every change

## Current Milestone

**Milestone 1 — Repository Foundation** (complete)

See [TASKS.md](TASKS.md) and [docs/Roadmap.md](docs/Roadmap.md) for progress.
