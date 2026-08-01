from fastapi import APIRouter
from models.request_models import ChatRequest
from services.gemini_service import ask_gemini

router = APIRouter()


@router.post("/business")
def generate_business_plan(request: ChatRequest):

    history = [
        {
            "role": "user",
            "content": f"""
Business Idea:
{request.message}

Generate a professional Business Blueprint.

Include:

1. Business Summary
2. Mission
3. Vision
4. Target Audience
5. Business Model
6. Pricing Strategy
7. Unique Selling Proposition
8. SWOT Analysis
9. Marketing Strategy
10. 90-Day Roadmap
"""
        }
    ]

    reply = ask_gemini(history)

    return {
        "business_plan": reply
    }