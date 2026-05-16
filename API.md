# GigFlow API Documentation

Base URL: `/api/v1`

## Authentication

Include the JWT in the `Authorization` header:

```
Authorization: Bearer <token>
```

---

## Health

### `GET /health`

**Auth:** None

**Response `200`:**

```json
{ "success": true, "message": "GigFlow API is running" }
```

---

## Auth

### `POST /auth/register`

**Auth:** None

**Body:**

```json
{
  "name": "Jane Sales",
  "email": "jane@example.com",
  "password": "password123"
}
```

**Response `201`:**

```json
{
  "success": true,
  "data": {
    "user": { "id": "...", "name": "Jane Sales", "email": "jane@example.com", "role": "sales" },
    "token": "<jwt>"
  }
}
```

### `POST /auth/login`

**Auth:** None

**Body:**

```json
{ "email": "admin@gigflow.com", "password": "Admin@12345" }
```

**Response `200`:** Same shape as register.

### `GET /auth/me`

**Auth:** Required

**Response `200`:**

```json
{
  "success": true,
  "data": { "id": "...", "name": "Admin User", "email": "admin@gigflow.com", "role": "admin" }
}
```

---

## Leads

All lead routes require authentication.

### `GET /leads`

**Query parameters:**

| Param | Type | Description |
|-------|------|-------------|
| `page` | number | Page number (default: 1) |
| `limit` | number | Per page, max 10 (default: 10) |
| `status` | string | `new`, `contacted`, `qualified`, `lost` |
| `source` | string | `website`, `instagram`, `referral` |
| `search` | string | Case-insensitive match on name or email |
| `sort` | string | `latest` (default) or `oldest` |

**Response `200`:**

```json
{
  "success": true,
  "data": [
    {
      "id": "...",
      "name": "Rahul Sharma",
      "email": "rahul@example.com",
      "status": "qualified",
      "source": "instagram",
      "createdBy": "...",
      "createdAt": "2026-05-16T10:00:00.000Z",
      "updatedAt": "2026-05-16T10:00:00.000Z"
    }
  ],
  "meta": {
    "page": 1,
    "limit": 10,
    "total": 42,
    "totalPages": 5,
    "hasNextPage": true,
    "hasPrevPage": false
  }
}
```

**RBAC:** Sales users only receive leads where `createdBy` matches their user ID. Admins receive all leads.

### `GET /leads/export`

Same query parameters as list (except `page`/`limit` are ignored). Returns CSV file.

**Response `200`:** `Content-Type: text/csv`

### `GET /leads/:id`

**Response `200`:** Single lead object in `data`.

**Errors:** `403` if sales user does not own the lead; `404` if not found.

### `POST /leads`

**Body:**

```json
{
  "name": "Rahul Sharma",
  "email": "rahul@example.com",
  "status": "new",
  "source": "website"
}
```

**Response `201`:** Created lead in `data`.

### `PATCH /leads/:id`

**Body:** Partial update (any of `name`, `email`, `status`, `source`).

**Response `200`:** Updated lead in `data`.

### `DELETE /leads/:id`

**Response `200`:**

```json
{ "success": true, "message": "Lead deleted successfully" }
```

---

## Error Responses

```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [{ "field": "email", "message": "Invalid email address" }]
}
```

| Status | Meaning |
|--------|---------|
| 400 | Validation error |
| 401 | Missing or invalid token |
| 403 | Insufficient permissions |
| 404 | Resource not found |
| 409 | Conflict (e.g. duplicate email) |
| 500 | Internal server error |
