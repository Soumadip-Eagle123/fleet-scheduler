from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from src.database import SessionLocal
from src.schemas.vehicle_schema import VehicleCreate
from src.services.vehicle_service import add_vehicle

router = APIRouter()


def get_db():

    db = SessionLocal()

    try:
        yield db
    finally:
        db.close()


@router.post("/add_vehicle")
def create_vehicle(vehicle: VehicleCreate, user_id: int, db: Session = Depends(get_db)):

    return add_vehicle(db, vehicle)