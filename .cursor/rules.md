# FinanceOS Cursor Rules

## Project

FinanceOS is a personal finance platform. Monorepo at `apps/web` (frontend) and `services/api` (backend).

## Code Standards

- TypeScript strict mode; no `any` unless unavoidable
- Java 21, Spring Boot 3.5+, Lombok + MapStruct where appropriate
- Feature-first frontend: `app/` → `features/` → `shared/` (one-way imports)
- No placeholder code that does not compile
- No duplicated logic — extract shared components/helpers
- Every API response uses `ApiResponse<T>` envelope

## Frontend

- Pages live in `features/<name>/pages/`, not in route files
- Route files only wire routes to feature pages/layouts
- Use `@/` path alias for all internal imports
- shadcn/ui components in `shared/components/ui/`
- Environment variables validated with Zod in `shared/config/env.ts`

## Backend

- Controllers under feature packages or top-level for cross-cutting (health)
- Flyway owns schema; Hibernate `ddl-auto: validate`
- JWT filter must populate SecurityContext when auth is implemented
- CORS configured for local dev origins
- Secrets via environment variables in prod — no hardcoded defaults

## Before Completing Work

1. `pnpm build` in `apps/web`
2. `./mvnw package -DskipTests` in `services/api`
3. Update relevant docs in `docs/` or root markdown files
4. Ensure Docker paths still correct if structure changed
