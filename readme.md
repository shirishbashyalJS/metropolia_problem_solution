# Metropolia PSP AI Assistant

An AI-powered Personal Study Plan (PSP) assistant built for **Metropolia University of Applied Sciences** students. It integrates a React-based PSP interface with a Python **Flask** backend, a **BM25 Retrieval-Augmented Generation (RAG)** pipeline over a structured 240-ECTS course catalog, and an LLM (`openai/gpt-oss-120b` via Groq) to help students discover upcoming courses, balance their study load, and enroll in open realizations with one-click confirmation.

---

## Problem Statement

Navigating a 240-credit curriculum across multiple specializations, prerequisites, teaching languages, and overlapping enrollment windows can be overwhelming for students. This prototype demonstrates how an embedded AI assistant inside the PSP portal can:

- Filter recommendations strictly to the student's **selected specialization** and **uncompleted courses**.
- Check **live enrollment windows** and **study periods** against the current date.
- Suggest a **balanced study load** (15–30 ECTS per period) and flag scheduling overlaps.
- Handle **human-in-the-loop course enrollment** by clarifying realization codes and requiring explicit user confirmation before updating the PSP status.

---

## Screenshots

### 1. PSP Overview & Specialization Selector
Switch between all four 240-ECTS IT specializations and view completed (`✓`), ongoing (`◎`), and planned (`◷`) courses alongside the floating **AI** assistant button.

![PSP Overview and Specialization Selector](screenshots/1-psp-overview.png)

### 2. AI Study-Load Recommendation
The AI reads the student's active specialization and completed courses to recommend open realizations while advising how to avoid overloading a period.

![AI Study-Load Recommendation](screenshots/2-ai-recommendation.png)

### 3. Realization Disambiguation
When a course has multiple open realizations (e.g., `TX00EY24-3017` and `TX00EY24-3020`), the assistant asks the student to choose before proceeding.

![Realization Disambiguation](screenshots/3-realization-choice.png)

### 4. Confirmed Enrollment & Live PSP Update
After the student confirms via the in-chat action button, the backend records the enrollment and the course status updates to **Ongoing (`◎`)** in the PSP table.

![Confirmed Enrollment](screenshots/4-confirmed-enrollment.png)

---

## Architecture & Tech Stack

- **Frontend:** React (Vite), plain CSS
- **Backend:** Python, Flask, Flask-CORS
- **RAG Pipeline:** Pure-Python **BM25** retriever with specialization metadata filtering over `backend/data/metropolia_courses_data.json` (53 courses covering all 4 IT specializations)
- **LLM Integration:** OpenAI-compatible Groq API (`openai/gpt-oss-120b`) with a built-in `MOCK_LLM=1` mode for offline testing
- **Human-in-the-Loop Action Flow:** Structured `[[ENROLL:CODE|NAME]]` tags parsed by Flask into interactive frontend confirmation buttons calling `POST /api/enroll`

---

## Project Structure

```text
metropolia-psp-ai/
├── screenshots/
│   ├── 1-psp-overview.png
│   ├── 2-ai-recommendation.png
│   ├── 3-realization-choice.png
│   └── 4-confirmed-enrollment.png
├── backend/
│   ├── data/
│   │   └── metropolia_courses_data.json
│   ├── .env.example
│   ├── app.py
│   ├── llm.py
│   ├── rag.py
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── dummyCourses.js
│   │   └── main.jsx
│   └── package.json
└── README.md
```

---

## Getting Started

### 1. Backend (Flask)

Create a `.env` file inside `backend/` (you can copy `backend/.env.example`):

```env
GROQ_API_KEY=your_groq_api_key_here
GROQ_MODEL=openai/gpt-oss-120b
MOCK_LLM=0
```

*(Set `MOCK_LLM=1` if you want to run and test the app without a Groq API key.)*

**Windows (PowerShell):**
```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
python app.py
```

**macOS / Linux:**
```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python app.py
```

The Flask API runs at `http://localhost:5000`.

### 2. Frontend (React)

In a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local Vite URL (typically `http://localhost:5173`) in your browser and click the floating **AI** button in the bottom-right corner.

---

## API Endpoints

- `GET /api/health` — Health check endpoint.
- `POST /api/chat` — Accepts `specialization`, `pspSummary`, `completedCourses`, `ongoingCourses`, and `messages`; retrieves relevant courses via BM25 RAG and returns `{ reply, enrollProposal }`.
- `POST /api/enroll` — Accepts `{ code, name }` and records the confirmed course enrollment.
