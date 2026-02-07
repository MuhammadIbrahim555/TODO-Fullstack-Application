# Implementation Plan – Phase II Backend: FastAPI + Neon PostgreSQL + Better Auth JWT

## Technical Context

- **Project**: Hackathon Todo - Phase II Backend Implementation
- **Framework**: FastAPI with async capabilities
- **Database**: Neon PostgreSQL with SQLModel
- **Authentication**: JWT verification using Better Auth shared secret
- **Monorepo Location**: /backend/

## Constitution Check

Based on the project constitution, this plan confirms compliance with:

- ✅ Monorepo structure: Building in /backend/ directory
- ✅ Technology stack: FastAPI, SQLModel, async preferred
- ✅ Modular /backend/ structure with separate concerns
- ✅ JWT verification with shared secret (BETTER_AUTH_SECRET)
- ✅ Following Agentic Dev Stack: Spec → Plan → Task → Implement

## Phase 0: Research & Preparation

### Research Tasks

- Research: JWT token structure from Better Auth to confirm claim format
- Research: Neon PostgreSQL connection best practices with asyncpg
- Research: FastAPI dependency injection patterns for JWT verification
- Research: SQLModel async session management best practices

### Consolidated Findings

- **Decision**: Use PyJWT for JWT verification with HS256 algorithm
- **Rationale**: Better Auth typically uses HS256 with shared secrets; PyJWT is lightweight and well-supported
- **Alternatives considered**: python-jose, authlib
- **Decision**: Use asyncpg for PostgreSQL connections with SQLModel
- **Rationale**: asyncpg is the fastest async PostgreSQL driver for Python
- **Decision**: Use FastAPI's Depends for JWT verification dependency
- **Rationale**: Clean separation of concerns and reusable authentication logic

## Phase 1: Skeleton & Configuration

### Phase Goal
Create the basic project structure and configure essential dependencies.

### Independent Test Criteria
- Project initializes without errors
- Basic FastAPI app responds to requests
- Environment variables are loaded correctly
- CORS is configured for frontend origin

### Tasks

- [ ] T001 Create /backend directory with proper structure
- [ ] T002 Create requirements.txt with required dependencies
- [ ] T003 Create config.py to load environment variables
- [ ] T004 Create main.py with basic FastAPI app and CORS
- [ ] T005 Create .env file with environment variables
- [ ] T006 Create basic health check endpoint
- [ ] T007 Test basic app startup and health check

## Phase 2: Database Connection & Models

### Phase Goal
Establish database connection and define data models.

### Independent Test Criteria
- Successfully connects to Neon PostgreSQL
- Database tables are created
- Models can be instantiated and saved
- Session dependency works correctly

### Tasks

- [ ] T008 Create db.py with async engine and session dependency
- [ ] T009 Define SQLModel User model with proper fields
- [ ] T010 Define SQLModel Task model with proper fields and relationships
- [ ] T011 Create database lifespan event for schema creation
- [ ] T012 Test database connection and model creation
- [ ] T013 Implement get_db dependency with async context manager
- [ ] T014 Add database initialization to app startup

## Phase 3: JWT Authentication Strategy

### Phase Goal
Implement JWT verification and user extraction from tokens.

### Independent Test Criteria
- JWT tokens can be decoded and verified
- User ID is extracted correctly from tokens
- Invalid tokens return 401 errors
- Valid tokens return user information

### Tasks

- [ ] T015 Create utils/jwt.py with JWT helper functions
- [ ] T016 Implement JWT verification using BETTER_AUTH_SECRET
- [ ] T017 Create get_current_user dependency for authentication
- [ ] T018 Test JWT verification with sample tokens
- [ ] T019 Handle JWT errors (expired, invalid, missing)
- [ ] T020 Add authentication dependency to protected endpoints

## Phase 4: Task CRUD Routes

### Phase Goal
Implement all basic task operations with user ownership enforcement.

### Independent Test Criteria
- GET /api/tasks returns only user's tasks
- POST /api/tasks creates task for authenticated user
- GET /api/tasks/{id} returns only user's task or 404
- PUT /api/tasks/{id} updates only user's task or returns 404
- DELETE /api/tasks/{id} deletes only user's task or returns 404

### Tasks

- [ ] T021 Create schemas.py with Pydantic models for tasks
- [ ] T022 Create routes/tasks.py file structure
- [ ] T023 Implement GET /api/tasks endpoint with user filtering
- [ ] T024 Implement POST /api/tasks endpoint with user assignment
- [ ] T025 Implement GET /api/tasks/{id} endpoint with ownership check
- [ ] T026 Implement PUT /api/tasks/{id} endpoint with ownership check
- [ ] T027 Implement DELETE /api/tasks/{id} endpoint with ownership check
- [ ] T028 Test all CRUD operations with authentication

