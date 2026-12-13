from fastapi import FastAPI, Request
from workers import asgi

app = FastAPI()


@app.get("/")
async def root():
    return {"message": "FastAPI is running"}


@app.get("/health")
async def health():
    return {"status": "ok"}


@app.get("/telegram-test")
async def telegram_test():
    # Import only after the Worker has started.
    import telegram
    from telegram.ext import Application

    return {
        "telegram_version": telegram.__version__,
        "application_class": Application.__name__,
    }
@app.get("/telegram-application-test")
async def telegram_application_test():
    from telegram.ext import Application

    application = Application.builder().token("123456:TEST_TOKEN").build()

    return {
        "application_created": application is not None,
        "application_type": type(application).__name__,
    }

@app.get("/config-test")
async def config_test(request: Request):
    env = request.scope["env"]
    token = env.BOT_TOKEN

    return {
        "bot_token_configured": bool(token),
        "token_length": len(token),
    }

@app.get("/telegram-me")
async def telegram_me(request: Request):
    from telegram import Bot

    token = request.scope["env"].BOT_TOKEN

    async with Bot(token=token) as bot:
        me = await bot.get_me()

    return {
        "connected": True,
        "bot_username": me.username,
        "bot_name": me.first_name,
    }

@app.get("/telegram-dispatch-test")
async def telegram_dispatch_test(request: Request):
    from telegram import Update
    from telegram.ext import Application, CommandHandler, ContextTypes

    async def start(
        update: Update,
        context: ContextTypes.DEFAULT_TYPE,
    ):
        context.bot_data["start_handler_called"] = True

    token = request.scope["env"].BOT_TOKEN

    application = (
        Application.builder()
        .token(token)
        .build()
    )
    application.add_handler(CommandHandler("start", start))

    payload = {
        "update_id": 1001,
        "message": {
            "message_id": 1,
            "date": 1700000000,
            "chat": {
                "id": 123456789,
                "type": "private",
                "first_name": "Test",
            },
            "from": {
                "id": 123456789,
                "is_bot": False,
                "first_name": "Test",
            },
            "text": "/start",
            "entities": [
                {
                    "offset": 0,
                    "length": 6,
                    "type": "bot_command",
                }
            ],
        },
    }

    try:
        await application.initialize()
        update = Update.de_json(payload, application.bot)
        await application.process_update(update)

        return {
            "update_processed": True,
            "start_handler_called": application.bot_data.get(
                "start_handler_called", False
            ),
        }
    finally:
        await application.shutdown()



Default = asgi.entrypoint(app)

