# AI & LLM Integration Instructions

This module (`ai`) handles all interactions with language models:

- **LLM Calls:** Wrap OpenAI API calls in a service. Centralize API key management. Use the latest stable model (GPT-4/GPT-4o).
- **Prompt Templates:** Store prompts in code or external files. Clearly document what each prompt does. Support parameter injection.
- **Structured Output:** Whenever possible, request JSON output and validate with a schema. For example, if generating an email, ask for a JSON with `subject` and `body` fields. Then parse/validate using Zod.
- **Retrieval-Augmented Generation:** Before calling the model, fetch relevant knowledge base documents (using semantic similarity) and include them in the prompt. This grounds AI responses to actual data.
- **Error Handling:** If the AI response is garbled or fails schema validation, retry with adjusted prompt or abort gracefully with an error message.
- **No Decision Authority:** The AI should never make irreversible decisions. For example, an AI-suggested price must be checked against the pricing rules code; an AI-generated email must be manually approved first.
- **Logging:** Log model inputs and outputs (sanitised) for debugging, but avoid logging user PII from the data.

Remember: treat the model as “inferring patterns,” not a source of truth. Always enforce business rules in code, not rely on AI to remember them. For structured output, prefer provider-native schema enforcement.
