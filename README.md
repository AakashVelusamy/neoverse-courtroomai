# Courtroom AI Assistant 🏛️🤖

An intelligent automation system that transforms unstructured multi-speaker courtroom audio into structured and actionable legal intelligence.

## Features
- **Speaker Diarization:** Identifies and separates multiple speakers (Judge, Lawyers, Witnesses).
- **Entity Extraction:** Automatically identifies case numbers, statutory sections, and party names.
- **Semantic Contradiction Detection:** Flags potential inconsistencies in statements using vector similarity and LLM analysis.
- **Legal Precedent Retrieval:** Suggests relevant case laws based on semantic context.
- **Structured Summarization:** Generates comprehensive hearing overviews and key arguments.

## Tech Stack
- **Backend:** FastAPI, LangGraph, Python
- **AI/ML:** Sarvam AI (STT), Gemini 2.0 Flash (LLM), BAAI BGE (Embeddings)
- **Database:** Qdrant (Vector DB)
- **Frontend:** React (Vite), Vanilla CSS (Premium Glassmorphism)

## Getting Started

### Prerequisites
- Python 3.10+
- Node.js 18+
- API Keys: Sarvam AI, Google Gemini

### Installation

1. **Clone the repository:**
   ```bash
   git clone <repo-url>
   cd courtroom-ai
   ```

2. **Backend Setup:**
   ```bash
   cd backend
   pip install -r requirements.txt
   cp .env.example .env
   # Add your API keys to .env
   python main.py
   ```
4. **Start the server:** `python main.py` (Runs on port 8000)

### Troubleshooting
- **Rust/Fastembed Error:** If you encounter a Rust/Cargo error during installation, it's likely because `fastembed` requires a Rust compiler for your Python version (especially on Python 3.14). The system is designed with a **built-in fallback** that uses dummy embeddings if `fastembed` is unavailable, so the core application will still work.

3. **Frontend Setup:**
   ```bash
   cd ../frontend
   npm install
   npm run dev
   ```

## Disclaimer
This system is an **assistive tool** designed to support legal professionals. It is not a replacement for human legal judgment. All outputs are advisory and should be reviewed by qualified legal experts.

---
Built with ❤️ for the Legal Tech Community.
