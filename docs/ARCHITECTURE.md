
# System Architecture

## 1. Architecture Overview

The Autonomous B2B Sales AI Agent follows a modular, event-driven architecture built using the MERN stack.

The initial implementation adopts a Modular Monolith approach, where business capabilities are organized into independent modules within a single backend application.

Each module owns a specific business responsibility and communicates with other modules through clearly defined interfaces and application events.

The architecture is designed to provide:

- Separation of business responsibilities.
- Low coupling between modules.
- High cohesion within modules.
- Maintainability and extensibility.
- Reliable asynchronous processing.
- Controlled AI-driven operations.
- Future migration toward independent services when required.

The backend is built with Node.js and Express, MongoDB serves as the primary database, and React provides the administrative interface.

## 2. Architectural Principles

### 2.1 Modular Design

Each major business capability is implemented as an independent module.

Modules should encapsulate their own business logic, application workflows, data access responsibilities, and integrations.

Other modules should interact through defined interfaces rather than accessing internal implementation details.

### 2.2 Separation of Concerns

The application separates:

- Presentation logic.
- HTTP request handling.
- Application orchestration.
- Business rules.
- Data persistence.
- External integrations.
- AI and LLM interactions.
- Background processing.

### 2.3 Event-Driven Processing

Long-running and asynchronous operations should be handled through background jobs and application events.

Examples include:

- Lead discovery.
- Lead enrichment.
- Email generation.
- Email delivery.
- Incoming reply processing.
- Follow-up scheduling.

This prevents time-consuming operations from unnecessarily blocking HTTP requests.

### 2.4 Human-in-the-Loop Architecture

The architecture must support approval workflows and human intervention.

AI-generated actions should not automatically execute when they involve sensitive business operations or require explicit approval.

### 2.5 Security by Design

Each module and integration should have only the permissions required to perform its responsibilities.

Sensitive actions must be validated, authorized, and recorded.

## 3. High-Level System Architecture

The application consists of the following major layers:

### 3.1 Presentation Layer

Responsible for providing the administrative and operational user interface.

Main responsibilities:

- Dashboard and system overview.
- Lead management.
- Company and contact research views.
- Outreach campaign management.
- Email draft approval.
- Conversation monitoring.
- Negotiation review.
- Pricing rule management.
- User and configuration management.
- Audit log inspection.

Technology: React.

### 3.2 API / Application Layer

The backend application exposes HTTP APIs through Express.

Responsibilities:

- Handle incoming HTTP requests.
- Authenticate users.
- Authorize operations.
- Validate request data.
- Invoke appropriate application modules.
- Return structured responses.
- Coordinate interactions between business modules.

Technology: Node.js and Express.

### 3.3 Business Modules Layer

The business logic is organized into the following modules:

#### Lead Discovery Module

Responsible for discovering potential B2B customers.

Responsibilities:

- Manage lead discovery criteria.
- Query supported lead providers.
- Retrieve prospect and company information.
- Validate discovered records.
- Prevent duplicate leads.
- Store discovered leads.
- Publish lead discovery events.

#### Research and Enrichment Module

Responsible for gathering additional information about discovered leads.

Responsibilities:

- Retrieve company information.
- Enrich contact information.
- Gather company news and funding signals.
- Collect technology-stack information.
- Consolidate information from multiple providers.
- Maintain source references.
- Update lead and company records.

#### Lead Qualification Module

Responsible for evaluating and prioritizing discovered leads.

Responsibilities:

- Evaluate target customer fit.
- Analyze firmographic and technographic information.
- Consider relevant business signals.
- Calculate lead scores.
- Determine qualification status.
- Prioritize leads for outreach.

#### Outreach Module

Responsible for preparing and managing outbound sales communication.

Responsibilities:

- Select qualified leads.
- Retrieve relevant prospect context.
- Generate personalized email drafts.
- Manage follow-up sequences.
- Submit messages for approval.
- Send approved messages through email integrations.
- Track delivery status and outcomes.

#### Reply Handling Module

Responsible for processing incoming prospect communications.

Responsibilities:

- Receive incoming email notifications.
- Retrieve email content.
- Identify the associated lead and conversation.
- Classify reply intent.
- Detect unsubscribe requests.
- Identify objections and questions.
- Generate suggested responses.
- Escalate uncertain or sensitive conversations.
- Update interaction history.

#### Negotiation Module

Responsible for assisting with commercial negotiations.

Responsibilities:

- Process interested prospects.
- Retrieve applicable pricing rules.
- Generate proposals and counteroffers.
- Validate proposed discounts.
- Enforce minimum margin requirements.
- Escalate exceptional requests.
- Maintain negotiation history.

The module must never independently override approved pricing restrictions.

#### Approval Module

Responsible for managing human review workflows.

Responsibilities:

