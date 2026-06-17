# FinanceOS

Production-grade personal finance application — monorepo foundation.

## Prerequisites

- **Java 21**
- **Node.js 20+**
- **pnpm**
- **Maven 3.9+**
- **Docker & Docker Compose** (optional, for full-stack local run)
- **PostgreSQL 16** (for local backend dev without Docker)

## Project Structure

```
finance-os/
├── apps/web/          # React 19 + Vite frontend
├── services/api/      # Spring Boot 3.5 backend
├── docs/              # Product & technical documentation
├── docker/            # Dockerfiles and compose stack
└── .github/           # CI placeholder (future)
```

## Quick Start

### Backend (local)

```bash
# Start PostgreSQL (or use Docker Compose postgres service only)
cd services/api
./mvnw spring-boot:run -Dspring-boot.run.profiles=dev
```

On Windows:

```powershell
cd services\api
.\mvnw.cmd spring-boot:run -Dspring-boot.run.profiles=dev
```

API: http://localhost:8080/api/v1/health  
Swagger (dev): http://localhost:8080/swagger-ui.html

### Frontend (local)

```bash
cd apps/web
cp .env.example .env   # Windows: copy .env.example .env
pnpm install
pnpm dev
```

App: http://localhost:5173

### Full Stack (Docker)

```bash
docker compose -f docker/docker-compose.yml up --build
```

- Web: http://localhost:3000
- API: http://localhost:8080
- PostgreSQL: localhost:5432

## Documentation

- [Project Overview](PROJECT.md)
- [Agent Instructions](AGENTS.md)
- [Current Tasks](TASKS.md)
- [PRD](docs/PRD.md)
- [Architecture](docs/Architecture.md)
- [Roadmap](docs/Roadmap.md)
- [Database](docs/Database.md)
- [API](docs/API.md)

## Tech Stack

| Layer    | Technologies |
|----------|-------------|
| Frontend | React 19, TypeScript, Vite, Tailwind CSS v4, shadcn/ui, TanStack Router & Query |
| Backend  | Java 21, Spring Boot 3.5, Spring Security, JWT, PostgreSQL, Flyway, MapStruct |
| DevOps   | Docker, Docker Compose |

## License

Private — all rights reserved.
