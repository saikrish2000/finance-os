# FinanceOS — API Reference

## Base URL

| Environment | URL |
|-------------|-----|
| Local dev | `http://localhost:8080` |
| Docker | `http://localhost:8080` |

All API endpoints are prefixed with `/api/v1`.

## Response Envelope

All endpoints return a consistent `ApiResponse<T>` wrapper:

```json
{
  "success": true,
  "message": "OK",
  "data": { },
  "timestamp": "2026-06-17T12:00:00Z"
}
```

### Error Response

```json
{
  "success": false,
  "message": "Validation failed",
  "data": {
    "email": "must be a valid email address"
  },
  "timestamp": "2026-06-17T12:00:00Z"
}
```

## Endpoints

### Health Check

```
GET /api/v1/health
```

**Response (200):**

```json
{
  "success": true,
  "message": "OK",
  "data": {
    "status": "UP",
    "service": "financeos-api"
  },
  "timestamp": "2026-06-17T12:00:00Z"
}
```

### Actuator Health

```
GET /actuator/health
```

Standard Spring Boot Actuator health endpoint.

## Authentication (Epic 2 — Planned)

JWT Bearer token authentication will be added in Epic 2:

```
Authorization: Bearer <token>
```

The JWT infrastructure is in place (`JwtTokenProvider`, `JwtAuthenticationFilter`) but authentication logic is not yet implemented.

## Swagger / OpenAPI

Available in **dev profile** only:

- Swagger UI: `http://localhost:8080/swagger-ui.html`
- OpenAPI JSON: `http://localhost:8080/v3/api-docs`

## Error Codes

| Code | HTTP Status | Description |
|------|-------------|-------------|
| `INTERNAL_ERROR` | 500 | Unexpected server error |
| `VALIDATION_ERROR` | 400 | Request validation failed |
| `NOT_FOUND` | 404 | Resource not found |
| `UNAUTHORIZED` | 401 | Missing or invalid authentication |
| `FORBIDDEN` | 403 | Insufficient permissions |
