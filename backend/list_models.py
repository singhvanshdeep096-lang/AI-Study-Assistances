import os
from google import genai
from dotenv import load_dotenv

load_dotenv()

api_key = os.getenv("GEMINI_API_KEY")
client = genai.Client(api_key=api_key)

print("Flash models:")
for model in client.models.list():
    if "flash" in model.name:
        print(f"Name: {model.name}")
