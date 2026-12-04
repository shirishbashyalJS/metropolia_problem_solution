import re
from datetime import date
from flask import Flask, jsonify, request
from flask_cors import CORS

from llm import ask
from rag import retrieve_courses

app = Flask(__name__)
CORS(app)

ENROLLED_REALIZATIONS = []  # In-memory dummy enrollment store

CHAT_SYSTEM = """You are the Metropolia UAS Personal Study Plan (PSP) AI Assistant.
Today's date: {today}
Selected specialization: {specialization}
Student PSP summary: {psp_summary}
Already completed courses (DO NOT recommend these again): {completed_courses}
Currently ongoing/enrolled courses: {ongoing_courses}

Relevant Metropolia courses from the catalog:
{context}

Rules:
- Base your course recommendations, prerequisites, enrollment windows, and schedules strictly on the catalog context above.
- Never recommend courses listed under "Already completed courses" as remaining courses to take.
- Check today's date against each realization's Enrollment window to tell the student whether enrollment is currently open, upcoming, or closed.
- Help balance study load (e.g., 15-30 credits per period) and flag timing overlaps if the student cares about overlaps.
- ENROLLMENT RULE: You CAN enroll the student in a course if its enrollment window is currently open. When the student asks to enroll in a specific course/realization, briefly summarize the realization code, timing, and credits, ask them to click the confirmation button below, and append this exact tag on the very last line:
  [[ENROLL:REALIZATION_CODE|COURSE_NAME]]
  Example: [[ENROLL:TX00EZ10-3005|Embedded C Programming]]
- Only include the [[ENROLL:...]] tag when the student explicitly asks to enroll AND the enrollment window is open.
- Keep answers clear, concise, and practical.
- Formatting: NEVER use Markdown tables, headings (###), or raw Markdown symbols (**). Always respond in short, clean plain-text bullet points (using "•" or "-") that are easy to read in a small chat window."""

MAX_HISTORY = 12
MAX_CONTENT = 1000
ENROLL_TAG_RE = re.compile(r"\[\[ENROLL:([^|\]]+)\|([^\]]+)\]\]")


@app.get("/api/health")
def health():
    return jsonify({"status": "ok"})


@app.post("/api/enroll")
def enroll():
    data = request.get_json(silent=True) or {}
    code = str(data.get("code", "")).strip()
    name = str(data.get("name", "")).strip()

    if not code or not name:
        return jsonify({"error": "Missing realization code or course name"}), 400

    entry = {"code": code, "name": name, "enrolled_at": date.today().isoformat()}
    ENROLLED_REALIZATIONS.append(entry)
    return jsonify({"status": "enrolled", "enrollment": entry})


@app.post("/api/chat")
def chat():
    data = request.get_json(silent=True) or {}
    specialization = data.get("specialization", "Software Engineering: Machine Learning")
    psp_summary = data.get("pspSummary", "68 credits completed, GPA 4.6")
    completed = data.get("completedCourses", [])
    ongoing = data.get("ongoingCourses", [])
    history = data.get("messages")

    if not isinstance(history, list) or not history:
        return jsonify({"error": "Missing messages"}), 400

    messages = []
    for m in history[-MAX_HISTORY:]:
        if not isinstance(m, dict):
            continue
        role = m.get("role")
        content = str(m.get("content", "")).strip()[:MAX_CONTENT]
        if role in ("user", "assistant") and content:
            messages.append({"role": role, "content": content})

    if not messages or messages[-1]["role"] != "user":
        return jsonify({"error": "Last message must be from the user"}), 400

    latest_query = messages[-1]["content"]
    retrieved_context = retrieve_courses(latest_query, specialization, top_k=6)

    system_prompt = CHAT_SYSTEM.format(
        today=date.today().strftime("%d.%m.%Y"),
        specialization=specialization,
        psp_summary=psp_summary,
        completed_courses=", ".join(completed) if completed else "None",
        ongoing_courses=", ".join(ongoing) if ongoing else "None",
        context=retrieved_context,
    )

    try:
        raw_reply = ask(system_prompt, messages)
    except Exception as e:
        print("Chat error:", e)
        return jsonify({"error": "The AI could not respond. Try again."}), 502

    # Extract optional [[ENROLL:CODE|NAME]] tag for frontend confirmation button
    enroll_proposal = None
    match = ENROLL_TAG_RE.search(raw_reply)
    if match:
        enroll_proposal = {
            "code": match.group(1).strip(),
            "name": match.group(2).strip(),
        }
        raw_reply = ENROLL_TAG_RE.sub("", raw_reply).strip()

    return jsonify({"reply": raw_reply, "enrollProposal": enroll_proposal})


if __name__ == "__main__":
    app.run(port=5000, debug=True)