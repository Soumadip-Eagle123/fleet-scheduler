from sqlalchemy.orm import Session
from src.models.user_model import User
from src.utils.hashing import hash_password, verify_password


def register_user(db: Session, user):

    hashed = hash_password(user.password)

    new_user = User(
        username=user.username,
        email=user.email,
        hashed_password=hashed
    )

    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return {
        "user_id": new_user.id,
        "username": new_user.username,
        "email": new_user.email
    }


def login_user(db: Session, user):

    db_user = db.query(User).filter(
        User.username == user.username
    ).first()

    if not db_user:
        return {"error": "User not found"}

    if not verify_password(user.password, db_user.hashed_password):
        return {"error": "Invalid password"}

    return {
        "access_token": "demo_token",
        "user_id": db_user.id,
        "username": db_user.username
    }