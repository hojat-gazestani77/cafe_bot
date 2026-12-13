from services.telegram import send_message



async def handle_update(update: dict, bot_token: str) -> None:
    message = update.get("message")

    if not message or not message.get("text"):
        return

    text = message["text"].strip()
    if not text:
        return

    command = text.split()[0].split("@")[0]

    if command != "/start":
        return

    chat = message.get("chat")
    if not chat or "id" not in chat:
        return

    await send_message(
        bot_token=bot_token,
        chat_id=chat["id"],
        text="Welcome to Cafe! ☕\nHow can I help you?",
    )
