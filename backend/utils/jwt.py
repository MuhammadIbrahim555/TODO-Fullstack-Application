import jwt
from datetime import datetime
from fastapi import HTTPException, status
from .config import settings


def decode_jwt_token(token: str) -> dict:
    """
    Decode and verify JWT token using the Better Auth secret
    """
    try:
        payload = jwt.decode(
            token,
            settings.better_auth_secret,
            algorithms=["HS256"]
        )
        return payload
    except jwt.ExpiredSignatureError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Token has expired"
        )
    except jwt.InvalidTokenError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid token"
        )


def extract_user_id_from_token(token: str) -> str:
    """
    Extract user ID from JWT token
    Better Auth typically uses 'userId' or 'sub' as the user identifier
    """
    payload = decode_jwt_token(token)
    
    # Try to get user ID from different possible claims
    user_id = payload.get("userId") or payload.get("sub") or payload.get("id")
    
    if not user_id:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Could not retrieve user ID from token"
        )
    
    return user_id