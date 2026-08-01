from fastapi import (
    FastAPI,
    HTTPException
)

from fastapi.middleware.cors import (
    CORSMiddleware
)


from models.schemas import (
    ChatRequest,
    ChatResponse,
    LanguageRequest
)


from services.gemini_service import (
    analyze_business_conversation
)


from services.conversation_service import (
    add_message,
    get_history,
    update_language,
    get_language,
    update_business_profile,
    get_business_profile,
    clear_session
)


from services.language_service import (
    is_supported_language,
    get_speech_code,
    get_language_code,
    get_supported_languages
)


# ==================================
# CREATE FASTAPI APP
# ==================================

app = FastAPI(

    title="Yukee Business OS API",

    description=(
        "AI Business Co-Founder API "
        "for conversational business guidance, "
        "multilingual AI and voice support"
    ),

    version="1.0.0"

)


# ==================================
# CORS
# ==================================

app.add_middleware(

    CORSMiddleware,

    allow_origins=[

        "http://localhost:5173",

        "http://127.0.0.1:5173"

    ],

    allow_credentials=True,

    allow_methods=["*"],

    allow_headers=["*"]

)


# ==================================
# HOME
# ==================================

@app.get("/")
def home():

    return {

        "success": True,

        "message":
        "Yukee Business OS Backend is Running 🚀",

        "version":
        "1.0.0",

        "features": [

            "AI Business Chat",

            "Multilingual Support",

            "Voice Support",

            "Business Profile Analysis",

            "Conversation Memory"

        ]

    }


# ==================================
# HEALTH CHECK
# ==================================

@app.get("/api/health")
def health_check():

    return {

        "success": True,

        "status":
        "healthy",

        "service":
        "Yukee Business OS Backend"

    }


# ==================================
# GET SUPPORTED LANGUAGES
# ==================================

@app.get("/api/languages")
def get_languages():

    """
    Returns all languages supported
    by Yukee Business OS.

    Frontend can use this API to
    display the language selection screen.
    """

    try:

        languages = get_supported_languages()

        return {

            "success": True,

            "languages": languages

        }

    except Exception as e:

        raise HTTPException(

            status_code=500,

            detail=(
                f"Unable to load languages: "
                f"{str(e)}"
            )

        )


# ==================================
# CHAT API
# ==================================

@app.post(

    "/api/chat",

    response_model=ChatResponse

)
def chat(

    request: ChatRequest

):

    """
    Main AI Business Co-Founder endpoint.

    User sends a message.

    Backend:

    1. Validates language
    2. Saves selected language
    3. Saves user message
    4. Gets conversation history
    5. Sends history to Gemini
    6. Gets AI response
    7. Saves AI response
    8. Updates business profile
    9. Returns complete response
    """


    # --------------------------------
    # Validate Language
    # --------------------------------

    if not is_supported_language(

        request.language

    ):

        raise HTTPException(

            status_code=400,

            detail=(

                f"Unsupported language: "

                f"{request.language}"

            )

        )


    # --------------------------------
    # Save User Language
    # --------------------------------

    update_language(

        request.session_id,

        request.language

    )


    # --------------------------------
    # Save User Message
    # --------------------------------

    add_message(

        request.session_id,

        "user",

        request.message

    )


    # --------------------------------
    # Get Conversation History
    # --------------------------------

    history = get_history(

        request.session_id

    )


    # --------------------------------
    # Get Current Language
    # --------------------------------

    language = get_language(

        request.session_id

    )


    # --------------------------------
    # Send Conversation to Gemini
    # --------------------------------

    try:

        result = (

            analyze_business_conversation(

                history,

                language

            )

        )

    except Exception as e:

        print(

            "Gemini Error:",

            str(e)

        )

        # If Gemini fails,
        # return a friendly response

        return {

            "success": False,

            "reply": (

                "Sorry, I am having trouble "
                "connecting to the AI right now. "
                "Please try again."
            ),

            "language":
            language,

            "language_code":
            get_language_code(

                language

            ),

            "speech_code":
            get_speech_code(

                language

            ),

            "is_complete":
            False,

            "business_profile":
            get_business_profile(

                request.session_id

            )

        }


    # --------------------------------
    # Make Sure Result is Valid
    # --------------------------------

    if not isinstance(

        result,

        dict

    ):

        result = {

            "reply":
            str(result),

            "is_complete":
            False,

            "business_profile":
            {}

        }


    # --------------------------------
    # Get AI Reply
    # --------------------------------

    reply = result.get(

        "reply",

        "I am ready to help you build your business."

    )


    # --------------------------------
    # Save AI Reply
    # --------------------------------

    add_message(

        request.session_id,

        "assistant",

        reply

    )


    # --------------------------------
    # Update Business Profile
    # --------------------------------

    update_business_profile(

        request.session_id,

        result.get(

            "business_profile",

            {}

        )

    )


    # --------------------------------
    # Get Updated Profile
    # --------------------------------

    business_profile = (

        get_business_profile(

            request.session_id

        )

    )


    # --------------------------------
    # Return Response
    # --------------------------------

    return {

        "success":
        True,

        "reply":
        reply,

        "language":
        language,

        "language_code":
        get_language_code(

            language

        ),

        "speech_code":
        get_speech_code(

            language

        ),

        "is_complete":
        result.get(

            "is_complete",

            False

        ),

        "business_profile":
        business_profile

    }


# ==================================
# CHANGE LANGUAGE
# ==================================

@app.post(

    "/api/language"

)
def change_language(

    request: LanguageRequest

):

    """
    Changes the language of
    the current user session.

    This is used when the user
    selects a new language
    from the frontend.
    """


    # --------------------------------
    # Validate Language
    # --------------------------------

    if not is_supported_language(

        request.language

    ):

        raise HTTPException(

            status_code=400,

            detail=(

                f"Unsupported language: "

                f"{request.language}"

            )

        )


    # --------------------------------
    # Update Language
    # --------------------------------

    update_language(

        request.session_id,

        request.language

    )


    # --------------------------------
    # Get Language Information
    # --------------------------------

    language_code = (

        get_language_code(

            request.language

        )

    )


    speech_code = (

        get_speech_code(

            request.language

        )

    )


    # --------------------------------
    # Return Language Information
    # --------------------------------

    return {

        "success":
        True,

        "session_id":
        request.session_id,

        "language":
        request.language,

        "language_code":
        language_code,

        "speech_code":
        speech_code,

        "message": (

            "Language changed successfully"

        )

    }


# ==================================
# GET BUSINESS PROFILE
# ==================================

@app.get(

    "/api/business/{session_id}"

)
def get_business(

    session_id: str

):

    """
    Returns the current business
    profile created from the
    AI conversation.
    """


    profile = (

        get_business_profile(

            session_id

        )

    )


    return {

        "success":
        True,

        "session_id":
        session_id,

        "business_profile":
        profile

    }


# ==================================
# GET CONVERSATION HISTORY
# ==================================

@app.get(

    "/api/history/{session_id}"

)
def get_conversation(

    session_id: str

):

    """
    Returns all messages exchanged
    between the user and Yukee AI.
    """


    history = get_history(

        session_id

    )


    return {

        "success":
        True,

        "session_id":
        session_id,

        "history":
        history

    }


# ==================================
# GET CURRENT LANGUAGE
# ==================================

@app.get(

    "/api/language/{session_id}"

)
def get_current_language(

    session_id: str

):

    """
    Returns the currently selected
    language of the user session.
    """
