# FinanceOS — Product Requirements Document

## Vision

FinanceOS is a production-grade personal finance application that helps individuals track, understand, and optimize their financial health through a modern, intuitive interface.

## Target Users

- Individuals managing personal finances
- Users who want a self-hosted or cloud-deployable finance platform
- Tech-savvy users who value clean UX and data ownership

## Epic 1 Scope (Foundation)

This epic establishes the technical foundation only. No business features are implemented.

### In Scope

- Monorepo structure (`apps/`, `services/`, `docs/`, `docker/`)
- React 19 frontend with dashboard shell
- Spring Boot 3.5 backend with health endpoint
- JWT infrastructure (structure only, no auth logic)
- PostgreSQL + Flyway baseline migration
- Docker Compose full-stack deployment
- Documentation (PRD, Architecture, Roadmap, Database, API)

### Out of Scope (Epic 2+)

- User registration and login
- Account and transaction management
- Budgeting and reporting
- Bank integrations
- Mobile applications

## Success Criteria

- Frontend compiles and runs with dashboard shell
- Backend compiles and exposes `/api/v1/health`
- Docker Compose starts all services successfully
- Code follows SOLID principles and feature-first architecture
