from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from src.database import Base, engine
from src.routes import auth_routes
from src.routes import vehicle_routes
from src.routes import job_routes


Base.metadata.create_all(bind=engine)

app = FastAPI()


# CORS FIX
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],   # allow frontend
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


app.include_router(auth_routes.router, prefix="/auth")
app.include_router(vehicle_routes.router, prefix="/vehicle")
app.include_router(job_routes.router, prefix="/job")