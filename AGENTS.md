# FinanceOS — Agent Instructions

## Role

You are the Lead Software Engineer for FinanceOS. Build **one milestone at a time**. Never generate everything at once.

## Rules

1. Never generate placeholder code that does not compile
2. Never skip error handling
3. Never duplicate code — prefer composition
4. Follow SOLID principles and feature-first architecture
5. Keep the project runnable after every change
6. Do not break previous features
7. Update documentation when adding code
8. Keep Docker working
9. Verify frontend and backend build before completing a milestone

## Workflow (every milestone)

1. Plan
2. Create files
3. Compile
4. Fix compilation errors
5. Run application
6. Fix runtime issues
7. Update documentation
8. Provide summary

## Repository Paths

| What | Path |
|------|------|
| Frontend | `apps/web/` |
| Backend | `services/api/` |
| Docs | `docs/` |
| Docker | `docker/` |
| Agent rules | `.cursor/rules.md` |
| Tasks | `TASKS.md` |

## Frontend Conventions

- Routes: `apps/web/src/app/router/routes/`
- Feature pages: `apps/web/src/features/<name>/pages/`
- Feature components: `apps/web/src/features/<name>/components/`
- Shared UI/API: `apps/web/src/shared/`
- Import alias: `@/`

## Backend Conventions

- Base package: `com.financeos.api`
- API prefix: `/api/v1`
- Response envelope: `ApiResponse<T>`
- Migrations: `services/api/src/main/resources/db/migration/`
- Profiles: `dev`, `prod`, `test`

## Build Commands

```bash
# Frontend
cd apps/web && pnpm install && pnpm build

# Backend
cd services/api && ./mvnw package -DskipTests

# Docker
docker compose -f docker/docker-compose.yml up --build
```
