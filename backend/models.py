from sqlalchemy import Column, Integer, String, Date, Float
from database import Base

class MemberDetails(Base):
    __tablename__ = "member_details"

    id = Column(Integer, primary_key=True, index=True)
    member_no = Column(Integer, unique=True, nullable=False)
    member_name = Column(String, nullable=False)
    guardian_name = Column(String)   # Husband / Father
    gender = Column(String)
    dob = Column(String)              # keep string for now (simple)
    aadhar = Column(String)
    address = Column(String)

class DesignCard(Base):
    __tablename__ = "design_cards"

    id = Column(Integer, primary_key=True)

    product_type = Column(String)
    product_variety = Column(String)

    warp_yarn = Column(String)
    warp_kg = Column(Float)

    weft_yarn = Column(String)
    weft_kg = Column(Float)

    extra_warp_yarn = Column(String)
    extra_warp_kg = Column(Float)

    extra_weft_yarn = Column(String)
    extra_weft_kg = Column(Float)


