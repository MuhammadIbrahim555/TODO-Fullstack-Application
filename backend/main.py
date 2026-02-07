from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from db import create_db_and_tables
from routes.tasks import router as tasks_router


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Create database tables on startup
    await create_db_and_tables()
    yield
    # Cleanup on shutdown if needed


app = FastAPI(lifespan=lifespan)

# Add CORS middleware for frontend origin
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # Frontend origin
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include the task routes
app.include_router(tasks_router, prefix="/api", tags=["tasks"])


@app.get("/health")
async def health_check():
    return {"status": "healthy"}