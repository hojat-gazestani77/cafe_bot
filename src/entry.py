import hmac

from fastapi import FastAPI, HTTPException, Request
from workers import asgi

from handlers.telegram import handle_update

app = FastAPI()


@app.get("/")
async def root():
    return {"message": "Cafe bot is running"}


@app.get("/health")
async def health():
    return {"status": "ok"}


@app.post("/telegram/webhook")
async def telegram_webhook(request: Request):
    env = request.scope["env"]

    expected_secret = env.WEBHOOK_SECRET
    received_secret = request.headers.get(
        "X-Telegram-Bot-Api-Secret-Token", ""
    )

    if not expected_secret or not hmac.compare_digest(
        received_secret, expected_secret
    ):
        raise HTTPException(status_code=403, detail="Invalid webhook secret")

    try:
        payload = await request.json()
    except Exception:
        raise HTTPException(status_code=400, detail="Invalid JSON")

    try:
        await handle_update(payload, env.BOT_TOKEN)
    except RuntimeError as exc:
        raise HTTPException(status_code=502, detail=str(exc)) from exc

    return {"ok": True}


Default = asgi.entrypoint(app)
