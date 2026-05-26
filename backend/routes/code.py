from fastapi import APIRouter, HTTPException
from models.schemas import CodeRequest
from ai.gemini_client import gemini_ai

router = APIRouter()

@router.post("/analyze")
async def analyze_code(request: CodeRequest):
    try:
        prompt = f"""
        Analyze the following code:
        
        ```
        {request.code}
        ```
        
        Please provide:
        1. An explanation of what the code does.
        2. Identification of any potential errors or bugs.
        3. Suggestions for optimization or better practices.
        4. A fixed/optimized version of the code if necessary.
        
        Format the response clearly with headings.
        """
        response = await gemini_ai.generate_content(prompt)
        return {"analysis": response}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
