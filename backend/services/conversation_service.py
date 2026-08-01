sessions = {}


def create_session(session_id):

    if session_id not in sessions:

        sessions[session_id] = {

            "language": "English",

            "messages": [],

            "business_profile": {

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
            }
        }

    return sessions[session_id]


def get_session(session_id):

    return create_session(
        session_id
    )


def update_language(
    session_id,
    language
):

    session = get_session(
        session_id
    )

    session["language"] = language


def get_language(session_id):

    session = get_session(
        session_id
    )

    return session["language"]


def add_message(
    session_id,
    role,
    content
):

    session = get_session(
        session_id
    )

    session["messages"].append({

        "role": role,

        "content": content

    })


def get_history(session_id):

    session = get_session(
        session_id
    )

    return session["messages"]


def update_business_profile(
    session_id,
    profile
):

    session = get_session(
        session_id
    )

    current_profile = session[
        "business_profile"
    ]

    for key, value in profile.items():

        if value is not None:

            if str(value).strip() != "":

                current_profile[
                    key
                ] = value


def get_business_profile(
    session_id
):

    session = get_session(
        session_id
    )

    return session[
        "business_profile"
    ]


def clear_session(session_id):

    if session_id in sessions:

        del sessions[
            session_id
        ]