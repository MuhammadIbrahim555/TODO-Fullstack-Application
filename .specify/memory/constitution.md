<!--
Sync Impact Report:
Version change: N/A -> 1.0.0
Modified principles: None (new constitution)
Added sections: All principles for Phase II project
Removed sections: None
Templates requiring updates: N/A
Follow-up TODOs: None
-->
# Hackathon Todo Constitution

## Core Principles

### I. Monorepo Structure
All project components must reside in the designated monorepo structure: root hackathon-todo/ with folders .spec-kit/, specs/ (with subdirs: features/, api/, database/, ui/), frontend/, backend/, docker-compose.yml, README.md, CLAUDE.md files. Files must never be moved outside this structure. Use @specs/... references in prompts.

### II. Technology & Dependency Rules
Frontend must use Next.js 16+ (App Router), TypeScript, Tailwind CSS with no other UI libraries. Backend must use FastAPI, SQLModel (for models & queries), Python 3.11+. Database must be Neon Serverless PostgreSQL accessed via DATABASE_URL env var. Authentication must use Better Auth (with JWT plugin enabled) and shared secret (BETTER_AUTH_SECRET). Zero additional runtime dependencies are allowed unless explicitly listed in constitution updates. Use uv (backend), pnpm/npm (frontend) for package management.

### III. Security & Authentication
Every API endpoint MUST verify JWT from Authorization: Bearer header. Backend MUST extract user_id from verified JWT and enforce ownership (tasks.user_id == decoded user_id). Return 401 Unauthorized on missing/invalid token. Return 403 Forbidden if user tries to access/modify another user's resource. Never store passwords in tasks or custom tables — users table managed by Better Auth. JWT secret shared via env var only — never hardcode.

### IV. Data Ownership & Isolation
All task operations must be filtered by authenticated user_id. No global/shared tasks — strict multi-user isolation required. Existing Phase I in-memory data is NOT migrated — Phase II starts with empty DB per user.

### V. API Design Principles
Base path must be /api. Endpoints follow spec exactly: /api/{user_id}/tasks, /api/{user_id}/tasks/{id}, etc. Use HTTP methods correctly (GET list, POST create, PUT update, DELETE, PATCH complete). Request/response bodies use Pydantic/SQLModel models. Maintain consistent error responses (JSON with detail + status code).

### VI. Frontend Design Principles
Server Components by default; Client Components only for interactivity. All API calls via centralized client (/lib/api.ts or similar) that attaches JWT. Responsive design with Tailwind — mobile-first approach. Protected routes: redirect to login if not authenticated. Use Next.js auth helpers where appropriate for session/JWT management.

### VII. Code Quality & Style
Type hints everywhere (TypeScript + Python typing). Docstrings on public functions/classes/endpoints. Follow PEP 8 (backend), ESLint/Prettier defaults (frontend). Maintain small, focused files and functions. No console.log/debug statements in production paths.

### VIII. Development & Workflow Rules
Follow Agentic Dev Stack: Spec → Plan → Task → Implement (Claude Code only). Reference specs with @specs/... syntax. Update relevant CLAUDE.md files when project conventions change. Use docker-compose for local dev (frontend + backend + optional proxy). Never implement features outside approved specs for current phase.

### IX. Backward Compatibility with Phase I
Core CRUD behavior (title, description, completed status) must match Phase I semantics. New web UI/API must feel like a natural evolution — same field rules, same completion toggle logic.

### X. Phase II Scope Boundary
Only the 5 basic CRUD features + authentication. No priorities, tags, search, sort, due dates, or chatbot/sub-agents in Phase II. Save advanced features for Phase III+.

## Additional Constraints

### Security Requirements
All API communications must use HTTPS in production. Implement rate limiting to prevent abuse. Sanitize all user inputs to prevent injection attacks. Implement proper CORS policies restricting origins appropriately.

### Performance Standards
API response times should be under 500ms for 95% of requests. Frontend pages should load within 3 seconds on average. Optimize database queries to minimize response times. Implement caching where appropriate.

## Development Workflow

### Review Process
All code changes must pass automated tests before merging. Code reviews are mandatory for all pull requests. At least one team member must approve changes before merging. Automated linting and formatting checks must pass.

### Quality Gates
All tests must pass before merging to main branch. Code coverage must remain above 80%. Security scanning must show no critical vulnerabilities. Performance benchmarks must not degrade significantly.

## Governance

This constitution supersedes all other practices. All implementations must comply with these principles. Amendments require documentation, approval, and migration plan. All PRs/reviews must verify compliance. Complexity must be justified. Use CLAUDE.md files for runtime development guidance.

**Version**: 1.0.0 | **Ratified**: 2026-01-24 | **Last Amended**: 2026-01-24
