# Security, Compliance, and Guardrails

Security and ethical constraints are core to this system:

- **Authentication & Authorization:** 
  - Use JWTs with strong secrets (rotated via env vars) to authenticate API calls. 
  - Enforce **role-based access control**: for example, only admin can approve high discounts or view audit logs.
  - Use HTTPS everywhere in production and enable CORS only for our frontend domain.

- **Validation & Sanitization:** All external input (request bodies, query params, headers) is strictly validated (Zod) to prevent injection/XSS. Never rely on model output alone; always sanitize or escape content before using in templates or queries.

- **Least Privilege:** Each module/service uses only the minimum privileges needed. For example, the MongoDB user has access only to its database. AWS IAM roles are scoped to required actions.

- **Email Compliance:** 
  - Integrate with provider (SES/SendGrid) suppression lists. For instance, use AWS SES **tenant-level suppression lists** so that any bounce/complaint opt-outs are honored per customer.
  - Include Unsubscribe link in all marketing emails. Track unsubscribes in `contacts` and never send further.
  - Respect CAN-SPAM and GDPR: only email leads with a legitimate interest. Log consent when obtained.
  
- **Pricing Guardrails:** 
  - The pricing/negotiation modules enforce discount limits. Business logic for price/discount is **deterministic code**, not AI-generated. No other code path can override the module’s rules.
  - If the AI suggests a price change, it must be validated against the `pricing_rules`. Unusual suggestions trigger a human approval task in the `approvals` module.

- **AI Output Checking:** 
  - Never trust the LLM blindly. Use structured output and validate it against schemas. For example, when AI generates email text or a summary, confirm it meets length and content rules.
  - Blacklist certain terms or content (e.g. profanity, personal data beyond what we have).
  - If model output fails validation (missing fields, unsafe content), either retry or escalate to a human reviewer.

- **Audit Logging:** All important agent actions (emails sent, updates made, pricing decisions) are logged in the `audit_logs`. These logs are append-only and tamper-evident. This ensures traceability and helps with security reviews.

- **Secrets Management:** API keys and DB credentials live in environment-specific config (see apps/api/config). They are never hard-coded or logged. Use `.env` locally and secret stores in CI/CD.

- **Error Monitoring & Rate Limits:** Capture exceptions with Sentry for alerting. Throttle or queue email sends to avoid mass-mailing (to protect reputation). Ensure there’s a manual “kill switch” to halt sending if needed.

- **Privacy:** Do not log sensitive PII (except hashed IDs). For data retention (e.g. conversation records), comply with regulations on data expiry.

By enforcing these guardrails, we ensure the AI agent remains a helpful assistant and not a rogue system. For example, Kanopy Labs notes that strict module boundaries mean “you can extract a module into its own service without rewriting every query” – here that means our pricing logic is encapsulated and cannot be bypassed. We also follow security best practices for web apps and email marketing, as outlined by compliance guidelines.
