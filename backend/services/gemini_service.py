import os
import json

from dotenv import load_dotenv
from anthropic import Anthropic

from services.language_service import get_language_instruction


# --------------------------------
# Load environment variables
# --------------------------------

load_dotenv()

ANTHROPIC_API_KEY = os.getenv("ANTHROPIC_API_KEY")

CLAUDE_MODEL = os.getenv(
    "CLAUDE_MODEL",
    "claude-sonnet-4-5-20250929"
)


# --------------------------------
# Create Claude Client
# --------------------------------

client = Anthropic(
    api_key=ANTHROPIC_API_KEY
)


# --------------------------------
# Main AI Function
# --------------------------------

def analyze_business_conversation(
    history,
    language="English"
):

    language_instruction = get_language_instruction(language)


    system_prompt = f"""
You are Yukee Business OS.

You are an AI Business Co-Founder.

Your job is to help first-time entrepreneurs
turn their simple business idea into a successful business.

{language_instruction}


You need to understand:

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


Rules:

1. Ask only ONE question at a time.

2. Do not ask questions that are already answered.

3. Remember previous answers.

4. If the user gives multiple details, remember all of them.

5. Ask only missing information.

6. Be friendly.

7. Keep answers short.

8. Do not behave like a form.

9. Behave like a business co-founder.

10. Return ONLY valid JSON.

Return exactly this format:

{{
    "reply": "",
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


    try:

        print("Using model:", CLAUDE_MODEL)
        print("USER HISTORY:", history)


        response = client.messages.create(

            model=CLAUDE_MODEL,

            max_tokens=1000,

            system=system_prompt,

            messages=history

        )


        text = response.content[0].text


        # Remove markdown if Claude adds it

        if text.startswith("```json"):
            text = text[7:]

        if text.startswith("```"):
            text = text[3:]

        if text.endswith("```"):
            text = text[:-3]


        text = text.strip()


        result = json.loads(text)


        if "reply" not in result:
            result["reply"] = "Tell me more about your business idea."


        if "is_complete" not in result:
            result["is_complete"] = False


        if "business_profile" not in result:
            result["business_profile"] = {}


        return result


    except json.JSONDecodeError:

        return {

            "reply": text,

            "is_complete": False,

            "business_profile": {}

        }


    except Exception as e:

        print("Claude Error:", str(e))

        return {

            "reply": "Sorry, I am having trouble connecting to the AI right now.",

            "is_complete": False,

            "business_profile": {},

            "error": str(e)

        }