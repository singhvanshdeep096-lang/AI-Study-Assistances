# AI Study Assistant & Smart Doubt Solver

A modern AI-powered web app for students to study smarter.

## Features
- **AI Chat Tutor**: Ask questions and get instant explanations.
- **PDF/Notes Upload**: Upload PDFs to summarize and extract key points.
- **Quiz Generator**: Generate MCQs and quizzes from your notes. (WIP)
- **Study Planner**: Create optimized study schedules. (WIP)
- **AI Code Helper**: Debug and optimize your code. (WIP)

## Tech Stack
- **Frontend**: React, Tailwind CSS, Axios, Lucide Icons, Framer Motion
- **Backend**: FastAPI, Google GenAI (Gemini), Pydantic
- **AI**: Google Gemini 2.0 Flash

## Setup Instructions

### Backend Setup
1. Navigate to the `backend` folder.
2. Create a `.env` file and add your `GEMINI_API_KEY`.
3. Install dependencies: `pip install -r requirements.txt`
4. Run the server: `python main.py` or `uvicorn main:app --reload`

### Frontend Setup
1. Navigate to the `frontend` folder.
2. Install dependencies: `npm install`
3. Start the development server: `npm run dev`

## UI Design
The project features a **Premium Dark Mode** UI with **Glassmorphism** effects and a responsive layout.
