from pydantic import BaseModel, Field
from typing import Dict


class ChatRequest(BaseModel):
    session_id: str = Field(
        ...,
        description="Unique ID for the user's conversation"
    )

    message: str = Field(
        ...,
        description="User's message"
    )

    language: str = Field(
        default="English",
        description="User's preferred language"
    )


class LanguageRequest(BaseModel):

    session_id: str

    language: str


class ChatResponse(BaseModel):

    success: bool

    reply: str

    language: str

    is_complete: bool

    business_profile: Dict