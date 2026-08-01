from pydantic import BaseModel
from typing import Dict


class ChatRequest(BaseModel):

    session_id: str

    message: str

    language: str = "English"


class LanguageRequest(BaseModel):

    session_id: str

    language: str


class ChatResponse(BaseModel):

    success: bool

    reply: str

    language: str

    language_code: str

    speech_code: str

    is_complete: bool

    business_profile: Dict