from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes.linkedin import router as linkedin_router
from routes.x import router as x_router

app = FastAPI(
    title="Social MCC API"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(
    linkedin_router,
    prefix="/linkedin",
    tags=["LinkedIn"]
)

app.include_router(
    x_router,
    prefix="/x",
    tags=["X"]
)


@app.get("/")
def home():
    return {
        "message": "Backend is working"
    }


@app.get("/health")
def health():
    return {
        "status": "ok"
    }