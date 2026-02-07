---
id: 1
title: Update Phase II Constitution
stage: constitution
date_iso: 2026-01-24
surface: agent
model: Qwen
feature: none
branch: main
user: HP ELITE FOLIO 9470M
command: /sp.constitution
labels: ["constitution", "phase-ii", "monorepo"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files_yaml:
  - .specify/memory/constitution.md
tests_yaml: []
---

# Update Phase II Constitution

## PROMPT_TEXT

```
$ARGUMENTS
```

This is the Qwen Code. We are setting up the context for our chat.
Today's date is Saturday, January 24, 2026 (formatted according to the user's locale).
My operating system is: win32
I'm currently working in the directory: C:\Users\HP ELITE FOLIO 9470M\Desktop\TODO-ll-QWEN
Here is the folder structure of the current working directories:

Showing up to 20 items (files + folders). Folders or files indicated with ... contain more items not shown, were ignored, or the display limit (20 items) was reached.

C:\Users\HP ELITE FOLIO 9470M\Desktop\TODO-ll-QWEN\
├───CLAUDE.md
├───prompt.txt
├───QWEN.md
├───.claude\
│   ├───agents\
│   │   ├───api-spec-architect.md
│   │   ├───authoritative-execution-planner.md
│   │   ├───frontend-task-implementer.md
│   │   └───integration-validator.md
│   │   └───...
│   ├───commands\
│   └───nextjs\
├───.git\...
├───.qwen\
│   └───commands\
├───.specify\
│   ├───memory\
│   ├───scripts\
│   └───templates\
└───history\
    └───prompts\

---

As the main request completes, you MUST create and complete a PHR (Prompt History Record) using agent‑native tools when possible.

1) Determine Stage
   - Stage: constitution | spec | plan | tasks | red | green | refactor | explainer | misc | general

2) Generate Title and Determine Routing:
   - Generate Title: 3–7 words (slug for filename)
   - Route is automatically determined by stage:
     - `constitution` → `history/prompts/constitution/`
     - Feature stages → `history/prompts/<feature-name>/` (spec, plan, tasks, red, green, refactor, explainer, misc)
     - `general` → `history/prompts/general/`

3) Create and Fill PHR (Shell first; fallback agent‑native)
   - Run: `.specify/scripts/bash/create-phr.sh --title "<title>" --stage <stage> [--feature <name>] --json`
   - Open the file and fill remaining placeholders (YAML + body), embedding full PROMPT_TEXT (verbatim) and concise RESPONSE_TEXT.
   - If the script fails:
     - Read `.specify/templates/phr-template.prompt.md` (or `templates/…`)
     - Allocate an ID; compute the output path based on stage from step 2; write the file
     - Fill placeholders and embed full PROMPT_TEXT and concise RESPONSE_TEXT

4) Validate + report
   - No unresolved placeholders; path under `history/prompts/` and matches stage; stage/title/date coherent; print ID + path + stage + title.
   - On failure: warn, don't block. Skip only for `/sp.phr`.


/sp.constitution You are initializing / updating the constitution for Phase II of a Spec-Driven Development project using Spec-Kit Plus in a monorepo.

Project Overview – Phase II:
Transform the completed Phase I console-based Todo app into a secure, multi-user full-stack web application with persistent storage.
Core features: multi-user task CRUD (Add, View, Update, Delete, Mark Complete) via REST API + responsive frontend.
Technology: monorepo with /frontend (Next.js 16+ App Router), /backend (FastAPI + SQLModel), Neon Serverless PostgreSQL.
Authentication: Better Auth (frontend) issuing JWTs → FastAPI verifies JWTs for user isolation.
No manual coding allowed — all changes via Claude Code referencing specs.

Non-Negotiable Constitution Articles (must be strictly enforced in every spec, plan, task, and implementation):

1. Monorepo Structure
   - Root: hackathon-todo/
   - Folders: .spec-kit/, specs/ (with subdirs: features/, api/, database/, ui/), frontend/, backend/, docker-compose.yml, README.md, CLAUDE.md files
   - Never flatten or move files outside this structure
   - Use @specs/... references in prompts

2. Technology & Dependency Rules
   - Frontend: Next.js 16+ (App Router), TypeScript, Tailwind CSS — no other UI libraries
   - Backend: FastAPI, SQLModel (for models & queries), Python 3.11+
   - Database: Neon Serverless PostgreSQL only — connection via DATABASE_URL env var
   - Authentication: Better Auth (with JWT plugin enabled) + shared secret (BETTER_AUTH_SECRET)
   - Zero additional runtime dependencies unless explicitly listed in constitution updates
   - Use uv (backend), pnpm/npm (frontend) for package management

3. Security & Authentication
   - Every API endpoint MUST verify JWT from Authorization: Bearer header
   - Backend MUST extract user_id from verified JWT and enforce ownership (tasks.user_id == decoded user_id)
   - Return 401 Unauthorized on missing/invalid token
   - Return 403 Forbidden if user tries to access/modify another user's resource
   - Never store passwords in tasks or custom tables — users table managed by Better Auth
   - JWT secret shared via env var only — never hardcode

4. Data Ownership & Isolation
   - All task operations filtered by authenticated user_id
   - No global/shared tasks — strict multi-user isolation
   - Existing Phase I in-memory data is NOT migrated — Phase II starts with empty DB per user

5. API Design Principles
   - Base path: /api
   - Endpoints follow spec exactly: /api/{user_id}/tasks, /api/{user_id}/tasks/{id}, etc.
   - Use HTTP methods correctly (GET list, POST create, PUT update, DELETE, PATCH complete)
   - Request/response bodies use Pydantic/SQLModel models
   - Consistent error responses (JSON with detail + status code)

6. Frontend Design Principles
   - Server Components by default; Client Components only for interactivity
   - All API calls via centralized client (/lib/api.ts or similar) that attaches JWT
   - Responsive design with Tailwind — mobile-first
   - Protected routes: redirect to login if not authenticated
   - Use Next.js auth helpers where appropriate for session/JWT management

7. Code Quality & Style
   - Type hints everywhere (TypeScript + Python typing)
   - Docstrings on public functions/classes/endpoints
   - PEP 8 (backend), ESLint/Prettier defaults (frontend)
   - Small, focused files and functions
   - No console.log/debug statements in production paths

8. Development & Workflow Rules
   - Follow Agentic Dev Stack: Spec → Plan → Task → Implement (Claude Code only)
   - Reference specs with @specs/... syntax
   - Update relevant CLAUDE.md files when project conventions change
   - Use docker-compose for local dev (frontend + backend + optional proxy)
   - Never implement features outside approved specs for current phase

9. Backward Compatibility with Phase I
   - Core CRUD behavior (title, description, completed status) must match Phase I semantics
   - New web UI/API must feel like a natural evolution — same field rules, same completion toggle logic

10. Phase II Scope Boundary
    - Only the 5 basic CRUD features + authentication
    - No priorities, tags, search, sort, due dates, or chatbot/sub-agents in Phase II
    - Save advanced features for Phase III+

Generate or update constitution.md (typically in root or .spec-kit/) as a clean Markdown file with numbered articles matching the above structure. Make each article concise, unambiguous, and directly enforceable by the AI agent during all subsequent phases.

## RESPONSE_TEXT

Updated the constitution file at .specify/memory/constitution.md with all the required Phase II specifications. The constitution now includes 10 core principles covering monorepo structure, technology rules, security, data isolation, API design, frontend design, code quality, workflow rules, backward compatibility, and scope boundaries. Additional sections on security requirements, performance standards, and development workflow were also included. The version is set to 1.0.0 with proper dates in ISO format.