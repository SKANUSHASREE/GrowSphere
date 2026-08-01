# services/business_service.py


# ==========================================
# BUSINESS PROFILE FIELDS
# ==========================================

PROFILE_FIELDS = [

    "business_idea",

    "product_or_service",

    "target_customers",

    "location",

    "budget",

    "customer_problem",

    "usp",

    "goals",

    "scale",

    "marketing_preference"

]


# ==========================================
# CALCULATE BUSINESS READINESS
# ==========================================

def calculate_readiness_score(
    business_profile: dict
):

    """
    Calculates how complete the
    entrepreneur's business profile is.

    Score is based on the number of
    completed business profile fields.
    """

    total_fields = len(

        PROFILE_FIELDS

    )

    completed_fields = 0

    missing_fields = []


    for field in PROFILE_FIELDS:

        value = business_profile.get(

            field,

            ""

        )


        if value and str(value).strip():

            completed_fields += 1

        else:

            missing_fields.append(

                field

            )


    score = round(

        (

            completed_fields

            /

            total_fields

        )

        *

        100

    )


    # --------------------------------------
    # Determine Readiness Level
    # --------------------------------------

    if score >= 80:

        level = "Ready"

    elif score >= 50:

        level = "Almost Ready"

    elif score >= 30:

        level = "Getting Started"

    else:

        level = "Needs More Information"


    return {

        "score":
        score,

        "level":
        level,

        "completed_fields":
        completed_fields,

        "total_fields":
        total_fields,

        "missing_fields":
        missing_fields

    }


# ==========================================
# GENERATE BUSINESS BLUEPRINT PROMPT
# ==========================================

def create_blueprint_prompt(

    business_profile: dict,

    language: str = "English"

):

    """
    Creates a structured prompt for Gemini
    to generate a business blueprint.
    """


    return f"""

You are Yukee Business OS,
an expert AI Business Co-Founder.

Create a practical business blueprint
based on the following entrepreneur profile.

Respond in {language}.

Business Profile:

Business Idea:
{business_profile.get("business_idea", "")}

Product or Service:
{business_profile.get("product_or_service", "")}

Target Customers:
{business_profile.get("target_customers", "")}

Location:
{business_profile.get("location", "")}

Budget:
{business_profile.get("budget", "")}

Customer Problem:
{business_profile.get("customer_problem", "")}

Unique Selling Proposition:
{business_profile.get("usp", "")}

Business Goals:
{business_profile.get("goals", "")}

Scale:
{business_profile.get("scale", "")}

Marketing Preference:
{business_profile.get("marketing_preference", "")}


Create the following sections:

1. Business Summary

2. Target Customers

3. Products or Services

4. Unique Selling Proposition

5. Budget Allocation

6. Marketing Strategy

7. Launch Strategy

8. Growth Strategy

9. Risks and Challenges

10. First 5 Actions

Keep the recommendations practical,
simple and suitable for a first-time
entrepreneur.

Do not invent specific legal,
financial or market facts.

"""


# ==========================================
# GENERATE ROADMAP PROMPT
# ==========================================

def create_roadmap_prompt(

    business_profile: dict,

    language: str = "English"

):

    """
    Creates a prompt for generating
    an actionable business roadmap.
    """


    return f"""

You are Yukee Business OS,
an AI Business Co-Founder.

Create a simple actionable roadmap
for the following business.

Respond in {language}.

Business Idea:
{business_profile.get("business_idea", "")}

Product or Service:
{business_profile.get("product_or_service", "")}

Target Customers:
{business_profile.get("target_customers", "")}

Location:
{business_profile.get("location", "")}

Budget:
{business_profile.get("budget", "")}

Goals:
{business_profile.get("goals", "")}


Create exactly 5 practical steps.

For every step provide:

Step Number
Title
Description
Priority

Organize the roadmap as:

1. Start Now
2. Prepare
3. Launch
4. Get First Customers
5. Grow

Keep the advice practical
for a first-time entrepreneur.

Respond only in {language}.

"""