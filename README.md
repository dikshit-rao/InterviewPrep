# InterviewIQ

InterviewIQ is a full-stack AI-powered interview prep tool. Upload your study PDFs, ask questions grounded in them with page citations, take AI-generated mock interviews scored on the spot, and track your performance by subject.

## Tech Stack

- **Frontend:** React + Vite
- **Backend:** FastAPI (Python)
- **Database:** SQLite (via SQLAlchemy)
- **Embeddings:** sentence-transformers (`all-MiniLM-L6-v2`) + FAISS for vector search
- **LLM:** Google Gemini API

## Features

- **Dashboard** — live counts of uploaded documents, interviews taken, and strong/weak subject areas
- **Documents** — upload PDFs, get them chunked and indexed automatically
- **AI Chat** — ask questions grounded in your uploaded documents, with page-level citations
- **Mock Interview** — pick a subject and difficulty, answer AI-generated questions, get instantly scored
- **Performance** — per-subject score breakdown across all your interviews

## Project Structure

```
interviewIQ/
├── backend/
│   ├── app.py              # FastAPI app & routes
│   ├── config.py           # env vars, paths, model names
│   ├── database.py         # SQLAlchemy models
│   ├── models.py           # Pydantic request/response schemas
│   ├── embeddings.py       # sentence-transformers embedding logic
│   ├── llm.py               # Gemini API calls
│   ├── pdf_processor.py    # PDF text extraction & chunking
│   ├── pipeline.py         # ties PDF processing + embeddings + vector store together
│   ├── retriever.py        # FAISS similarity search
│   ├── vector_store.py     # per-user FAISS index management
│   ├── prompts.py          # LLM prompt templates
│   ├── requirements.txt
│   └── .env                # your local secrets (not committed)
└── frontend/
    ├── src/
    │   ├── api.js           # all backend API calls
    │   ├── App.jsx           # main app shell & navigation
    │   └── pages/            # Dashboard, Documents, Chat, Interview, Performance
    └── package.json
```

## Prerequisites

- **Node.js 18+** — https://nodejs.org
- **Python 3.11+**
- A **Gemini API key** — get one free at https://aistudio.google.com/apikey

## Setup & Run

### 1. Backend

```powershell
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
```

Create a `.env` file inside `backend/` with:

```
GEMINI_API_KEY=your_actual_key_here
```

Then start the server:

```powershell
uvicorn app:app --reload
```

Backend runs at **http://127.0.0.1:8000**. Visit it directly in a browser — you should see `{"message": "InterviewIQ Backend Running"}`.

### 2. Frontend

Open a **new terminal** (keep the backend running):

```powershell
cd frontend
npm install
npm run dev
```

Open the printed URL — usually **http://localhost:5173**.

> If your backend runs on a different port, update the `BASE` constant in `frontend/src/api.js`.

## Notes

- On first run, `uploads/`, `vector_db/`, and the SQLite DB file are created automatically — no manual setup needed there.
- Auth has been removed from this build; the app runs as a single local user with no login required.
- CORS is already enabled on the backend, so the frontend can talk to it out of the box.

## Troubleshooting

- **"Failed to fetch" in the UI** → backend isn't running, or crashed on startup. Check the backend terminal for errors.
- **500 error mentioning a Gemini model "no longer available"** → your API key doesn't have access to that model version. Open `backend/config.py` and update `GEMINI_MODEL` to a currently supported model (check https://ai.google.dev/gemini-api/docs/models for the latest).
- **CORS errors in browser console** → make sure the backend is actually running on `127.0.0.1:8000` and matches the `BASE` value in `frontend/src/api.js`.