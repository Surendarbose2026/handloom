from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

import models
from database import engine, get_db
from schemas import MemberCreate

# Create tables
models.Base.metadata.create_all(bind=engine)


# Single FastAPI app
app = FastAPI()

# CORS (Vite frontend)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# -------------------------------
# MEMBER DETAILS (ERP CORE MODULE)
# -------------------------------

@app.post("/member-details")
def add_member(data: MemberCreate, db: Session = Depends(get_db)):
    member = models.MemberDetails(**data.dict())
    db.add(member)
    db.commit()
    db.refresh(member)
    return member


@app.get("/member-details")
def list_members(db: Session = Depends(get_db)):
    return db.query(models.MemberDetails).all()


@app.put("/member-details/{id}")
def update_member(id: int, data: MemberCreate, db: Session = Depends(get_db)):
    member = db.query(models.MemberDetails).filter(models.MemberDetails.id == id).first()
    if not member:
        raise HTTPException(status_code=404, detail="Member not found")

    for key, value in data.dict().items():
        setattr(member, key, value)

    db.commit()
    db.refresh(member)
    return member


@app.delete("/member-details/{id}")
def delete_member(id: int, db: Session = Depends(get_db)):
    member = db.query(models.MemberDetails).filter(models.MemberDetails.id == id).first()
    if not member:
        raise HTTPException(status_code=404, detail="Member not found")

    db.delete(member)
    db.commit()
    return {"message": "Member deleted successfully"}

@app.post("/design-cards")
def add_design_card(data: dict, db: Session = Depends(get_db)):
    card = models.DesignCard(**data)
    db.add(card)
    db.commit()
    db.refresh(card)
    return card

@app.get("/design-cards")
def list_design_cards(db: Session = Depends(get_db)):
    return db.query(models.DesignCard).all()


