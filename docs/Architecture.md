# FinanceOS — Architecture

## Overview

FinanceOS is a monorepo containing a React frontend and Spring Boot backend, designed for scalability and maintainability.

```
┌─────────────┐     REST/JSON     ┌─────────────┐     JDBC      ┌────────────┐
│  apps/web   │ ────────────────► │ services/api│ ────────────► │ PostgreSQL │
│  (React 19) │                   │ (Spring Boot)│               │            │
└─────────────┘                   └─────────────┘               └────────────┘
```

## Repository Structure

| Directory | Purpose |
|-----------|---------|
| `apps/web` | React 19 + Vite frontend |
| `services/api` | Spring Boot 3.5 REST API |
| `docs/` | Product and technical documentation |
| `docker/` | Container definitions and compose stack |
| `.cursor/` | Cursor agent rules |
| Root docs | `AGENTS.md`, `PROJECT.md`, `TASKS.md` |

## Frontend Architecture

### Feature-First Layout

```
src/
├── app/           # Application shell (providers, router, entry)
├── features/      # Feature modules (dashboard, auth, ...)
└── shared/        # Reusable components, hooks, API client
```

### Key Patterns

- **Routing:** TanStack Router with file-based route generation
- **Server State:** TanStack Query — dashboard calls `GET /api/v1/health` via `useHealth()`
- **Styling:** Tailwind CSS v4 + shadcn/ui components
- **Theme:** next-themes with CSS variable-based dark/light mode
- **Pages:** Feature pages in `features/<name>/pages/`; route files are thin wrappers

## Backend Architecture

### Package Structure

```
com.financeos.api
├── config/        # Security, CORS, OpenAPI, JPA auditing, AuditorAware
├── common/        # Base entities, DTOs, exceptions, mappers
├── security/jwt/  # JWT infrastructure (Milestone 2: auth logic)
└── health/        # Health check endpoint
```

### Key Patterns

- **API Versioning:** `/api/v1` prefix on all endpoints
- **Response Envelope:** `ApiResponse<T>` wrapper for consistent responses
- **Exception Handling:** `@RestControllerAdvice` with `ErrorCode` enum
- **Persistence:** JPA with UUID primary keys and audit fields
- **Migrations:** Flyway owns schema; Hibernate `ddl-auto: validate`
- **CORS:** Allowed origins `localhost:5173` and `localhost:3000` for local dev
- **Auditing:** `AuditorAwareImpl` defaults to `"system"` until auth is implemented

## Security Roadmap

| Milestone | Capability |
|-----------|-----------|
| 1 (current) | JWT classes, CORS, SecurityFilterChain skeleton, all routes open |
| 2 | User entity, registration, login, token issuance |
| 3 | Protected routes, role-based access |

## Deployment

- **Local dev:** Frontend on `:5173`, API on `:8080`, Postgres on `:5432`
- **Docker:** `docker compose -f docker/docker-compose.yml up --build`
  - Web: `:3000`, API: `:8080`, Postgres: `:5432`
