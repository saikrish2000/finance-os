# FinanceOS — Database

## Technology

- **Engine:** PostgreSQL 16
- **Migration Tool:** Flyway
- **ORM:** Spring Data JPA with Hibernate

## Conventions

| Convention | Value |
|-----------|-------|
| Primary Key | UUID (`GenerationType.UUID`) |
| Timestamps | `created_at`, `updated_at` (UTC, `Instant`) |
| Audit Fields | `created_by`, `updated_by` (on `AuditableEntity`) |
| Naming | snake_case for columns, PascalCase for entities |
| Schema Ownership | Flyway migrations only; Hibernate validates |

## Base Entity Hierarchy

```
BaseEntity
├── id: UUID
├── createdAt: Instant
└── updatedAt: Instant

AuditableEntity extends BaseEntity
├── createdBy: String
└── updatedBy: String
```

## Migrations

| Version | File | Description |
|---------|------|-------------|
| V1 | `V1__baseline.sql` | Enable `uuid-ossp` extension |

## Future Schema (Epic 2+)

```
users
├── id (UUID, PK)
├── email (unique)
├── password_hash
├── created_at, updated_at

accounts
├── id (UUID, PK)
├── user_id (FK → users)
├── name, type, balance, currency
├── created_at, updated_at

transactions
├── id (UUID, PK)
├── account_id (FK → accounts)
├── amount, type, category, description, date
├── created_at, updated_at

categories
├── id (UUID, PK)
├── user_id (FK → users)
├── name, icon, color
```

## Local Development

```bash
# Using Docker Compose (postgres service only)
docker compose -f docker/docker-compose.yml up postgres -d

# Connection details
Host: localhost
Port: 5432
Database: financeos
User: financeos
Password: financeos
```
