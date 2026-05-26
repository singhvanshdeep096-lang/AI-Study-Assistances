from fastapi import APIRouter, UploadFile, File, HTTPException
from ai.gemini_client import gemini_ai
import shutil
import os
from pypdf import PdfReader

from models.schemas import NoteSummaryRequest

router = APIRouter()

UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)

@router.post("/upload")
async def upload_notes(file: UploadFile = File(...)):
    if not file.filename.endswith(".pdf"):
        raise HTTPException(status_code=400, detail="Only PDF files are supported")
    
    file_path = os.path.join(UPLOAD_DIR, file.filename)
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)
    
    # Extract text from PDF
    reader = PdfReader(file_path)
    text = ""
    for page in reader.pages:
        text += page.extract_text()
    
    return {"filename": file.filename, "content_preview": text[:500], "full_text": text}

@router.post("/summarize")
async def summarize_notes(request: NoteSummaryRequest):
    prompt = f"Summarize the following notes concisely with key bullet points:\n\n{request.content}"
    response = await gemini_ai.generate_content(prompt)
    return {"summary": response}
