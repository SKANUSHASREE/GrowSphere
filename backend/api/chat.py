from fastapi import APIRouter
from models.request_models import ChatRequest
from services.memory_service import save_message, get_history
from services.gemini_service import ask_gemini

router = APIRouter()


@router.post("/chat")
def chat(request: ChatRequest):

    # Save user message
    save_message(
        request.session_id,
        "user",
        request.message
    )

    # Get previous conversation
    history = get_history(request.session_id)

    # Ask Gemini
    ai_response = ask_gemini(history)

    # Save AI response
    save_message(
        request.session_id,
        "assistant",
        ai_response
    )

    return {
        "reply": ai_response
    }