from fastapi import APIRouter
from models.schemas import QuizRequest
from ai.gemini_client import gemini_ai

router = APIRouter()

@router.post("/generate")
async def generate_quiz(request: QuizRequest):
    prompt = f"""
    Generate a quiz with {request.num_questions} {request.difficulty} difficulty questions about: {request.topic}. 
    Include a mix of MCQs and True/False questions.
    
    Return the response ONLY as a valid JSON array of objects. Do not include any other text.
    Each object must have these keys:
    - "question": string
    - "type": "MCQ" or "TF"
    - "options": list of strings (for MCQ, empty for TF)
    - "answer": string
    - "explanation": string
    
    Example format:
    [
      {{
        "question": "What is React?",
        "type": "MCQ",
        "options": ["A library", "A framework", "A language"],
        "answer": "A library",
        "explanation": "React is a JavaScript library for building user interfaces."
      }}
    ]
    """
    response_text = await gemini_ai.generate_content(prompt)
    
    # Simple JSON extraction in case AI wraps it in markdown blocks
    if "```json" in response_text:
        response_text = response_text.split("```json")[1].split("```")[0].strip()
    elif "```" in response_text:
        response_text = response_text.split("```")[1].split("```")[0].strip()
        
    import json
    try:
        quiz_data = json.loads(response_text)
        return {"quiz": quiz_data}
    except:
        # Fallback to returning raw text if JSON fails
        return {"quiz": response_text, "is_raw": True}
