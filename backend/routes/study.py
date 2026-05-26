from fastapi import APIRouter
from models.schemas import StudyPlanRequest
from ai.gemini_client import gemini_ai

router = APIRouter()

@router.post("/planner")
async def create_study_plan(request: StudyPlanRequest):
    subjects_str = ", ".join(request.subjects)
    prompt = f"Create a detailed study schedule for a student who has these subjects: {subjects_str}. The exam date is {request.exam_date} and they have {request.available_hours} hours available per day. Provide a daily breakdown and revision strategy."
    response = await gemini_ai.generate_content(prompt)
    return {"plan": response}