## Phase 5: Complete Toggle Endpoint

### Phase Goal
Implement the PATCH endpoint to toggle task completion status.

### Independent Test Criteria
- PATCH /api/tasks/{id}/complete toggles completion status
- Only works for user's own tasks
- Returns updated task object
- Maintains proper ownership checks

### Tasks

- [ ] T029 Implement PATCH /api/tasks/{id}/complete endpoint
- [ ] T030 Add completion toggle logic with ownership verification
- [ ] T031 Test completion toggle functionality
- [ ] T032 Verify proper response format matches frontend expectations

## Phase 6: Ownership Enforcement & Error Handling

### Phase Goal
Strengthen security with proper ownership checks and error handling.

### Independent Test Criteria
- Attempting to access another user's task returns 404
- Proper error responses are returned in JSON format
- All endpoints enforce user ownership
- Input validation is properly implemented

### Tasks

- [ ] T033 Add comprehensive ownership checks to all endpoints
- [ ] T034 Implement proper error response format with detail field
- [ ] T035 Add input validation for task titles and descriptions
- [ ] T036 Test ownership enforcement with multiple users
- [ ] T037 Add logging for authentication failures
- [ ] T038 Implement rate limiting if needed

## Phase 7: Final Integration & Testing

### Phase Goal
Complete integration with frontend and finalize documentation.

### Independent Test Criteria
- Frontend can connect to backend without modifications
- All API endpoints match frontend expectations exactly
- Documentation is complete
- Performance and security are validated

### Tasks

- [ ] T039 Update NEXT_PUBLIC_API_URL in frontend to point to backend
- [ ] T040 Test full CRUD cycle with frontend
- [ ] T041 Verify all response formats match frontend requirements
- [ ] T042 Create quickstart.md for backend setup
- [ ] T043 Document API endpoints with examples
- [ ] T044 Perform final security and performance checks

## 1. Proposed /backend/ Folder Structure

```
backend/
├── main.py                  # FastAPI app, lifespans, CORS
├── config.py                # env vars, constants (secret, db url)
├── requirements.txt         # project dependencies
├── .env                     # environment variables (local only)
├── .gitignore              # ignore sensitive files
├── db.py                   # async engine, session dependency
├── models.py               # SQLModel tables: User, Task
├── schemas.py              # Pydantic: TaskCreate, TaskRead, TaskUpdate
├── dependencies.py         # get_current_user (JWT decode), get_db
├── utils/
│   └── jwt.py              # token decode/verify helpers
└── routes/
    ├── __init__.py
    └── tasks.py            # all /api/tasks* endpoints
```

## 2. Required Dependencies & Setup

### Packages to install via requirements.txt:
```
fastapi==0.104.1
uvicorn[standard]==0.24.0
sqlmodel==0.0.16
asyncpg==0.29.0
python-dotenv==1.0.0
PyJWT==2.8.0
pydantic[email]==2.5.0
psycopg2-binary==2.9.9
httpx==0.25.2
```

### Startup command:
```
uvicorn backend.main:app --reload --port 8000
```

## 3. Database & Connection Strategy

- Async engine creation with NEON_DB_URL using asyncpg
- Session dependency with asynccontextmanager for proper cleanup
- Schema creation using lifespan event to ensure tables exist on startup
- Connection error handling with graceful degradation

## 4. JWT Authentication Strategy

- Use PyJWT to decode/verify tokens with BETTER_AUTH_SECRET (HS256)
- Extract user identifier from "sub" claim (common in JWT tokens)
- Dependency: async def get_current_user(token: str = Security(get_token_header))
- Raise HTTPException(401) on invalid authentication

## 5. Implementation Phases

### Phase 1: Skeleton + config + basic app + CORS + health check
- Basic FastAPI app structure
- Environment variable loading
- CORS configuration for frontend origin

### Phase 2: Database connection + models + schema creation
- Async database engine setup
- SQLModel definitions for User and Task
- Session dependency creation

### Phase 3: JWT verification dependency + user extraction
- JWT decoding and verification
- Current user dependency
- Authentication error handling

### Phase 4: Task CRUD routes (list, create, read one, update, delete)
- All basic task operations
- User ownership enforcement
- Proper response formatting

