from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes import chat, notes, quiz, study, code
from database import engine
from models import db_models
import uvicorn
from dotenv import load_dotenv
import os

# Create Database Tables
db_models.Base.metadata.create_all(bind=engine)

load_dotenv()

app = FastAPI(title="AI Study Assistant API", description="Backend for AI-powered study tools", version="1.0.0")

# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify your frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include Routes
app.include_router(chat.router, prefix="/api/chat", tags=["AI Chat"])
app.include_router(notes.router, prefix="/api/notes", tags=["Notes & PDF"])
app.include_router(quiz.router, prefix="/api/quiz", tags=["Quiz Generation"])
app.include_router(study.router, prefix="/api/study", tags=["Study Planner"])
app.include_router(code.router, prefix="/api/code", tags=["Code Helper"])

@app.get("/")
async def root():
    return {"message": "Welcome to the AI Study Assistant API"}

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
