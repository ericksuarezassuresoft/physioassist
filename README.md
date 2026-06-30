# PhysioAssist AI

Academic prototype demonstrating **Retrieval-Augmented Generation (RAG)** with LangChain LCEL, OpenAI, ChromaDB, Express, TypeScript, and Docker.

Ask physiotherapy questions and receive structured answers grounded in locally indexed PDF documents.

---

## Architecture

```
┌─────────────┐     POST /chat      ┌─────────────┐
│   Frontend  │ ──────────────────► │   Backend   │
│  (Nginx)    │                     │  (Express)  │
└─────────────┘                     └──────┬──────┘
                                           │
                    ┌──────────────────────┼──────────────────────┐
                    ▼                      ▼                      ▼
             ┌─────────────┐       ┌─────────────┐       ┌─────────────┐
             │  RAG Chain  │       │   OpenAI    │       │  ChromaDB   │
             │   (LCEL)    │       │ GPT-4o-mini │       │  (vectors)  │
             └─────────────┘       └─────────────┘       └─────────────┘
                    ▲
                    │
             ┌─────────────┐
             │  rag-data/  │
             │   (PDFs)    │
             └─────────────┘
```

**Flow:** User question → compression retriever → prompt + context → GPT-4o-mini → structured JSON response.

---

## Technologies

| Layer | Stack |
|-------|-------|
| Backend | Node.js 22, Express, TypeScript |
| AI | LangChain LCEL, OpenAI (GPT-4o-mini, text-embedding-3-small) |
| Vector DB | ChromaDB |
| Frontend | HTML, Bootstrap 5, Vanilla JavaScript |
| Infrastructure | Docker, Docker Compose |

---

## Installation

### Prerequisites

- Docker & Docker Compose
- OpenAI API key

### Setup

1. Clone the repository.

2. Copy the environment file:

```bash
cp .env.example .env
```

3. Set your OpenAI API key in `.env`:

```env
OPENAI_API_KEY=sk-your-key-here
```

4. Add PDF documents to `rag-data/`.

5. Start all services:

```bash
docker compose up --build
```

| Service | URL |
|---------|-----|
| Frontend | http://localhost:8080 |
| Backend API | http://localhost:3000 |
| Health check | http://localhost:3000/health |
| ChromaDB | http://localhost:8000 |

---

## How to Index PDFs

Place `.pdf` files in the `rag-data/` directory, then run:

```bash
docker compose exec backend npm run index:docs
```

This will:

1. Load all PDFs from `rag-data/`
2. Split them into chunks (1000 chars, 200 overlap)
3. Generate embeddings with `text-embedding-3-small`
4. Store vectors in ChromaDB collection `physioassist`

Re-run indexing whenever you add or update PDFs.

---

## How to Start

```bash
docker compose up --build
```

Stop services:

```bash
docker compose down
```

---

## How to Test

### Health check

```bash
curl http://localhost:3000/health
```

Expected:

```json
{"status":"ok","service":"PhysioAssist AI"}
```

### Chat API

```bash
curl -X POST http://localhost:3000/chat \
  -H "Content-Type: application/json" \
  -d '{"question":"What exercises are recommended for lower back pain?"}'
```

Expected: JSON with `summary`, `recommendedExercises`, `redFlags`, `sources`, and `confidence`.

### Validation (400)

```bash
curl -X POST http://localhost:3000/chat \
  -H "Content-Type: application/json" \
  -d '{"question":""}'
```

### Web UI

Open http://localhost:8080, type a question, and click **Ask**.

---

## Known Limitations

- **No authentication** — prototype only, not for production use.
- **Single collection** — all PDFs share one ChromaDB collection.
- **No streaming** — responses are returned in full after processing.
- **English-first prompts** — optimized for English PDF content and questions.
- **Re-indexing** — adding documents requires manual re-indexing; no incremental updates.
- **No conversation memory** — each question is handled independently.
- **Clinical disclaimer** — not a substitute for professional medical advice.

---

## Future Improvements

- User authentication and rate limiting
- Streaming responses (SSE)
- Multi-language support
- Incremental document indexing
- Conversation history
- Admin panel for document management
- Automated tests (unit + integration)
- Production Dockerfile (multi-stage build, no hot reload)
- LangSmith tracing for observability
