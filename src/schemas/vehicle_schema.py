from pydantic import BaseModel


class VehicleCreate(BaseModel):

    vehicle_name: str
    vehicle_type: str
    capacity: int
    health_score: int