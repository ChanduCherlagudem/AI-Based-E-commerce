import os
from pathlib import Path

from dotenv import load_dotenv

load_dotenv(Path(__file__).resolve().parent / ".env")

groq_key = os.getenv("GROQ_API_KEY")
if groq_key:
    print(f"OK GROQ_API_KEY is set: {groq_key[:10]}...***")
else:
    print("ERROR GROQ_API_KEY is NOT set")