### Phase 5: Complete toggle endpoint
- PATCH endpoint for toggling completion status
- Ownership verification
- Response consistency

### Phase 6: Ownership enforcement + error handling polish
- Strengthen security checks
- Improve error responses
- Input validation

### Phase 7: Final integration testing + documentation
- Full integration testing with frontend
- API documentation
- Performance validation

## 6. Granular Task List per Phase

### Phase 1 Tasks:
- Task: Create /backend directory with proper structure
- Task: Create requirements.txt with required dependencies
- Task: Create config.py to load environment variables
- Task: Create main.py with basic FastAPI app and CORS
- Task: Create .env file with environment variables
- Task: Create basic health check endpoint
- Task: Test basic app startup and health check

### Phase 2 Tasks:
- Task: Create db.py with async engine and session dependency
- Task: Define SQLModel User model with proper fields
- Task: Define SQLModel Task model with proper fields and relationships
- Task: Create database lifespan event for schema creation
- Task: Test database connection and model creation
- Task: Implement get_db dependency with async context manager
- Task: Add database initialization to app startup

### Phase 3 Tasks:
- Task: Create utils/jwt.py with JWT helper functions
- Task: Implement JWT verification using BETTER_AUTH_SECRET
- Task: Create get_current_user dependency for authentication
- Task: Test JWT verification with sample tokens
- Task: Handle JWT errors (expired, invalid, missing)
- Task: Add authentication dependency to protected endpoints

### Phase 4 Tasks:
- Task: Create schemas.py with Pydantic models for tasks
- Task: Create routes/tasks.py file structure
- Task: Implement GET /api/tasks endpoint with user filtering
- Task: Implement POST /api/tasks endpoint with user assignment
- Task: Implement GET /api/tasks/{id} endpoint with ownership check
- Task: Implement PUT /api/tasks/{id} endpoint with ownership check
- Task: Implement DELETE /api/tasks/{id} endpoint with ownership check
- Task: Test all CRUD operations with authentication

### Phase 5 Tasks:
- Task: Implement PATCH /api/tasks/{id}/complete endpoint
- Task: Add completion toggle logic with ownership verification
- Task: Test completion toggle functionality
- Task: Verify proper response format matches frontend expectations

### Phase 6 Tasks:
- Task: Add comprehensive ownership checks to all endpoints
- Task: Implement proper error response format with detail field
- Task: Add input validation for task titles and descriptions
- Task: Test ownership enforcement with multiple users
- Task: Add logging for authentication failures

### Phase 7 Tasks:
- Task: Update NEXT_PUBLIC_API_URL in frontend to point to backend
- Task: Test full CRUD cycle with frontend
- Task: Verify all response formats match frontend requirements
- Task: Create quickstart.md for backend setup
- Task: Document API endpoints with examples
- Task: Perform final security and performance checks

## 7. Frontend Integration & Compatibility Gates

- Change NEXT_PUBLIC_API_URL in frontend to http://localhost:8000
- Verify CORS allows requests from http://localhost:3000
- Test each endpoint with actual frontend requests
- Confirm response formats match exactly what frontend expects
- Test ownership enforcement: create task as user A → try access as user B → expect 404

## 8. Security & Quality Checklist per Phase

- Input validation (title length: 1-200 chars, description: max 1000 chars)
- No raw SQL - use only SQLModel ORM operations
- Secret handling - never hardcoded, always from environment
- Error responses standardized as {"detail": "message"}
- Logging - basic uvicorn logging plus authentication failures
- Async operations - proper use of async/await throughout

## 9. Final Deliverables & Success Definition

### Key files created:
- All files in the proposed folder structure
- Complete backend API with JWT authentication
- Proper database models and relationships
- Full CRUD operations with user ownership enforcement

### Success criteria:
- Full CRUD cycle works end-to-end with frontend
- No 500 errors, proper status codes (200, 201, 204, 401, 404)
- DB tables created correctly in Neon with proper relationships
- All endpoints match frontend API client expectations exactly

## 10. Risks & Mitigations

- **Risk**: Neon SSL/pooler connection issues
  - **Mitigation**: Test connection early in Phase 2, implement retry logic if needed
  
- **Risk**: JWT claim mismatch (Better Auth uses different claim than expected)
  - **Mitigation**: Plan debug step to inspect actual token structure
  
- **Risk**: Async session leaks
  - **Mitigation**: Use context managers and proper dependency cleanup
  
- **Risk**: Frontend/backend API mismatch
  - **Mitigation**: Carefully match response formats to what frontend expects