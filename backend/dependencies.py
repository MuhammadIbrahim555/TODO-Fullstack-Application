from fastapi import Depends, HTTPException, status, Security
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from .utils.jwt import extract_user_id_from_token
from .db import get_db
from sqlalchemy.ext.asyncio import AsyncSession


security = HTTPBearer()


async def get_current_user(credentials: HTTPAuthorizationCredentials = Security(security)):
    """
    Dependency to get the current user from the JWT token
    """
    token = credentials.credentials
    
    try:
        user_id = extract_user_id_from_token(token)
        return user_id
    except Exception:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid authentication credentials",
            headers={"WWW-Authenticate": "Bearer"},
        )


async def get_db_session():
    """
    Dependency to get database session
    """
    async for session in get_db():
        yield session