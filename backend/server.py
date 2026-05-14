from fastapi import FastAPI, APIRouter, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
from pathlib import Path
from pydantic import BaseModel, EmailStr
from datetime import datetime
import os
import logging

from sqlalchemy import (
    create_engine,
    Column,
    String,
    Text,
    DateTime,
    Integer,
)

from sqlalchemy.orm import declarative_base
from sqlalchemy.orm import sessionmaker

# ================= LOAD ENV =================

ROOT_DIR = Path(__file__).parent

load_dotenv(ROOT_DIR / ".env")

# ================= LOGGING =================

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s - %(levelname)s - %(message)s"
)

logger = logging.getLogger(__name__)

# ================= DATABASE =================

DATABASE_URL = os.getenv("DATABASE_URL")

if not DATABASE_URL:
    raise ValueError("DATABASE_URL environment variable is missing")

# Required for Render PostgreSQL
if DATABASE_URL.startswith("postgres://"):
    DATABASE_URL = DATABASE_URL.replace(
        "postgres://",
        "postgresql://",
        1
    )

engine = create_engine(
    DATABASE_URL,
    pool_pre_ping=True
)

SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine
)

Base = declarative_base()

# ================= FASTAPI =================

app = FastAPI()

api_router = APIRouter(prefix="/api")

# ================= DATABASE MODEL =================

class ContactFormDB(Base):

    __tablename__ = "contact_forms"

    id = Column(
        Integer,
        primary_key=True,
        index=True,
        autoincrement=True
    )

    name = Column(
        String(255),
        nullable=False
    )

    email = Column(
        String(255),
        nullable=False
    )

    subject = Column(
        String(255),
        nullable=False
    )

    message = Column(
        Text,
        nullable=False
    )

    timestamp = Column(
        DateTime,
        default=datetime.utcnow
    )

# Create table automatically
Base.metadata.create_all(bind=engine)

# ================= PYDANTIC MODEL =================

class ContactFormCreate(BaseModel):

    name: str
    email: EmailStr
    subject: str
    message: str

# ================= ROUTES =================

@api_router.get("/")
def root():

    return {
        "message": "API Running Successfully"
    }

@api_router.post("/contact")
def submit_contact_form(contact: ContactFormCreate):

    db = SessionLocal()

    try:

        new_contact = ContactFormDB(
            name=contact.name,
            email=contact.email,
            subject=contact.subject,
            message=contact.message,
        )

        db.add(new_contact)

        db.commit()

        db.refresh(new_contact)

        logger.info(
            f"New contact form submitted by {contact.email}"
        )

        return {
            "success": True,
            "message": "Message submitted successfully"
        }

    except Exception as e:

        db.rollback()

        logger.error(
            f"Contact form submission failed: {e}"
        )

        raise HTTPException(
            status_code=500,
            detail="Failed to submit contact form"
        )

    finally:

        db.close()

@api_router.get("/contact")
def get_contacts():

    db = SessionLocal()

    try:

        contacts = db.query(ContactFormDB).all()

        response = []

        for contact in contacts:

            response.append({
                "id": contact.id,
                "name": contact.name,
                "email": contact.email,
                "subject": contact.subject,
                "message": contact.message,
                "timestamp": contact.timestamp,
            })

        return response

    except Exception as e:

        logger.error(
            f"Fetching contacts failed: {e}"
        )

        raise HTTPException(
            status_code=500,
            detail="Failed to fetch contacts"
        )

    finally:

        db.close()

# ================= ROUTER =================

app.include_router(api_router)

# ================= CORS =================

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ================= HEALTH CHECK =================

@app.get("/")
def health_check():

    return {
        "status": "Backend Running"
    }