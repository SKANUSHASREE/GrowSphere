import json


def get_schemes():

    with open("schemes.json", "r", encoding="utf-8") as file:
        return json.load(file)


def search_schemes(keyword):

    data = get_schemes()

    result = []

    keyword = keyword.lower()

    for scheme in data:

        text = (
            scheme["name"] +
            scheme["description"] +
            scheme["category"]
        ).lower()

        if keyword in text:
            result.append(scheme)

    return result