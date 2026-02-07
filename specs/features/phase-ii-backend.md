# Phase II Backend Specification: FastAPI Backend for Todo Application

## Objective

Define a complete, precise specification for a secure FastAPI backend that connects to the Neon PostgreSQL database, verifies JWT tokens issued by Better Auth, implements user-owned task CRUD operations, and matches the exact API contract expected by the existing frontend.

## Scope

This specification focuses exclusively on the backend implementation with the following approach:

- Develop a complete backend application using FastAPI with async capabilities
- Connect to Neon PostgreSQL database using SQLModel
- Implement JWT authentication verification using the shared secret
- Provide REST API endpoints for the 5 basic task operations
- Enforce strict user isolation (tasks are always filtered by authenticated user)
- No advanced features (priorities, tags, search, sorting, due dates, etc.)
- No frontend code changes allowed – backend must adapt to frontend's current API expectations

The backend will be built in the `/backend` directory and must integrate seamlessly with the existing frontend.

## Integration Requirements with Frontend

1. All endpoints must be protected with valid JWT → 401 Unauthorized if missing or invalid
2. Backend must decode JWT using BETTER_AUTH_SECRET and extract user identifier
3. Every task operation must filter/check ownership using the user identifier from JWT
4. API paths, methods, request bodies and response shapes must match what the frontend is already calling
5. CORS must allow requests from http://localhost:3000

## API Contract

Base path: `/api`

### Endpoints

1. **GET /api/tasks**
   - Returns array of all tasks belonging to the authenticated user
   - Response: 200 OK, JSON array of objects: `[{ id: number, title: string, description?: string, completed: boolean, created_at?: string, updated_at?: string }]`

2. **POST /api/tasks**
   - Body: `{ title: string (required), description?: string }`
   - Creates task for the authenticated user
   - Response: 201 Created, JSON of the created task

3. **GET /api/tasks/{id}**
   - Returns single task if it belongs to the authenticated user
   - Response: 200 OK with task object OR 404 Not Found

4. **PUT /api/tasks/{id}**
   - Body: `{ title?: string, description?: string, completed?: boolean }`
   - Updates task (partial update allowed) if owned by user
   - Response: 200 OK with updated task OR 404 Not Found

5. **DELETE /api/tasks/{id}**
   - Deletes task if owned by user
   - Response: 204 No Content OR 404 Not Found

6. **PATCH /api/tasks/{id}/complete** (or similar path the frontend uses)
   - Toggles the completed field
   - No request body required
   - Response: 200 OK with updated task object

## Database Schema

### Users Table
- `id`: string (primary key) ← comes from Better Auth
- `email`: string (unique)
- `name`: string (nullable)
- `created_at`: timestamp

### Tasks Table
- `id`: integer (primary key, auto-increment)
- `user_id`: string (foreign key → users.id)
- `title`: string (not null, 1–200 characters)
- `description`: text (nullable, max 1000 characters)
- `completed`: boolean (default: false)
- `created_at`: timestamp (default: now)
- `updated_at`: timestamp (auto-update on change)

## Authentication & JWT Verification

- JWT verification using PyJWT (or python-jose) + BETTER_AUTH_SECRET
- Extract user identifier (most likely "sub" or "user_id" claim – must match what Better Auth puts in token)
- Create dependency (get_current_user) that:
  - Reads Authorization: Bearer <token>
  - Verifies signature and expiration
  - Returns user identifier (string)
  - Raises HTTP 401 if token invalid/missing
  - Raises HTTP 403 if trying to access another user's resource (optional extra safety)
- All task endpoints must use this dependency

## Data Models

### SQLModel Models
- `User` model with fields matching the database schema
- `Task` model with fields matching the database schema
- `TaskRequest` Pydantic model for incoming requests
- `TaskResponse` Pydantic model for outgoing responses

### Pydantic Models
- Request models for validation of incoming data
- Response models for consistent outgoing data
- Error response model with standard format: `{ "detail": "message" }`

## Functional Requirements

### Per Endpoint

1. **GET /api/tasks**
   - Authenticate user via JWT
   - Query tasks filtered by user_id from JWT
   - Return 200 with array of tasks

2. **POST /api/tasks**
   - Authenticate user via JWT
   - Validate request body
   - Create new task with user_id from JWT
   - Return 201 with created task

3. **GET /api/tasks/{id}**
   - Authenticate user via JWT
   - Verify task belongs to user (compare user_id from JWT with task's user_id)
   - Return 200 with task or 404 if not found or not owned

4. **PUT /api/tasks/{id}**
   - Authenticate user via JWT
   - Verify task belongs to user
   - Validate request body
   - Update task partially
   - Return 200 with updated task or 404 if not found or not owned

5. **DELETE /api/tasks/{id}**
   - Authenticate user via JWT
   - Verify task belongs to user
   - Delete task
   - Return 204 or 404 if not found or not owned

6. **PATCH /api/tasks/{id}/complete**
   - Authenticate user via JWT
   - Verify task belongs to user
   - Toggle completed field
   - Return 200 with updated task or 404 if not found or not owned

## Non-Functional Requirements

- All database queries must be filtered by user_id
- No raw SQL – use SQLModel ORM only
- Input validation: title length (1-200 chars), description length (max 1000 chars)
- Proper HTTP status codes as specified in API contract
- Logging of authentication failures and errors (console is enough for development)
- Async operations for database queries
- Connection pooling for database efficiency
- Rate limiting to prevent abuse

## Acceptance Criteria

1. Backend starts and successfully connects to Neon database
2. `/api/tasks` returns 401 when called without token
3. After login in frontend → GET `/api/tasks` returns only tasks of that user (empty array if none)
4. POST `/api/tasks` creates task visible only to that user
5. All CRUD operations work correctly and respect ownership
6. Trying to GET/PUT/DELETE another user's task returns 404 (or 403)
7. PATCH complete toggle works
8. Frontend works without modification after changing API base URL to backend

## Environment Variables Reference

- `NEON_DB_URL` = 'postgresql://neondb_owner:npg_xFH1vOBrA9yd@ep-quiet-math-a7g1bmrq-pooler.ap-southeast-2.aws.neon.tech/neondb?sslmode=require&channel_binding=require'
- `BETTER_AUTH_SECRET` = 'T9DUizuX0MhwNNL8X8rheN2xZmWnjPl5'
- `BETTER_AUTH_URL` = 'http://localhost:3000'

## Assumptions

- Better Auth JWT tokens contain a "user_id" or "sub" claim that can be extracted
- Frontend is already making requests to the /api/ endpoints with Authorization headers
- Neon database connection is stable and properly configured
- The frontend expects the exact response formats specified in the API contract