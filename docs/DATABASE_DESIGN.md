# Database Design

We use MongoDB with the following high-level schema plan. Each module manages its own collections:

- **users:** (_identity module_) Documents for authenticated users, with fields like `name`, `email`, `passwordHash`, `role`, `teamId`, etc.
- **companies:** (_companies module_) Company records with `name`, `domain`, `industry`, `size`, `location`, `description`, `foundedDate`, etc. May include enriched fields (`webTrafficRank`, `employeeCount`). Indexed on `domain` for quick lookup.
- **leads:** (_leads module_) Contact/Lead entries with `firstName`, `lastName`, `title`, `email`, `phone`, `companyId` (ref to companies), `status`, `score`, `source`, etc. Unique email and company combination enforced. Secondary indexes on `(companyId, status)`.
- **contacts** or **customers:** (optional split) For existing customers vs new leads.
- **email_queue:** (_outreach module_) Queued outbound emails to send, with `to`, `subject`, `body`, `status` (draft/sent/failed), `attempts`, `approvalId` (if pending manual approval).
- **email_history:** (_audit/outreach_) Sent email records for audit, including `timestamp`, `result`, bounce/complaint flags.
- **conversations:** (_conversations_) Records of email threads: stores `leadId`, `messages[]` (each with `sender`, `timestamp`, `body`, `attachments`), and `threadStatus`.
- **discovery_jobs:** (_discovery_) Store external search criteria and results, to avoid duplicates.
- **pricing_rules:** (_pricing_) Base prices and discount caps for products/services. Fields: `productId`, `basePrice`, `maxDiscountPercent`, etc.
- **quotes:** (_negotiation_) Proposed deals: references to `leadId`/`companyId`, selected products, proposed price, discount applied, `status` (e.g. pending, accepted), and history of changes.
- **approvals:** (_approvals_) Pending approval requests: `{type, referenceId, requestedBy, approverRole, status, decision, reason}` for things like email send or price override.
- **audit_logs:** (_audit_) System audit trail: `userId`, `action`, `timestamp`, `details` (JSON).
- **settings:** Configuration parameters (e.g. SMTP config, API keys) separated by environment.
- **knowledge_docs:** (_knowledge_) Documents for RAG: fields like `companyId`, `sourceType`, `text`, `vectorEmbedding`. We may use MongoDB Atlas Vector Search indexes on `vectorEmbedding`.
- **sessions/tokens:** (if needed) For password resets, refresh tokens, etc.

Relationships are by stored ObjectIDs (e.g. a lead document has a `companyId` field). We avoid multi-collection joins by denormalizing when performance demands it, or by embedding sub-documents for small lookup tables.

**Indexes:** We will index common lookup fields (emails, domains) and use full-text or vector indexes for the knowledge base. MongoDB Atlas’s search features (including vector search) will support our RAG queries.

**Example Document (Lead):**

```json
{
  "_id": "ObjectId",
  "companyId": "ObjectId('companies')",
  "firstName": "Jane",
  "lastName": "Doe",
  "title": "CTO",
  "email": "jane@targetcorp.com",
  "status": "New",
  "score": 75,
  "source": "LinkedIn",
  "createdAt": ISODate,
  "updatedAt": ISODate
}
