# PhysioAssist AI — Sprint 1

Proyecto académico que demostrará RAG, LangChain LCEL, ChromaDB, OpenAI, Docker, TypeScript y Express.

## Estado actual

Sprint 1 deja la estructura base lista para desarrollo local con Docker Compose. No hay endpoints, ni lógica de IA, ni LangChain instalado.

## Servicios

| Servicio   | Puerto | Descripción                          |
|-----------|--------|--------------------------------------|
| backend   | 3000   | API Express + TypeScript (scaffold)  |
| frontend  | 8080   | Página estática servida con Nginx    |
| chromadb  | 8000   | Base vectorial para RAG (Sprint 2+)  |

## Arranque local

```bash
docker compose up --build
```

- Frontend: http://localhost:8080
- Backend: http://localhost:3000 (sin rutas HTTP aún)
- ChromaDB: http://localhost:8000

## Carpetas

- `backend/` — API Express + TypeScript
- `frontend/` — Interfaz mínima (placeholder)
- `rag-data/` — Documentos fuente para indexación RAG
- `docs/` — Documentación del proyecto

## Sprint 2 (próximo)

- Endpoints REST en `backend/src/routes/` y `controllers/`
- Integración LangChain LCEL en `backend/src/ai/`
- Indexación de `rag-data/` en ChromaDB
- Conexión con OpenAI
