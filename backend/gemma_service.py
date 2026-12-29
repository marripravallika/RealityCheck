
import os
from dotenv import load_dotenv
from google import genai

load_dotenv()

MODEL_NAME = "gemma-4-26b-a4b-it"


def get_gemma_client():
    api_key = os.getenv("GEMMA_API_KEY")

    if not api_key:
        raise RuntimeError(
            "GEMMA_API_KEY is missing. Configure it in the backend .env file."
        )

    return genai.Client(api_key=api_key)


def analyze_project(prompt: str) -> str:
    if not prompt or not prompt.strip():
        raise ValueError("Analysis prompt cannot be empty.")

    client = get_gemma_client()

    response = client.models.generate_content(
        model=MODEL_NAME,
        contents=prompt,
    )

    if not response.text:
        raise RuntimeError("Gemma returned an empty response.")

    return response.text
