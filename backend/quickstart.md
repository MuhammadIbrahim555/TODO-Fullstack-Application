# Backend Quickstart Guide

## Prerequisites

- Python 3.11+
- pip
- Access to Neon PostgreSQL database

## Setup

1. Clone the repository:
   ```
   git clone <repository-url>
   cd hackathon-todo/backend
   ```

2. Create a virtual environment:
   ```
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. Install dependencies:
   ```
   pip install -r requirements.txt
   ```

4. Set up environment variables:
   - Copy `.env.example` to `.env`
   - Update the values in `.env` with your actual configuration

## Running the Application

1. Start the backend server:
   ```
   uvicorn main:app --reload --port 8000
   ```

2. The application will be available at `http://localhost:8000`

3. Health check endpoint: `GET /health`

## API Endpoints

- `GET /api/tasks` - Get all tasks for the authenticated user
- `POST /api/tasks` - Create a new task
- `GET /api/tasks/{id}` - Get a specific task
- `PUT /api/tasks/{id}` - Update a specific task
- `DELETE /api/tasks/{id}` - Delete a specific task
- `PATCH /api/tasks/{id}/complete` - Toggle task completion status

## Authentication

All endpoints require a valid JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

The token should be obtained from the Better Auth frontend system.