import os
from pathlib import Path
from dotenv import load_dotenv

# Search for .env in current backend dir or parent project root
backend_env = Path(__file__).resolve().parent / '.env'
root_env = Path(__file__).resolve().parent.parent / '.env'

if backend_env.exists():
    load_dotenv(backend_env)
elif root_env.exists():
    load_dotenv(root_env)
else:
    load_dotenv()

# API Keys
GROQ_API_KEY = os.getenv('GROQ_API_KEY', '').strip()
GEMINI_API_KEY = os.getenv('GEMINI_API_KEY', '').strip()

# Model IDs (env-configurable for instant agility)
GROQ_MODEL = os.getenv('GROQ_MODEL', 'openai/gpt-oss-120b').strip()
GEMINI_MODEL = os.getenv('GEMINI_MODEL', 'gemini-3.5-flash').strip()

# Server Settings
ALLOWED_ORIGINS = os.getenv('ALLOWED_ORIGINS', '*').strip()
PORT = int(os.getenv('PORT', '5000'))
MAX_CONTENT_LENGTH = 10 * 1024 * 1024  # 10 MB upload limit
