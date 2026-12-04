import json
import math
import os
import re
from collections import Counter

DATA_PATH = os.path.join(os.path.dirname(__file__), "data", "metropolia_courses_data.json")

with open(DATA_PATH, "r", encoding="utf-8") as f:
    COURSES = json.load(f)["courses"]


def format_course_text(c):
    """Turn a course JSON object into a clean text block for LLM context."""
    realizations_lines = []
    for r in c.get("realizations", []):
        realizations_lines.append(
            f"  - Code: {r['code']} | Lang: {r['teaching_language']} | "
            f"Enrollment: {r['enrollment']} | Timing: {r['timing']}"
        )
    realizations_str = "\n".join(realizations_lines) or "  - No realizations listed"

    return (
        f"Course: {c['course_code']} {c['name']} ({c['credits']} credits)\n"
        f"Category: {c['category']}\n"
        f"Prerequisites: {c.get('prerequisites', 'None')}\n"
        f"Objectives: {c.get('objectives', '')}\n"
        f"Content: {', '.join(c.get('content', []))}\n"
        f"Additional info: {c.get('additional_info', '')}\n"
        f"Realizations:\n{realizations_str}"
    )


def tokenize(text):
    return re.findall(r"[a-z0-9]+", text.lower())


COURSE_TEXTS = [format_course_text(c) for c in COURSES]
COURSE_TOKENS = [tokenize(t) for t in COURSE_TEXTS]


def retrieve_courses(query, specialization, top_k=6):
    """Filter by specialization, then rank courses using pure-Python BM25."""
    valid_indices = [
        i for i, c in enumerate(COURSES)
        if specialization in c.get("specializations", [])
    ]
    if not valid_indices:
        valid_indices = list(range(len(COURSES)))

    query_tokens = tokenize(query)
    docs = [COURSE_TOKENS[i] for i in valid_indices]
    n_docs = len(docs)
    avg_dl = sum(len(d) for d in docs) / max(n_docs, 1)

    # Document frequency for each query term
    df = {}
    for term in set(query_tokens):
        df[term] = sum(1 for d in docs if term in d)

    k1, b = 1.5, 0.75
    scored = []
    for idx, doc in zip(valid_indices, docs):
        tf = Counter(doc)
        doc_len = len(doc)
        score = 0.0
        for term in query_tokens:
            if term not in tf:
                continue
            idf = math.log((n_docs - df[term] + 0.5) / (df[term] + 0.5) + 1.0)
            freq = tf[term]
            score += idf * (freq * (k1 + 1)) / (freq + k1 * (1 - b + b * doc_len / max(avg_dl, 1)))
        scored.append((score, idx))

    scored.sort(key=lambda x: x[0], reverse=True)
    top_indices = [idx for _, idx in scored[:top_k]]

    return "\n\n---\n\n".join(COURSE_TEXTS[i] for i in top_indices)