- Maintain pending approval records.
- Display proposed actions.
- Support approval, rejection, and modification.
- Record reviewer decisions.
- Trigger approved actions.
- Escalate high-risk decisions.

#### AI / Intelligence Module

Provides shared AI capabilities to other business modules.

Responsibilities:

- Manage LLM provider interactions.
- Maintain task-specific prompt templates.
- Generate embeddings.
- Retrieve relevant knowledge.
- Execute RAG workflows.
- Validate structured AI outputs.
- Track model usage and failures.

#### Integration Module

Provides standardized interfaces to external providers.

Responsibilities:

- Manage external API clients.
- Handle authentication and credentials.
- Normalize external responses.
- Handle retries and provider failures.
- Enforce API quotas and rate limits.
- Provide reusable integration interfaces.

#### Audit and Monitoring Module

Responsible for recording and exposing system activity.

Responsibilities:

- Record important agent actions.
- Track user and agent decisions.
- Maintain interaction history.
- Record approval outcomes.
- Capture operational errors.
- Expose application metrics and monitoring information.

## 4. Module Communication

The initial architecture uses two primary communication mechanisms.

### 4.1 Synchronous Communication

REST APIs and internal application interfaces are used when an immediate response is required.

Examples:

- React requesting lead information.
- Admin updating pricing rules.
- A user approving an email draft.
- Retrieving conversation history.

### 4.2 Asynchronous Communication

Application events and background jobs are used for operations that do not require an immediate HTTP response.

Examples:

- A new lead has been discovered.
- A lead requires enrichment.
- A qualified lead is ready for outreach.
- An email has been sent.
- A prospect has replied.
- A follow-up is due.

The initial modular monolith can use an internal event dispatcher and a background job mechanism.

A dedicated message broker such as RabbitMQ can be introduced when reliability, throughput, or deployment requirements justify it.

## 5. Core Business Workflow

### 5.1 Lead Discovery and Enrichment

1. Lead Discovery receives targeting criteria.
2. It queries supported external data providers.
3. Discovered records are validated.
4. New leads are stored in MongoDB.
5. A lead discovery event is generated.
6. Research and Enrichment processes the event.
7. Additional company and contact information is collected.
8. Enriched information is persisted.
9. Lead Qualification evaluates the prospect.
10. Qualified leads become available for outreach.

### 5.2 Outreach Workflow

1. Outreach retrieves qualified leads.
2. AI retrieves relevant company and prospect context.
3. The LLM generates a personalized email draft.
4. The draft is stored with relevant source references.
5. The Approval Module creates a review request.
6. A human reviews and approves or rejects the draft.
7. Approved messages are sent through the email provider.
8. Delivery status and interaction records are updated.

### 5.3 Reply Handling Workflow

1. The email provider notifies the application of an incoming reply.
2. Reply Handling retrieves the message.
3. The associated lead and conversation are identified.
4. The reply is classified.
5. Unsubscribe requests stop further outreach.
6. Interested prospects can enter the negotiation or meeting workflow.
7. Common objections can receive AI-generated response drafts.
8. Complex or sensitive conversations are escalated.
9. All relevant actions are recorded.

### 5.4 Negotiation Workflow

1. An interested prospect enters the negotiation workflow.
2. The Negotiation Module retrieves the applicable pricing rules.
3. AI generates a proposed response or counteroffer.
4. Business logic validates the proposed commercial terms.
5. Out-of-range requests are rejected or escalated.
6. A human reviews final pricing and significant commercial commitments.
7. Approved decisions and interactions are recorded.

## 6. Data Architecture

MongoDB is the primary application database.

The main collections include:

### Lead

Stores individual prospect information.

Typical fields:

- leadId
- firstName
- lastName
- title
- company
- domain
- email
- phone
- source
- status
- score
- createdAt
- updatedAt

### Company / Account

Stores company-level information.

Typical fields:

- companyId
- name
- domain
- industry
- size
- technographics
- fundingInfo
- lastContacted
- createdAt
- updatedAt

### Interaction

Stores communication and interaction history.

Typical fields:

- interactionId
- leadId
- type
- direction
- subject
- content
- timestamp
- outcome
- channel

### AuditLog

Stores important agent and user actions.

Typical fields:

- logId
- actor
- action
- details
- timestamp

Audit records should be protected against unauthorized modification.

### PricingRule

Stores approved commercial restrictions.

Typical fields:

- ruleId
- productId
- basePrice
- maxDiscountPercent
- minMargin
- allowedRegions
- effectiveDate
- expiryDate

### User / Config

Stores administrative configuration and access information.

Typical fields:

- userId
- settings
- roles

Additional collections may be introduced for approval requests, email drafts, campaigns, conversations, scheduled jobs, and knowledge documents.

## 7. AI and RAG Architecture

AI capabilities are provided through a shared AI module.

The application uses LLMs for:

- Lead research summarization.
- Personalized email generation.
- Reply classification.
- Objection handling.
- Negotiation assistance.

