# Testing Guidelines

Testing is mandatory for every feature:

- **Unit Tests:** Use Vitest for JS/TS unit tests. Each module should have corresponding unit tests for its services and utilities.
- **Integration/API Tests:** Use Supertest (with Vitest) to test API endpoints end-to-end (start the Express app and hit the routes). Test typical workflows and edge cases.
- **Frontend Tests:** Use React Testing Library for UI components and page flows (e.g. login page).
- **Mock External Calls:** In automated tests, mock calls to external services (OpenAI, SES, third-party APIs) to avoid costs and flakiness.
- **Coverage:** Aim for high coverage on critical modules (lead management, pricing rules, approval logic). 
- **TDD Encouraged:** Write a failing test first, then implement code to satisfy it.
- **Continuous:** Tests should run (and pass) in CI on every push. The build fails if any test fails.

Structure: Place test files alongside code (e.g. `X.test.ts`). Use descriptive names. Tests should not access the real database (use an in-memory DB or test instance with rollback).
