from sqlalchemy import Column, Integer, String, ForeignKey
from src.database import Base


class Job(Base):

    __tablename__ = "jobs"

    id = Column(Integer, primary_key=True, index=True)

    job_name = Column(String)

    required_capacity = Column(Integer)

    priority = Column(Integer)

    assigned_vehicle_id = Column(
        Integer,
        ForeignKey("vehicles.id"),
        nullable=True
    )

    # NEW FIELD
    user_id = Column(Integer, ForeignKey("users.id"))

    status = Column(String, default="pending")