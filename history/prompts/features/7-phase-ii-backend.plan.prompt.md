---
id: 7
title: Phase II Backend Plan
stage: plan
date_iso: 2026-01-24
surface: agent
model: Qwen
feature: phase-ii-backend
branch: main
user: HP ELITE FOLIO 9470M
command: /sp.plan
labels: ["backend", "plan", "fastapi", "authentication"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files_yaml:
  - specs/features/implementation-plan-phase-ii-backend.md
tests_yaml: []
---

# Phase II Backend Plan

## PROMPT_TEXT

```
$ARGUMENTS
```

You are now in the Plan phase of a Spec-Driven Development project using Spec-Kit Plus.

References (must be strictly followed):
- Approved backend specification: Phase II – Backend Milestone: FastAPI Todo API with Neon DB & JWT Auth (latest version in specs/features/ or specs/api/)
- Approved frontend specification (to guarantee exact endpoint match, request/response formats, JWT header usage)
- Project constitution (Phase II monorepo rules: FastAPI + SQLModel, async preferred, modular /backend/ structure, JWT verification with shared secret)
- Environment variables (use exactly these – never hardcode):
  - NEON_DB_URL = postgresql://neondb_owner:npg_xFH1vOBrA9yd@ep-quiet-math-a7g1bmrq-pooler.ap-southeast-2.aws.neon.tech/neondb?sslmode=require&channel_binding=require
  - BETTER_AUTH_SECRET = T9DUizuX0MhwNNL8X8rheN2xZmWnjPl5
  - BETTER_AUTH_URL = http://localhost:3000

Core Goal for this Plan:
Produce a realistic, incremental, security-first implementation roadmap for the FastAPI backend in /backend/ that:
- Connects reliably to Neon PostgreSQL (pooling, SSL, error handling)
- Verifies JWT tokens from Better Auth frontend using the shared secret
- Enforces strict user ownership on every task operation
- Matches the frontend's existing API client calls 100% (no frontend modifications allowed)
- Delivers small, verifiable tasks perfect for Claude Code → Implement → Test cycles

Non-negotiable Plan Requirements:
- All task endpoints MUST use dependency to get current user from JWT → filter by user_id
- Return 401 on missing/invalid token
- Return 404 (or 403) when accessing non-owned resources
- Use async SQLModel + asyncpg driver for Neon compatibility
- Enable CORS for frontend origin[](http://localhost:3000)
- No extra features (no priorities, tags, search, pagination, etc.)
- Modular structure: separate concerns (db, models, schemas, dependencies, routes)

The plan MUST contain these sections:

1. Proposed /backend/ Folder Structure
   Show exact tree with brief purpose of each file/folder, e.g.:
   backend/
   ├── main.py                  # FastAPI app, lifes, CORS
   ├── config.py                # env vars, constants (secret, db url)
   ├── db.py                    # async engine, session dependency
   ├── models.py                # SQLModel tables: User, Task
   ├── schemas.py               # Pydantic: TaskCreate, TaskRead, TaskUpdate
   ├── dependencies.py          # get_current_user (JWT decode), get_db
   ├── routes/
   │   ├── __init__.py
   │   └── tasks.py             # all /api/tasks* endpoints
   └── utils/
       └── jwt.py               # optional: token decode/verify helpers

2. Required Dependencies & Setup
   - List packages to install via uv / requirements.txt:
     fastapi, uvicorn, sqlmodel, python-dotenv, PyJWT (or python-jose[cryptography]), pydantic[email]
   - Startup command: uvicorn backend.main:app --reload --port 8000

3. Database & Connection Strategy
   - Async engine creation with NEON_DB_URL
   - Session dependency (asynccontextmanager recommended)
   - Schema creation: use lifespans event or startup hook with metadata.create_all()
   - Handle connection errors gracefully (Neon pooler specifics)

4. JWT Authentication Strategy
   - Use PyJWT to decode/verify tokens with BETTER_AUTH_SECRET (HS256 assumed)
   - Extract user identifier (likely "sub" or "user_id" claim – confirm from frontend token format if needed)
   - Dependency: async def get_current_user(token: str = Header(...)) → str (user_id)
   - Raise HTTPException(401, "Invalid authentication credentials") on failure

5. Implementation Phases (ordered – build incrementally)
   Phase 1: Skeleton + config + basic app + CORS + health check
   Phase 2: Database connection + models + schema creation
   Phase 3: JWT verification dependency + user extraction
   Phase 4: Task CRUD routes (list, create, read one, update, delete)
   Phase 5: Complete toggle endpoint
   Phase 6: Ownership enforcement + error handling polish
   Phase 7: Final integration testing + documentation

6. Granular Task List per Phase
   For each phase, provide 5–12 small, atomic tasks.
   Every task must include:
   - Clear title
   - Files to create/modify
   - Main goal / what it achieves
   - Verification method (e.g. curl command, check DB table, test with frontend)
   Example tasks:
     - Task: Create config.py and load .env variables (NEON_DB_URL, BETTER_AUTH_SECRET)
     - Task: Implement async engine & get_db dependency in db.py
     - Task: Define SQLModel Task class with proper user_id FK
     - Task: Build JWT decode function & get_current_user dependency
     - Task: Implement GET /api/tasks with user filtering

7. Frontend Integration & Compatibility Gates
   - How to test each major endpoint with real frontend (change NEXT_PUBLIC_API_URL to http://localhost:8000)
   - CORS setup verification
   - Expected request/response examples matching frontend client
   - Ownership test: create task as user A → try access as user B → expect 404

8. Security & Quality Checklist per Phase
   - Input validation (title length, etc.)
   - No raw SQL
   - Secret handling
   - Error responses standardized
   - Logging (basic uvicorn + optional structlog)

9. Final Deliverables & Success Definition
   - Key files created
   - Full CRUD cycle works end-to-end with frontend
   - No 500 errors, proper status codes
   - DB tables created correctly in Neon

10. Risks & Mitigations
    - Neon SSL/pooler issues → test connection early
    - JWT claim mismatch → plan debug step
    - Async session leaks → use context manager

Format the output as clean, professional Markdown:

Title: Implementation Plan – Phase II Backend: FastAPI + Neon PostgreSQL + Better Auth JWT

Use headings (##, ###), numbered phases, bulleted tasks, code blocks for folder tree / example curl commands / pseudocode snippets.

Make the plan incremental, testable at every step, security-prioritized, and optimized for producing a backend that plugs directly into your completed Next.js frontend without any frontend changes.

## RESPONSE_TEXT

Created a comprehensive implementation plan for the Phase II Backend: FastAPI + Neon PostgreSQL + Better Auth JWT. The plan includes all required sections: Technical Context, Constitution Check, Phase-by-Phase breakdown with tasks, folder structure, dependencies, database strategy, JWT authentication strategy, implementation phases, granular task lists, frontend integration considerations, security checklists, deliverables, and risk mitigation strategies. The plan is structured to be incremental, testable at every step, security-prioritized, and optimized for producing a backend that plugs directly into the existing Next.js frontend without any frontend changes.