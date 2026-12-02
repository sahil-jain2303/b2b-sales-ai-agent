# Development Roadmap

We will implement the project in phases, each delivering end-to-end functionality. Progress is tracked by milestones:

1. **Phase 0 – Planning & Architecture (this phase)**  
   - Finalise requirements and architectural decisions (monorepo, TS, modules).  
   - Set up repository, docs, Copilot instructions (this work).  
   - Define initial module list and ADRs.  

2. **Phase 1 – Project Foundation**  
   - Initialize monorepo with `apps/api` (Express/TypeScript skeleton) and `apps/web` (React/TypeScript skeleton).  
   - Connect to MongoDB Atlas.  
   - Implement config system, logging, error middleware, basic health check.  
   - Set up testing (Vitest) and a simple smoke test for API.  

3. **Phase 2 – Authentication & Dashboard UI**  
   - Implement user auth (signup/login) in `identity` module (JWT).  
   - Create React dashboard layout and login page.  
   - Apply auth guard: protected routes after login.  

4. **Phase 3 – CRM: Companies & Leads**  
   - Build `companies` and `leads` CRUD APIs and corresponding React views.  
   - Implement company-lead relationship (lead references company).  
   - Add search/filtering on company and lead lists.  
   - Prevent duplicate leads (same email & company).  
   - Cover with unit/integration tests.  

5. **Phase 4 – Lead Discovery**  
   - Define Ideal Customer Profile (ICP) criteria.  
   - Integrate an external lead source (e.g. Clearbit or SalesNavigator API) in `discovery` module.  
   - Import discovered leads into `leads` collection, marking source.  
   - Admin UI to trigger/monitor discovery jobs.  

6. **Phase 5 – Research & Enrichment**  
   - In `research` module, call APIs (e.g. company info, news).  
   - Store enrichment data and lead scoring in records.  
   - Generate research summary (possibly via AI prompts).  
   - Display enrichment results in dashboard.  

7. **Phase 6 – AI Foundation & Knowledge Base**  
   - Integrate OpenAI API. Build `ai` module for prompt management.  
   - Implement a simple retrieval store (`knowledge`) using Atlas Search or vector DB.  
   - Write initial prompts for tasks (e.g. summarizing company info).  
   - Test LLM calls with controlled input/output schemas.  

8. **Phase 7 – Outreach Management**  
   - `outreach` module: manage email templates and drafts.  
   - Use AI to generate personalized email drafts.  
   - Queue emails for sending (via SES/SendGrid) after human review.  
   - Track sending/suppressions.  

9. **Phase 8 – Inbox & Reply Handling**  
   - Incoming email webhook endpoint (`conversations` module).  
   - Link replies to leads (via reply-to tokens or headers).  
   - Classify replies (positive, spam, unsubscribe) – possibly using LLM or simple rules.  
   - For questions/objections, generate draft responses or alert a salesperson.  

10. **Phase 9 – Negotiation & Pricing**  
    - `pricing` module: define products and rules.  
    - `negotiation` module: create/edit quotes with line items.  
    - Apply discount logic, enforce max discounts.  
    - Human approval flow for exceptions (through `approvals`).  
    - Update lead status to “Opportunity” or “Won/Lost” accordingly.  

11. **Phase 10 – Orchestration & Reliability**  
    - Use background jobs (BullMQ) for asynchronous work (e.g. long LLM calls, email sending retries, scheduled tasks).  
    - Introduce domain events and retry/error handling.  
    - Limit and schedule agent actions (rate limiting, max emails/day per campaign, etc).  
    - Store audit trail of automated decisions.  

12. **Phase 11 – Production Readiness**  
    - Security audit and penetration testing.  
    - End-to-end testing (user scenarios).  
    - Monitoring (Prometheus/Grafana) and alerts.  
    - Containerize apps; set up CI/CD deployment (e.g. to AWS ECS or Kubernetes).  
    - Backup procedures and documentation.  

We will use **GitHub Issues/Projects** to track each phase and break them into small tasks (issues). Each task is scoped to one feature or module change, with clear acceptance criteria and tests. Copilot will help implement tasks one at a time, following our four-step development cycle (explore, plan, implement, review).  

This roadmap ensures that functionality is delivered iteratively and is always testable and integrated. For example, by the end of Phase 3 the system will allow creating companies and leads end-to-end. Each subsequent phase adds a new vertical slice (discovery, then research, then outreach, etc.), all while reinforcing the modular architecture and security guardrails defined above.
