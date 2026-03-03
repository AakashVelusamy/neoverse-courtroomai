import google.generativeai as genai
import os
from dotenv import load_dotenv

load_dotenv()

api_key = os.getenv("GOOGLE_API_KEY")
if not api_key:
    print("Error: GOOGLE_API_KEY not found in .env")
    exit(1)

genai.configure(api_key=api_key)

print("--- AVAILABLE GEMINI MODELS ---")
try:
    for m in genai.list_models():
        if 'generateContent' in m.supported_generation_methods:
            print(f"Model Name: {m.name}")
            # print(f"Display Name: {m.display_name}")
            # print(f"Supported Methods: {m.supported_generation_methods}")
            # print("-" * 30)
except Exception as e:
    print(f"Error listing models: {e}")