### Retrieval-Augmented Generation

The RAG workflow consists of:

1. Collecting relevant company documents, product information, previous emails, and approved knowledge.
2. Splitting documents into manageable chunks.
3. Generating embeddings.
4. Storing embeddings in a vector index.
5. Creating a retrieval query based on the current task.
6. Retrieving relevant information.
7. Supplying retrieved context to the LLM.
8. Generating a context-grounded response.
9. Recording source references for traceability.

The vector storage layer may use MongoDB Atlas Vector Search or an external vector database such as Pinecone, Weaviate, or Qdrant.

AI outputs must undergo validation before being used for sensitive business operations.

## 8. Guardrails and Autonomy

The application implements three autonomy levels.

### Tier 1: Autonomous Execution

Permitted for low-risk operations:

- Research.
- Data enrichment.
- Data hygiene.
- Lead scoring.
- Content drafting.

### Tier 2: Human Approval

Requires human review before execution:

- Outbound emails.
- Follow-up messages.
- Other buyer-facing actions configured to require approval.

### Tier 3: Human-Controlled Decisions

Requires direct human ownership:

- Final pricing decisions.
- Contractual commitments.
- Strategic account decisions.
- Exceptional commercial terms.

### Additional Guardrails

- Least-privilege access.
- Pricing and discount validation.
- Email and API rate limits.
- Source-cited AI outputs.
- Confidence and anomaly checks.
- Human escalation.
- Immutable or tamper-evident audit history.

## 9. External Integrations

The system integrates with external providers through the Integration Module.

### Lead Discovery

- LinkedIn-supported integrations.
- Apollo.io.
- Crunchbase.
- Google Search and Places APIs.
- Company websites.

### Enrichment

- Clearbit / Breeze Intelligence.
- Apollo.
- BuiltWith.
- HG Insights.
- Company news and RSS sources.

### Email

- Amazon SES.
- SendGrid.
- Mailgun.
- SMTP.
- Gmail API or IMAP for incoming messages.

### Calendar

- Google Calendar API.
- Microsoft Calendar API.
- Calendly API.

### CRM

- HubSpot.
- Salesforce.

All integrations must respect provider authentication requirements, API quotas, licensing terms, and data protection obligations.

## 10. Security Architecture

Security is enforced across the application.

Key responsibilities include:

- User authentication.
- Role-based authorization.
- OAuth 2.0 for supported third-party integrations.
- Least-privilege service credentials.
- Secure secret management.
- TLS for external communication.
- Encryption of sensitive information.
- Restricted database access.
- Consent and unsubscribe management.
- Audit logging.
- Input validation and output verification.

## 11. Deployment Architecture

The application should support separate environments:

- Development.
- Staging.
- Production.

The initial application can be deployed as a containerized backend and frontend with MongoDB Atlas as the managed database.

Docker is used for containerization.

CI/CD pipelines automate testing and deployment.

Future production scaling may introduce:

- Multiple application instances.
- Dedicated background workers.
- A managed message broker.
- Dedicated vector infrastructure.
- Container orchestration through Kubernetes or managed cloud services.

## 12. Observability and Reliability

The system must provide operational visibility through:

### Logging

Centralized logging using Winston and an appropriate log aggregation platform.

### Monitoring

Application performance monitoring and error tracking using tools such as Sentry, CloudWatch, or Datadog.

### Metrics

Track:

- Leads processed.
- Emails generated and sent.
- Email bounce rate.
- Reply rate.
- Conversion rate.
- API latency.
- Background job failures.
- LLM usage and cost.
- Approval and rejection rates.

### Reliability

- Retry handling for transient failures.
- Background job monitoring.
- Health check endpoints.
- MongoDB backups.
- Failure alerts.
- Ability to disable autonomous workflows during incidents.

## 13. Testing Strategy

Testing must cover both conventional application logic and AI-generated outputs.

### Unit Testing

Validate individual business rules, services, utilities, and integration wrappers.

### Integration Testing

Validate communication between modules, database operations, and external API integrations.

### AI Output Testing

Validate AI-generated content for:

- Correct output structure.
- Business knowledge consistency.
- Pricing restrictions.
- Disallowed claims.
- Expected classification.
- Token and usage limits.

### Performance Testing

Evaluate bulk lead processing, concurrent background jobs, and email workloads.

### End-to-End Testing

Validate complete workflows from lead discovery through outreach and reply processing.

## 14. Future Architectural Evolution

The modular monolith is the initial architectural choice.

Modules should maintain clear boundaries so that independently scaling capabilities can eventually be extracted into separate services.

Potential candidates include:

- Lead Discovery Service.
- Research and Enrichment Service.
- Outreach Service.
- Reply Handler Service.
- Negotiation Service.

Migration should be driven by actual operational requirements rather than introducing distributed-system complexity prematurely.
