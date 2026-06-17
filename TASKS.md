# FinanceOS — Current Tasks

## Milestone 1: Repository Foundation

### Completed

- [x] Monorepo structure (`apps/web`, `services/api`, `docs/`, `docker/`)
- [x] React 19 frontend with Vite, Tailwind v4, shadcn/ui
- [x] TanStack Router, TanStack Query, Axios client
- [x] Theme system (dark/light)
- [x] Dashboard shell (sidebar, topbar, stat cards, charts)
- [x] Authentication layout shell
- [x] Spring Boot 3.5 backend with health endpoint
- [x] JWT infrastructure (structure only)
- [x] Flyway baseline migration
- [x] Docker Compose stack (Postgres, API, Web)
- [x] Documentation (PRD, Architecture, Roadmap, Database, API)
- [x] Agent scaffolding (AGENTS.md, PROJECT.md, .cursor/rules.md)
- [x] CORS configuration for local dev
- [x] API health check wired to dashboard
- [x] P0 code quality fixes from repository review

### Milestone 2: Authentication (next)

- [ ] User entity and Flyway migration
- [ ] Registration and login API endpoints
- [ ] JWT token issuance and SecurityContext population
- [ ] Protected routes (frontend + backend)
- [ ] Auth forms with React Hook Form + Zod
- [ ] Integration tests
