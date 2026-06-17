# FinanceOS — Roadmap

## Epic 1: Foundation (Current)

- [x] Monorepo scaffolding
- [x] React 19 frontend with dashboard shell
- [x] Spring Boot 3.5 backend with health endpoint
- [x] JWT infrastructure (structure only)
- [x] PostgreSQL + Flyway baseline
- [x] Docker Compose stack
- [x] Documentation

## Epic 2: Authentication

- User registration and login API
- JWT token issuance and validation
- Protected routes (frontend + backend)
- Auth forms with React Hook Form + Zod
- Refresh token strategy

## Epic 3: Accounts

- Account entity and CRUD API
- Account types (checking, savings, credit, investment)
- Account list and detail views
- Account balance tracking

## Epic 4: Transactions

- Transaction entity and CRUD API
- Income and expense categorization
- Transaction list with filtering and pagination
- Manual transaction entry

## Epic 5: Budgets

- Budget entity and CRUD API
- Monthly budget allocation by category
- Budget vs actual comparison
- Budget alerts and notifications

## Epic 6: Reports & Analytics

- Cash flow reports
- Spending breakdown by category
- Trend analysis with Recharts
- Export to CSV/PDF

## Epic 7: CI/CD & Production

- GitHub Actions CI workflows
- Production deployment configuration
- Monitoring and logging
- Performance optimization
