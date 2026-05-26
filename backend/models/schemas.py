from pydantic import BaseModel
from typing import List, Optional

class ChatRequest(BaseModel):
    message: str
    history: Optional[List[dict]] = []

class ChatResponse(BaseModel):
    response: str

class NoteSummaryRequest(BaseModel):
    content: str

class QuizRequest(BaseModel):
    topic: str
    num_questions: int = 5
    difficulty: str = "medium"

class StudyPlanRequest(BaseModel):
    subjects: List[str]
    exam_date: str
    available_hours: int

class CodeRequest(BaseModel):
    code: str
    language: Optional[str] = "python"
