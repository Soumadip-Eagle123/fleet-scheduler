from pydantic import BaseModel


class JobCreate(BaseModel):

    job_name: str
    required_capacity: int
    priority: int