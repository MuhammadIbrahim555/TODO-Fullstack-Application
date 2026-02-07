# Tasks - Phase II Backend: FastAPI + Neon PostgreSQL + Better Auth JWT

## Feature Overview

FastAPI backend for the Todo application with Neon PostgreSQL database and JWT authentication from Better Auth frontend. The backend provides secure, user-isolated task management with full CRUD operations.

## Implementation Strategy

Build the backend incrementally following security-first principles with async operations. Implement in phases with clear milestones and independent testability. Each phase delivers a complete, testable increment.

## Dependencies

- FastAPI
- SQLModel
- asyncpg
- PyJWT
- python-dotenv
- uvicorn

## Phase 1: Setup

### Goal
Initialize the project structure and configure essential dependencies.

### Independent Test Criteria
- Project initializes without errors
- Basic FastAPI app responds to requests
- Environment variables are loaded correctly
- CORS is configured for frontend origin

### Tasks

- [x] T001 Create /backend directory with proper structure
- [x] T002 Create requirements.txt with required dependencies
- [x] T003 Create config.py to load environment variables
- [x] T004 Create main.py with basic FastAPI app and CORS
- [x] T005 Create .env file with environment variables
- [x] T006 Create basic health check endpoint
- [x] T007 Test basic app startup and health check

## Phase 2: Database Connection & Models

### Goal
Establish database connection and define data models.

### Independent Test Criteria
- Successfully connects to Neon PostgreSQL
- Database tables are created
- Models can be instantiated and saved
- Session dependency works correctly

### Tasks

- [x] T008 Create db.py with async engine and session dependency
- [x] T009 Define SQLModel User model with proper fields
- [x] T010 Define SQLModel Task model with proper fields and relationships
- [x] T011 Create database lifespan event for schema creation
- [x] T012 Test database connection and model creation
- [x] T013 Implement get_db dependency with async context manager
- [x] T014 Add database initialization to app startup

## Phase 3: JWT Authentication Strategy

### Goal
Implement JWT verification and user extraction from tokens.

### Independent Test Criteria
- JWT tokens can be decoded and verified
- User ID is extracted correctly from tokens
- Invalid tokens return 401 errors
- Valid tokens return user information

### Tasks

- [x] T015 Create utils/jwt.py with JWT helper functions
- [x] T016 Implement JWT verification using BETTER_AUTH_SECRET
- [x] T017 Create get_current_user dependency for authentication
- [x] T018 Test JWT verification with sample tokens
- [x] T019 Handle JWT errors (expired, invalid, missing)
- [x] T020 Add authentication dependency to protected endpoints

## Phase 4: Task CRUD Routes [US1]

### Goal
Implement all basic task operations with user ownership enforcement.

### User Story
As an authenticated user, I want to perform CRUD operations on my tasks so that I can manage my personal to-do list.

### Independent Test Criteria
- GET /api/tasks returns only user's tasks
- POST /api/tasks creates task for authenticated user
- GET /api/tasks/{id} returns only user's task or 404
- PUT /api/tasks/{id} updates only user's task or returns 404
- DELETE /api/tasks/{id} deletes only user's task or returns 404

### Tasks

- [x] T021 Create schemas.py with Pydantic models for tasks
- [x] T022 Create routes/tasks.py file structure
- [x] T023 [US1] Implement GET /api/tasks endpoint with user filtering
- [x] T024 [US1] Implement POST /api/tasks endpoint with user assignment
- [x] T025 [US1] Implement GET /api/tasks/{id} endpoint with ownership check
- [x] T026 [US1] Implement PUT /api/tasks/{id} endpoint with ownership check
- [x] T027 [US1] Implement DELETE /api/tasks/{id} endpoint with ownership check
- [x] T028 [US1] Test all CRUD operations with authentication

## Phase 5: Complete Toggle Endpoint [US2]

### Goal
Implement the PATCH endpoint to toggle task completion status.

### User Story
As an authenticated user, I want to toggle the completion status of my tasks so that I can mark tasks as done or undone.

### Independent Test Criteria
- PATCH /api/tasks/{id}/complete toggles completion status
- Only works for user's own tasks
- Returns updated task object
- Maintains proper ownership checks

### Tasks

- [x] T029 [US2] Implement PATCH /api/tasks/{id}/complete endpoint
- [x] T030 [US2] Add completion toggle logic with ownership verification
- [x] T031 [US2] Test completion toggle functionality
- [x] T032 [US2] Verify proper response format matches frontend expectations

## Phase 6: Ownership Enforcement & Error Handling [US3]

### Goal
Strengthen security with proper ownership checks and error handling.

### User Story
As a security-conscious user, I want to ensure that I can only access my own tasks so that my data remains private and secure.

### Independent Test Criteria
- Attempting to access another user's task returns 404
- Proper error responses are returned in JSON format
- All endpoints enforce user ownership
- Input validation is properly implemented

### Tasks

- [x] T033 [US3] Add comprehensive ownership checks to all endpoints
- [x] T034 [US3] Implement proper error response format with detail field
- [x] T035 [US3] Add input validation for task titles and descriptions
- [x] T036 [US3] Test ownership enforcement with multiple users
- [x] T037 [US3] Add logging for authentication failures
- [x] T038 [US3] Implement rate limiting if needed

## Phase 7: Final Integration & Testing

### Goal
Complete integration with frontend and finalize documentation.

### Independent Test Criteria
- Frontend can connect to backend without modifications
- All API endpoints match frontend expectations exactly
- Documentation is complete
- Performance and security are validated

### Tasks

- [x] T039 Update NEXT_PUBLIC_API_URL in frontend to point to backend
- [x] T040 Test full CRUD cycle with frontend
- [x] T041 Verify all response formats match frontend requirements
- [x] T042 Create quickstart.md for backend setup
- [x] T043 Document API endpoints with examples
- [x] T044 Perform final security and performance checks

## Dependencies

- Phase 2 depends on Phase 1 completion
- Phase 3 depends on Phase 2 completion
- Phase 4 depends on Phase 3 completion
- Phase 5 depends on Phase 4 completion
- Phase 6 depends on Phase 5 completion
- Phase 7 depends on all previous phases completion

## Parallel Execution Examples

- Tasks T001-T007 can be executed in parallel during Phase 1
- Tasks T008-T014 can be executed in parallel during Phase 2
- Tasks T015-T020 can be executed in parallel during Phase 3
- Tasks T021-T022 can be executed in parallel during Phase 4

## Implementation Notes

- Prioritize US1 (Basic CRUD operations) as it's foundational for all other user stories
- Implement MVP with just basic CRUD functionality before adding polish
- Use async/await throughout for optimal performance with Neon
- Ensure all endpoints enforce user ownership
- Follow FastAPI best practices for dependency injection
- Ensure all responses match frontend API client expectations exactly