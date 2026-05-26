from sqlalchemy import Column, Integer, String, Text, DateTime, JSON
from database import Base
import datetime

class DBNote(Base):
    __tablename__ = "notes"
    
    id = Column(Integer, primary_key=True, index=True)
    filename = Column(String)
    content = Column(Text)
    summary = Column(Text, nullable=True)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

class DBQuiz(Base):
    __tablename__ = "quizzes"
    
    id = Column(Integer, primary_key=True, index=True)
    topic = Column(String)
    content = Column(Text) # The generated quiz markdown
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

class DBStudyPlan(Base):
    __tablename__ = "study_plans"
    
    id = Column(Integer, primary_key=True, index=True)
    subjects = Column(JSON)
    plan = Column(Text)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

class DBChatHistory(Base):
    __tablename__ = "chat_history"
    
    id = Column(Integer, primary_key=True, index=True)
    role = Column(String) # 'user' or 'bot'
    message = Column(Text)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)
