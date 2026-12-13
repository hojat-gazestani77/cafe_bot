
import hmac
import json

from fastapi import FastAPI, HTTPException, Request
from workers import asgi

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

    message = payload.get("message")
    if not message or not message.get("text"):
        return {"ok": True}

    text = message["text"].strip()
    command = text.split()[0].split("@")[0]

    if command != "/start":
        return {"ok": True}

    chat_id = message["chat"]["id"]

    from workers import fetch

    response = await fetch(
        f"https://api.telegram.org/bot{env.BOT_TOKEN}/sendMessage",
        method="POST",
        headers={"Content-Type": "application/json"},
        body=json.dumps({
            "chat_id": chat_id,
            "text": "Welcome to Cafe! ☕\nHow can I help you?",
        }),
    )

    result = await response.json()

    if not result.get("ok"):
        raise HTTPException(
            status_code=502,
            detail="Telegram message delivery failed",
        )

    return {"ok": True}

Default = asgi.entrypoint(app)

