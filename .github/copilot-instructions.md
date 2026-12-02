# GitHub Copilot Instructions — B2B Sales AI Agent

## Project Overview
We are building an autonomous B2B Sales AI Agent for an IT services company. It discovers potential business leads, researches companies, generates personalized outreach, handles replies and objections, and assists with deal negotiation.

## Architecture
- Follow Modular Monolith Architecture.
- Build one primary Node.js/Express backend application.
- Organize business capabilities into independent modules.
- Maintain clear module boundaries and explicit interfaces.
- Use domain events for communication between modules when appropriate.
- Avoid premature microservices architecture.
- Keep business logic independent of HTTP controllers and infrastructure.

## Technology Stack
- TypeScript throughout the entire application.
- Node.js and Express for the backend.
- React and TypeScript for the frontend.
- MongoDB and Mongoose for persistence.
- REST APIs for frontend/backend communication.
- Groq API for LLM capabilities.
- Zod for validation.
- Redis/BullMQ for background jobs when introduced.
- Vitest and Supertest for testing.
- Docker for containerization.

## Development Principles
- Build incrementally in small, manageable phases.
- Never implement multiple unrelated modules in one task.
- Follow SOLID principles where appropriate.
- Prefer simple, maintainable solutions over unnecessary abstractions.
- Use strict TypeScript settings.
- Avoid unnecessary use of `any`.
- Separate domain, application, infrastructure and presentation concerns.
- Use dependency injection where it improves module isolation and testability.
- Avoid circular dependencies.
- Do not introduce new dependencies without explaining their purpose.

## AI Engineering
- Treat LLMs as probabilistic reasoning and generation components, not trusted authorities.
- Validate structured model outputs.
- Keep prompts versioned and independently maintainable.
- Use Retrieval-Augmented Generation when business knowledge is required.
- Keep model integrations behind application-level abstractions.
- Never allow model-generated output to bypass deterministic business rules.

## Sales Guardrails
- Lead research and data enrichment can operate autonomously within configured limits.
- External outreach must initially require human approval.
- Replies and objections must be classified before selecting a response workflow.
- Pricing and discount limits must be enforced by deterministic application logic.
- Contractual commitments and exceptional commercial terms require human approval.
- Maintain an audit trail of important agent decisions and actions.
- Implement unsubscribe and suppression handling.
- Never send an email without checking applicable sending permissions and suppression rules.

## Security
- Never expose API keys, credentials or secrets.
- Validate all external input.
- Follow least-privilege access principles.
- Protect sensitive prospect information.
- Never log credentials or unnecessary personal data.
- Use environment-specific configurations.

## Testing
- Write tests alongside implementation.
- Include unit and integration tests.
- Test negative scenarios and failure conditions.
- Mock external providers in automated tests.
- Never consider a feature complete merely because it compiles.

## Copilot Working Rules
- Read relevant project documentation before implementing a feature.
- For multi-file tasks, propose an implementation plan first.
- Explain affected modules and dependencies.
- Ask for clarification when requirements are ambiguous.
- Do not silently change approved architectural decisions.
- Implement only the requested scope.
- Run relevant tests and type checks.
- Summarize changed files, test results and outstanding concerns.
- Do not commit or push without explicit approval.

## Copilot Usage
- **Review Docs First:** Copilot has access to these docs. Refer to them when coding.
- **Plan Before Coding:** For each change, outline steps and affected modules. Avoid “cargo cult” code.
- **Consistent Style:** Let Copilot follow existing code style and architecture. It should not introduce new paradigms or services.
- **Test-Driven:** Write tests alongside features. Use Vitest and mock external calls.
- **Four-Step Workflow:** For significant tasks, use *Explore* (read docs), *Plan* (list modifications), *Implement*, then *Review* steps (as described in developer guidelines).
- **Explain Changes:** After generating code, provide a summary of changes, test results, and ensure acceptance criteria are met before committing.