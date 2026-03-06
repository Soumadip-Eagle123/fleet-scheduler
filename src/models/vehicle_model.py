from sqlalchemy import Column, Integer, String
from src.database import Base


class Vehicle(Base):

    __tablename__ = "vehicles"

    id = Column(Integer, primary_key=True, index=True)

    vehicle_name = Column(String)

    vehicle_type = Column(String)

    capacity = Column(Integer)

    health_score = Column(Integer)

    status = Column(String, default="available")