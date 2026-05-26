from fastapi import APIRouter, HTTPException, Depends
from models.schemas import ChatRequest, ChatResponse
from ai.gemini_client import gemini_ai
from sqlalchemy.orm import Session
from database import get_db
from models.db_models import DBChatHistory

router = APIRouter()

@router.post("/", response_model=ChatResponse)
async def chat_with_ai(request: ChatRequest, db: Session = Depends(get_db)):
    try:
        # Save user message
        user_db_msg = DBChatHistory(role="user", message=request.message)
        db.add(user_db_msg)
        
        # Simple implementation for now, can be expanded for full history
        prompt = f"User: {request.message}"
        response_text = await gemini_ai.generate_content(prompt)
        
        # Save bot response
        bot_db_msg = DBChatHistory(role="bot", message=response_text)
        db.add(bot_db_msg)
        db.commit()
        
        return ChatResponse(response=response_text)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
