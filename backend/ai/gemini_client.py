import os
from google import genai
from dotenv import load_dotenv

load_dotenv()

class GeminiAI:
    def __init__(self):
        api_key = os.getenv("GEMINI_API_KEY")
        if not api_key:
            raise ValueError("GEMINI_API_KEY not found in environment variables")
        self.client = genai.Client(api_key=api_key)
        self.model_name = "gemini-flash-latest"

    async def generate_content(self, prompt: str):
        try:
            response = self.client.models.generate_content(
                model=self.model_name,
                contents=prompt
            )
            return response.text
        except Exception as e:
            error_str = str(e)
            if "429" in error_str:
                return "Error: AI is currently busy (Rate Limit Exceeded). Please wait a few seconds and try again."
            return f"Error: {error_str}"

gemini_ai = GeminiAI()
