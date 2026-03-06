from sqlalchemy.orm import Session
from src.models.vehicle_model import Vehicle


def add_vehicle(db: Session, vehicle):

    new_vehicle = Vehicle(**vehicle.dict())

    db.add(new_vehicle)
    db.commit()
    db.refresh(new_vehicle)

    return new_vehicle


def get_available_vehicles(db: Session):

    return db.query(Vehicle).filter(
        Vehicle.status == "available"
    ).all()