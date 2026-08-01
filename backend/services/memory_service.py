# Store all user conversations temporarily

sessions = {}


def save_message(session_id: str, role: str, content: str):
    """
    Save a message for a user session.
    """

    if session_id not in sessions:
        sessions[session_id] = []

    sessions[session_id].append({
        "role": role,
        "content": content
    })


def get_history(session_id: str):
    """
    Return conversation history.
    """

    return sessions.get(session_id, [])


def clear_history(session_id: str):
    """
    Clear conversation history.
    """

    if session_id in sessions:
        del sessions[session_id]