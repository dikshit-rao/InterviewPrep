import os
from dotenv import load_dotenv

load_dotenv()

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")

# Secret used to sign login tokens (JWT). MUST be set in .env in production.
# The fallback only exists so the app still runs in local dev.
SECRET_KEY = os.getenv("SECRET_KEY", "dev-secret-change-me-in-production")

# Anchor every path to THIS file's folder so the app works no matter
# which directory you launch uvicorn from.
BASE_DIR = os.path.dirname(os.path.abspath(__file__))

STORAGE_DIR = os.path.join(BASE_DIR, "storage")
UPLOAD_DIR = os.path.join(STORAGE_DIR, "uploads")
VECTOR_DIR = os.path.join(STORAGE_DIR, "vector_db")
DB_PATH = os.path.join(STORAGE_DIR, "interviewiq.db")

# Make sure storage folders exist at startup
for path in (UPLOAD_DIR, VECTOR_DIR):
    os.makedirs(path, exist_ok=True)

EMBEDDING_MODEL = "all-MiniLM-L6-v2"
GEMINI_MODEL = "gemini-3.5-flash-lite"