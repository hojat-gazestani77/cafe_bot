import json

from workers import fetch


async def send_message(
    bot_token: str,
    chat_id: int,
    text: str,
) -> None:
    response = await fetch(
        f"https://api.telegram.org/bot{bot_token}/sendMessage",
        method="POST",
        headers={"Content-Type": "application/json"},
        body=json.dumps({
            "chat_id": chat_id,
            "text": text,
        }),
    )

    result = await response.json()

    if not result.get("ok"):
        raise RuntimeError("Telegram message delivery failed")
