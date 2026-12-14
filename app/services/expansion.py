# app/services/expansion.py

EXPANSION_DICT = {
    "ev": [
        "electric vehicle",
        "battery",
        "fame scheme",
        "ev manufacturing",
    ],
    "electric vehicle": [
        "ev",
        "battery",
        "fame scheme",
    ],
    "renewable": [
        "solar",
        "wind",
        "green energy",
    ],
    "semiconductor": [
        "chip",
        "electronics",
        "fab",
    ],
    "inflation": [
        "cpi",
        "price",
    ],
}

def expand_query(query: str) -> list[str]:
    """
    ユーザーの検索語を拡張する
    """

    expanded = [query]

    query_lower = query.lower()

    for key, values in EXPANSION_DICT.items():
        if key in query_lower:
            expanded.extend(values)

    # 重複を削除しつつ順番を維持
    return list(dict.fromkeys(expanded))

#print(expand_query("India EV policy"))