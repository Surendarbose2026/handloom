from pydantic import BaseModel, validator
import re

class MemberCreate(BaseModel):
    member_no: int
    member_name: str
    guardian_name: str | None = None
    gender: str
    dob: str
    aadhar: str
    address: str

    @validator("member_name")
    def name_only_alpha(cls, v):
        if not re.match(r"^[A-Za-z\s]+$", v):
            raise ValueError("Name must contain only alphabets")
        return v

    @validator("aadhar")
    def aadhar_12_digits(cls, v):
        if not re.match(r"^\d{12}$", v):
            raise ValueError("Aadhar must be exactly 12 digits")
        return v
