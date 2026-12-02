# Frontend Module Instructions

This part is the **React frontend** (apps/web). It provides the user dashboard and interacts with the API.

- Use React with TypeScript. Organize by feature (e.g. pages/companies, pages/leads, components/email, etc.).
- Follow our REST conventions: call backend endpoints exactly as specified (API_CONVENTIONS.md). Show data in tables/lists with pagination.
- Use a consistent UI library or design system (e.g. Material-UI or Ant Design) for forms and tables.
- Manage auth state (login token) securely. Store JWT in memory or HttpOnly cookie.
- Perform client-side form validation to improve UX, but always rely on server validation as authoritative.
- React components should be functional and use hooks. Keep component logic modular.
- Use ESLint and Prettier (shared config) for code style.
- Include unit tests for key components (React Testing Library).

The frontend should not contain business logic or refer to database models. It consumes the backend APIs and displays data. 
