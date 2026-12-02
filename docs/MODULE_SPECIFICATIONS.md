# Module Specifications

Each module owns its **purpose, data, and API**. Below are the planned modules and their responsibilities:

- **Identity & Auth (`identity`):** Manages users, authentication (login/logout), and role-based access control. Owns the `users` collection. Handles JWT issuance and permission checks.
- **User & Team Management (`users`):** (If separate) Manages user profiles and team assignments within the company. Might be merged with Identity.
- **Companies/Accounts (`companies`):** Manages company records (name, domain, industry, size, location, description). Owns `companies` collection. Provides company CRUD APIs. Used by Leads, Outreach, Negotiation, etc.
- **Contacts/Leads (`leads`):** Manages individual leads/contacts tied to companies. Owns `leads` or `contacts` collection with fields like name, title, email, phone, status, score. Handles lead qualification status. Provides APIs to update lead lifecycle (new, contacted, qualified, etc). Publishes events like `LeadQualified`.
- **Lead Discovery (`discovery`):** Integrates external APIs (e.g. LinkedIn Sales Navigator API, Clearbit, etc.) to find new leads based on ICP. Imports leads into the `leads` module. Publishes events like `LeadImported`.
- **Research & Enrichment (`research`):** Queries external data sources (e.g. news API, Crunchbase) to gather info on companies and leads. Stores enrichment data (e.g. revenue, tech stack, recent news) in the `companies` or `leads` records or a related `enrichment` sub-collection. Produces summaries for AI to use. Publishes events like `CompanyEnriched`.
- **Knowledge Base (`knowledge`):** Manages company-specific documents and articles (uploaded or crawled) and provides vectorized retrieval. Integrates a vector DB or Atlas Search. Used by the AI module to ground conversations and outreach content in up-to-date facts.
- **AI/LLM Orchestration (`ai`):** Handles prompt templates, calls to OpenAI, parsing structured outputs, and recovery loops. Provides interfaces for other modules to ask questions (e.g. `generateEmailDraft(params)`) with RAG context. Validates model output using schemas.
- **Outreach (`outreach`):** Manages email campaigns and templates. Allows creation of personalized email drafts (via AI) and queues them for send. Interfaces with email provider. Tracks approvals: for example, sends to human approval queue before actual sending if needed.
- **Conversations/Inbox (`conversations`):** Processes incoming emails (via webhook). Threads conversations with leads. Classifies replies (e.g. positive, negative, unsubscribe) and raises domain events (e.g. `NegativeReplyReceived`). May suggest AI-generated responses or escalate to human.
- **Pricing (`pricing`):** Contains product/service catalog and base pricing rules. Owns pricing tables. Validates and calculates quote prices (e.g. base price minus discounts).
- **Negotiation (`negotiation`):** Manages quotes, proposals, and approvals. Enforces maximum discounts and margins. Integrates with `pricing`. Handles counter-offers. All pricing decisions go through this module’s API to ensure guardrails.
- **Approvals (`approvals`):** Manages manual approval workflows (e.g. for sending an email or an over-limit discount). Owns an `approvals` collection for pending decisions. Hooks into auditing.
- **Audit/Logging (`audit`):** Records important actions (e.g. email sent, reply received, price applied). Owns `audit_logs` collection. Ensures traceability of agent’s actions.
- **Integrations (`integrations`):** Wrapper interfaces for external services (e.g. `EmailService` for AWS SES, `CrmService` for LinkedIn API, `AuthService` for OAuth if needed).

Each module’s internal structure (controllers, services, repos, models) is organized under its folder (e.g. `src/modules/companies`). Only its index (public API) is imported by others. This follows best practices: modules should have a single public interface. For example, `companies/index.ts` might export `CompanyService` and `CompanyController`, nothing else. Helper/util modules (in `packages/shared`) are only for true cross-cutting concerns.

**Data Flow Example:** When a new company is added via CRM UI, the `companies` module creates it. It triggers a `CompanyCreated` event. The `research` module listens and fetches data for that company. Meanwhile, the `ai` module may update relevant prompt templates with the new company’s info for future use.

**Note:** Module spec details (e.g. exact fields) will be refined per phase. The key is clear ownership: e.g. the `pricing` module *always* enforces discounts. No other part of the system can override it, matching the “module owns its data” principle. 
