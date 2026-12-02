# API Conventions

Our backend exposes **RESTful JSON APIs** following best practices:

- **URL Structure:** Use plural nouns and hierarchical paths. For example: `GET /api/companies` (list), `GET /api/companies/:id`, `POST /api/companies`, `PUT /api/companies/:id`. Related sub-resources as needed: e.g. `GET /api/companies/:companyId/leads`.
- **HTTP Methods:** Use GET (read), POST (create), PUT or PATCH (update), DELETE (remove). Use 422/400 for validation errors, 401 for auth, 403 for forbidden, 404 for not found.
- **Status Codes:** Standard codes (200 OK, 201 Created, 400 Bad Request, etc). Include an `id` in `201 Created` Location header if a resource is created.
- **Response Format:** JSON objects. On success, return data under clear keys. On errors, return `{ "error": { "code": "string", "message": "description" } }`.
- **Validation:** Incoming requests are validated with Zod schemas. Reject with 400 if payload fails schema. (This aligns with "input validation" being part of REST standards.)
- **Versioning:** Include `/api/v1/` prefix (even if only one version now) so future changes can be versioned.
- **Authentication:** All API endpoints (except login) require a JWT bearer token in `Authorization` header. Token is validated and user identity/role extracted.
- **Pagination & Filtering:** List endpoints support `?page=`, `?limit=`, and filtering via query parameters (e.g. `?status=qualified`). Return pagination metadata (total count, pages).
- **Idempotency:** For mutating actions that could be repeated (like sending an email), use Idempotency-Key header or internal checks to avoid duplicates.
- **CRUD Conventions:** Each module’s controller follows typical CRUD patterns in its route. For instance, the **Leads** module may have: 
  - `GET /api/leads` – list leads (with filters)
  - `GET /api/leads/:id` – get a single lead
  - `POST /api/leads` – create new lead
  - `PUT /api/leads/:id` – update lead
  - `DELETE /api/leads/:id` – delete/archiving a lead
- **Error Handling:** Use middleware to catch errors. Return consistent JSON error objects. Log errors server-side. 
- **Documentation:** We will provide an OpenAPI/Swagger definition for the APIs based on code annotations or YAML (outside scope for initial phases, but planned).

These conventions follow standard REST best practices. They ensure predictable, self-descriptive APIs. Copilot should generate route names and response structures according to these patterns.

