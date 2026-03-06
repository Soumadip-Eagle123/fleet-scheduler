from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from src.database import SessionLocal
from src.models.job_model import Job
from src.schemas.job_schema import JobCreate
from src.services.job_service import create_job

router = APIRouter()


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@router.post("/create_job")
def new_job(job: JobCreate, user_id: int, db: Session = Depends(get_db)):

    return create_job(db, job, user_id)


@router.get("/list")
def list_jobs(user_id: int, db: Session = Depends(get_db)):

    jobs = db.query(Job).filter(Job.user_id == user_id).all()

    return [
        {
            "job_id": j.id,
            "job_name": j.job_name,
            "required_capacity": j.required_capacity,
            "priority": j.priority,
            "assigned_vehicle_id": j.assigned_vehicle_id,
            "status": j.status
        }
        for j in jobs
    ]