import os
import json

from dotenv import load_dotenv
from google import genai

from services.language_service import (
    get_language_instruction
)


# --------------------------------
# Load environment variables
# --------------------------------

load_dotenv()


GEMINI_API_KEY = os.getenv(
    "GEMINI_API_KEY"
)


GEMINI_MODEL = os.getenv(
    "GEMINI_MODEL",
    "gemini-2.0-flash"
)


# --------------------------------
# Create Gemini Client
# --------------------------------

client = genai.Client(
    api_key=GEMINI_API_KEY
)


# --------------------------------
# Main AI Function
# --------------------------------

def analyze_business_conversation(

    history,

    language="English"

):

    language_instruction = (

        get_language_instruction(

            language

        )

    )


    # --------------------------------
    # AI System Prompt
    # --------------------------------

    system_prompt = f"""

You are Yukee Business OS.

You are an AI Business Co-Founder.

Your job is to help first-time entrepreneurs
turn their simple business idea into a
successful business.

{language_instruction}


Your main job is to conduct a natural
business discovery conversation.


You need to understand the following:

1. Business idea
2. Product or service
3. Target customers
4. Business location
5. Investment budget
6. Customer problem
7. Unique selling proposition
8. Business goals
9. Expected business scale
10. Marketing preference


IMPORTANT CONVERSATION RULES:

1. Ask only ONE question at a time.

2. Never ask a question that has already
   been answered.

3. Remember all previous user answers.

4. If the user provides multiple pieces
   of information in one message,
   remember all of them.

5. Ask only for information that is missing.

6. Be friendly and encouraging.

7. Keep responses short.

8. Avoid complicated business terminology.

9. Do not behave like a traditional form.

10. Behave like a friendly AI co-founder.

11. If the user gives an incomplete answer,
    ask a natural follow-up question.

12. If enough information is collected,
    mark is_complete as true.


BUSINESS PROFILE FIELDS:

- business_idea
- product_or_service
- target_customers
- location
- budget
- customer_problem
- usp
- goals
- scale
- marketing_preference


RETURN ONLY VALID JSON.

Do not use Markdown.

Return exactly this structure:


{{
    "reply": "Your response to the user",

    "is_complete": false,

    "business_profile": {{

        "business_idea": "",

        "product_or_service": "",

        "target_customers": "",

        "location": "",

        "budget": "",

        "customer_problem": "",

        "usp": "",

        "goals": "",

        "scale": "",

        "marketing_preference": ""

    }}
}}


"""


    # --------------------------------
    # Build Conversation
    # --------------------------------

    conversation = (

        system_prompt

        +

        "\n\nCONVERSATION HISTORY:\n"

    )


    for message in history:

        role = message.get(
            "role",
            "user"
        )

        content = message.get(
            "content",
            ""
        )

        conversation += (

            f"{role}: "

            f"{content}\n"

        )


    # --------------------------------
    # Call Gemini
    # --------------------------------

    try:

        response = (

            client.models.generate_content(

                model=GEMINI_MODEL,

                contents=conversation

            )

        )


        text = response.text.strip()


        # --------------------------------
        # Clean Markdown JSON
        # --------------------------------

        if text.startswith(
            "```json"
        ):

            text = text[
                7:
            ]


        if text.startswith(
            "```"
        ):

            text = text[
                3:
            ]


        if text.endswith(
            "```"
        ):

            text = text[
                :-3
            ]


        text = text.strip()


        # --------------------------------
        # Convert JSON string to Python
        # --------------------------------

        result = json.loads(
            text
        )


        # --------------------------------
        # Ensure required fields
        # --------------------------------

        if "reply" not in result:

            result[
                "reply"
            ] = "Could you tell me more about your business idea?"


        if "is_complete" not in result:

            result[
                "is_complete"
            ] = False


        if "business_profile" not in result:

            result[
                "business_profile"
            ] = {}


        return result


    except json.JSONDecodeError:

        # If Gemini returns normal text
        # instead of JSON

        return {

            "reply": text,

            "is_complete": False,

            "business_profile": {}

        }


    except Exception as e:

        print(
            "Gemini Error:",
            str(e)
        )


        return {

            "reply":
            "Sorry, I am having trouble connecting to the AI right now. Please try again.",

            "is_complete": False,

            "business_profile": {},

            "error": str(e)

        }