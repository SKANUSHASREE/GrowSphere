SUPPORTED_LANGUAGES = {
    "English": {
        "code": "en",
        "speech_code": "en-IN",
        "name": "English"
    },

    "Tamil": {
        "code": "ta",
        "speech_code": "ta-IN",
        "name": "தமிழ்"
    },

    "Hindi": {
        "code": "hi",
        "speech_code": "hi-IN",
        "name": "हिन्दी"
    },

    "Telugu": {
        "code": "te",
        "speech_code": "te-IN",
        "name": "తెలుగు"
    },

    "Kannada": {
        "code": "kn",
        "speech_code": "kn-IN",
        "name": "ಕನ್ನಡ"
    },

    "Malayalam": {
        "code": "ml",
        "speech_code": "ml-IN",
        "name": "മലയാളം"
    }
}


def is_supported_language(language: str):

    return language in SUPPORTED_LANGUAGES


def get_language_code(language: str):

    if language in SUPPORTED_LANGUAGES:

        return SUPPORTED_LANGUAGES[
            language
        ]["code"]

    return "en"


def get_speech_code(language: str):

    if language in SUPPORTED_LANGUAGES:

        return SUPPORTED_LANGUAGES[
            language
        ]["speech_code"]

    return "en-IN"


def get_language_name(language: str):

    if language in SUPPORTED_LANGUAGES:

        return SUPPORTED_LANGUAGES[
            language
        ]["name"]

    return "English"


def get_supported_languages():

    return SUPPORTED_LANGUAGES


def get_language_instruction(language):

    return f"""
The user's selected language is {language}.

The user may type or speak using:
- Native script
- English
- Transliteration
- Mixed languages
- Informal language

Understand the meaning correctly.

Always respond in {language}.

Keep the response natural, simple,
friendly and easy to understand.

You are helping a first-time entrepreneur,
so avoid complex business terminology.
"""