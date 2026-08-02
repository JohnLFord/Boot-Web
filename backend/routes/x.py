from fastapi import APIRouter

router = APIRouter()


@router.get("/login")
def x_login():
    return {
        "message": "X login endpoint"
    }


@router.get("/callback")
def x_callback():
    return {
        "message": "X callback endpoint"
    }
