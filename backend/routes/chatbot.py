from fastapi import APIRouter, Depends
from pydantic import BaseModel
from typing import List, Optional, Dict
from sqlalchemy.orm import Session
import json

from backend.database.connection import get_db
from backend.models.models import Settings
from backend.services.chatbot_service import ask_ai

router = APIRouter(prefix="/chatbot", tags=["AI Chatbot"])


class ChatMessage(BaseModel):
    role: str
    content: str


class ChatRequest(BaseModel):
    question: Optional[str] = None
    messages: Optional[List[ChatMessage]] = None


@router.post("/ask")
def chatbot(request: ChatRequest, db: Session = Depends(get_db)):
    # Retrieve system settings to fetch the saved Gemini/OpenAI API key
    settings = db.query(Settings).filter(Settings.id == 1).first()
    api_key = None
    if settings and settings.apiKeys:
        try:
            keys_dict = json.loads(settings.apiKeys)
            api_key = keys_dict.get("gemini")
            if not api_key:
                api_key = keys_dict.get("openai")
        except Exception:
            pass

    # Filter out mock placeholder keys
    if api_key:
        is_placeholder = (
            api_key.startswith("sk-proj-***") or
            api_key.startswith("AIzaSy***") or
            "sk-proj-****************" in api_key or
            "AIzaSy****************" in api_key
        )
        if is_placeholder:
            api_key = None


    # Handle incoming messages list or fallback to single question
    messages_payload = None
    if request.messages:
        messages_payload = [msg.model_dump() for msg in request.messages]
    
    answer = ask_ai(
        question=request.question,
        messages=messages_payload,
        api_key=api_key
    )
    
    return {
        "answer": answer
    }