from fastapi import APIRouter, Depends, HTTPException, status
from typing import List
from sqlmodel import select
from sqlalchemy.ext.asyncio import AsyncSession

from ..schemas import TaskCreate, TaskRead, TaskUpdate, TaskToggleComplete
from ..models import Task, User
from ..dependencies import get_current_user, get_db_session


router = APIRouter()


@router.get("/tasks", response_model=List[TaskRead])
async def get_tasks(
    current_user_id: str = Depends(get_current_user),
    session: AsyncSession = Depends(get_db_session)
):
    """
    Get all tasks for the current user
    """
    statement = select(Task).where(Task.user_id == current_user_id)
    result = await session.execute(statement)
    tasks = result.scalars().all()
    
    return tasks


@router.post("/tasks", response_model=TaskRead, status_code=status.HTTP_201_CREATED)
async def create_task(
    task: TaskCreate,
    current_user_id: str = Depends(get_current_user),
    session: AsyncSession = Depends(get_db_session)
):
    """
    Create a new task for the current user
    """
    # Create task with the current user's ID
    db_task = Task(
        title=task.title,
        description=task.description,
        completed=task.completed,
        user_id=current_user_id
    )
    
    session.add(db_task)
    await session.commit()
    await session.refresh(db_task)
    
    return db_task


@router.get("/tasks/{task_id}", response_model=TaskRead)
async def get_task(
    task_id: int,
    current_user_id: str = Depends(get_current_user),
    session: AsyncSession = Depends(get_db_session)
):
    """
    Get a specific task by ID if it belongs to the current user
    """
    statement = select(Task).where(Task.id == task_id, Task.user_id == current_user_id)
    result = await session.execute(statement)
    task = result.scalar_one_or_none()
    
    if not task:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Task not found or does not belong to the current user"
        )
    
    return task


@router.put("/tasks/{task_id}", response_model=TaskRead)
async def update_task(
    task_id: int,
    task_update: TaskUpdate,
    current_user_id: str = Depends(get_current_user),
    session: AsyncSession = Depends(get_db_session)
):
    """
    Update a specific task if it belongs to the current user
    """
    statement = select(Task).where(Task.id == task_id, Task.user_id == current_user_id)
    result = await session.execute(statement)
    db_task = result.scalar_one_or_none()
    
    if not db_task:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Task not found or does not belong to the current user"
        )
    
    # Update only the fields that are provided
    if task_update.title is not None:
        db_task.title = task_update.title
    if task_update.description is not None:
        db_task.description = task_update.description
    if task_update.completed is not None:
        db_task.completed = task_update.completed
    
    await session.commit()
    await session.refresh(db_task)
    
    return db_task


@router.delete("/tasks/{task_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_task(
    task_id: int,
    current_user_id: str = Depends(get_current_user),
    session: AsyncSession = Depends(get_db_session)
):
    """
    Delete a specific task if it belongs to the current user
    """
    statement = select(Task).where(Task.id == task_id, Task.user_id == current_user_id)
    result = await session.execute(statement)
    db_task = result.scalar_one_or_none()
    
    if not db_task:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Task not found or does not belong to the current user"
        )
    
    await session.delete(db_task)
    await session.commit()
    
    return


@router.patch("/tasks/{task_id}/complete", response_model=TaskRead)
async def toggle_task_complete(
    task_id: int,
    toggle_data: TaskToggleComplete,
    current_user_id: str = Depends(get_current_user),
    session: AsyncSession = Depends(get_db_session)
):
    """
    Toggle the completion status of a task if it belongs to the current user
    """
    statement = select(Task).where(Task.id == task_id, Task.user_id == current_user_id)
    result = await session.execute(statement)
    db_task = result.scalar_one_or_none()
    
    if not db_task:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Task not found or does not belong to the current user"
        )
    
    # Toggle the completion status
    db_task.completed = toggle_data.completed
    
    await session.commit()
    await session.refresh(db_task)
    
    return db_task