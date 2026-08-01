# Yukee Business OS — Backend (FastAPI)

Skeleton API that powers the live version of Yukee once you add a Gemini
API key. The frontend ships fully functional **without** this backend
(see `frontend/js/data.js`), so you can run the demo first and wire this
in when you're ready to go from prototype to product.

## Endpoints

| Method | Path                        | Purpose                                             |
|--------|-----------------------------|------------------------------------------------------|
| POST   | `/api/interview/next-question` | Next dynamic interview question from the transcript |
| POST   | `/api/blueprint`            | Full business blueprint JSON                         |
| POST   | `/api/brand`                | Brand names, tagline, story, palette, typography      |
| POST   | `/api/marketing`            | Social posts, captions, email campaign, hashtags, SEO |
| POST   | `/api/reel-script`          | 5-scene promo video script                            |
| POST   | `/api/schemes`              | Government scheme matches, grounded in `schemes.json` |
| GET    | `/api/health`               | Health check + whether Gemini is configured           |

## Local setup

```bash
cd backend
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env   # then add your GEMINI_API_KEY
uvicorn main:app --reload --port 8000
```

## Grounding government scheme answers

`schemes.json` is the source of truth. `infer_tags()` in `main.py` currently
does simple keyword tagging to shortlist candidate schemes — the docstring
above it sketches the upgrade path to a real FAISS similarity index:
embed each scheme once at startup, embed the founder's answers per request,
and retrieve top-k by cosine similarity before asking Gemini to phrase the
"why this fits you" explanation from the retrieved text only. This keeps
scheme facts (amounts, eligibility) grounded in the KB rather than invented
by the model.

## Deploying to Render

1. Push this repo to GitHub.
2. New Render **Web Service** → point at `/backend`.
3. Build command: `pip install -r requirements.txt`
4. Start command: `uvicorn main:app --host 0.0.0.0 --port $PORT`
5. Add the `GEMINI_API_KEY` and `ALLOWED_ORIGINS` environment variables
   (set `ALLOWED_ORIGINS` to your deployed Vercel frontend URL).
