from services.gemini_service import ask_gemini

history = [
    {
        "role": "user",
        "content": "Hello"
    }
]

response = ask_gemini(history)

print(response)