from sqlalchemy.orm import Session

from src.models.job_model import Job
from src.models.vehicle_model import Vehicle

from src.services.scheduler_service import choose_vehicle


def create_job(db: Session, job_data, user_id):

    job = Job(**job_data.dict(), user_id=user_id)

    db.add(job)
    db.commit()
    db.refresh(job)

    vehicles = db.query(Vehicle).filter(
        Vehicle.status == "available"
    ).all()

    vehicle = choose_vehicle(job, vehicles)

    if vehicle:

        job.assigned_vehicle_id = vehicle.id
        job.status = "assigned"

        vehicle.status = "busy"

        db.commit()

    return {
        "job_id": job.id,
        "job_name": job.job_name,
        "required_capacity": job.required_capacity,
        "priority": job.priority,
        "assigned_vehicle_id": job.assigned_vehicle_id,
        "status": job.status
    }