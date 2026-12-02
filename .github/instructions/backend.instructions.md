# Backend Module Instructions

This part of the code is the **Node.js/Express backend** (apps/api). It consists of feature modules under `src/modules`. Follow these guidelines when coding here:

- Use TypeScript strictly (`strict` mode on). Export types and interfaces in `packages/shared` if reused.
- Each module (e.g. companies, leads, pricing) has `controllers/`, `services/`, `repositories/`, `entities/` subfolders. Only the service layer should be called by other modules.
- Controllers handle HTTP requests and responses (use Express). Services implement business logic. Repositories handle Mongoose data access.
- Define Zod schemas in `validators/` to parse and validate requests at the controller boundary.
- Do not access another module’s database collection directly. Instead call its service (e.g. use `CompanyService.getById(id)` not `CompanyModel.findById` in another module).
- Publish domain events on important actions (e.g. `new Lead created`). Use an in-process EventEmitter or a simple pub/sub.
- Handle errors uniformly: throw custom errors (with codes and messages) or use `next(err)` to our error handler.
- Do not implement any frontend/UI here. Only API logic.
- For dependency injection, use manual wiring (passing instances) or a simple DI container. Avoid singletons that hide dependencies.
- Follow REST conventions from API_CONVENTIONS.md.

Make sure backend endpoints have corresponding tests (Supertest). Do not break existing routes when adding new ones. 
