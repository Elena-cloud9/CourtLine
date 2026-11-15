from fastapi import FastAPI, Request, Form
from fastapi.responses import HTMLResponse
from fastapi.templating import Jinja2Templates
from fastapi.staticfiles import StaticFiles
from sqlalchemy.orm import Session
from fastapi import Depends
from models import Application
from database import get_db
from pathlib import Path
import requests
import uvicorn
import httpx
import os
from dotenv import load_dotenv

BASE_DIR = Path(__file__).resolve().parent
STATIC_DIR = BASE_DIR / "static"
TEMPLATES_DIR = BASE_DIR / "templates"
app = FastAPI(title="CourtLine")
app.mount("/static", StaticFiles(directory=str(STATIC_DIR)), name="static")
templates = Jinja2Templates(directory=str(TEMPLATES_DIR))

load_dotenv()

BOT_TOKEN = os.getenv("BOT_TOKEN")
CHAT_ID = os.getenv("CHAT_ID")


@app.post("/send")
async def send(
    name: str = Form(...),
    phone: str = Form(...),
    telegram: str = Form(None),
    price: str = Form(None),
    message: str = Form(None),
    type: str = Form(None),
    coach: str = Form(None),
    court: str = Form(None),
    activity: str = Form(None),
    schedule: str = Form(None),
    people: str = Form(None),
    level: str = Form(None),
    appartament: str = Form(None),
    source: str = Form(None),

    db: Session = Depends(get_db)
):
    try:
        # 1. Сохраняем заявку в базу данных
        application = Application(
            name=name,
            phone=phone,
            telegram=telegram,
            price=price,
            message=message,
            type=type,
            coach=coach,
            court=court,
            source=source
        )

        db.add(application)
        db.commit()

        print("СОХРАНЕНО В БАЗУ:", application.id)

    except Exception as e:
        db.rollback()
        print("ОШИБКА БАЗЫ:", e)

    # 2. Формируем сообщение
    lines = [
        "📩 Новая заявка:",
        f"📍 Источник: {source}",
        f"👤 Имя: {name}",
        f"📞 Телефон: {phone}",
    ]

    if telegram:
        lines.append(f"💬 Telegram: {telegram}")

    if price:
        lines.append(f"💰 Цена/Сертификат: {price}")

    if message:
        lines.append(f"📝 Сообщение: {message}")

    if type:
        lines.append(f"🎾 Тип участия: {type}")

    if coach:
        lines.append(f"🏓 Тренер: {coach}")

    if court:
        lines.append(f"🎾 Корт: {court}")

    if activity:
        lines.append(f"🎾 Активность: {activity}")

    if schedule:
        lines.append(f"🏋 График тренировок: {schedule}")

    if people:
        lines.append(f"🏓 Количество людей: {people}")

    if level:
        lines.append(f"🥇 Уровень игры: {level}")

    if appartament:
        lines.append(f"🏡 Варианты проживания: {appartament}")

    text = "\n".join(lines)

    # 3. Отправляем сообщение в Telegram
    try:
        url = f"https://api.telegram.org/bot{BOT_TOKEN}/sendMessage"

        async with httpx.AsyncClient(timeout=10) as client:
            response = await client.post(
                url,
                data={
                    "chat_id": CHAT_ID,
                    "text": text
                }
            )

            response.raise_for_status()

            result = response.json()
            print("TELEGRAM:", result)

    except Exception as e:
        print("ОШИБКА TELEGRAM:", e)

        return {
            "status": "error",
            "message": "Не удалось отправить сообщение в Telegram"
        }

    return {
        "status": "ok"
    }




@app.get("/", response_class=HTMLResponse, include_in_schema=False)
async def home(request: Request):
    return templates.TemplateResponse(
        request=request,
        name="index.html",
        context={
            "request": request,
            "section": "home",
            "title": "Главная.CourtLine"
        }
    )

@app.get("/individual", response_class=HTMLResponse, include_in_schema=False)
async def individual(request: Request):
    return templates.TemplateResponse(
        request=request,
        name="index.html",
        context={
            "request": request,
            "section": "individual",
            "title": "CourtLine.Индивидуальные зантия"
        }
    )

@app.get("/group", response_class=HTMLResponse, include_in_schema=False)
async def group(request: Request):
    return templates.TemplateResponse(
        request=request,
        name="index.html",
        context={
            "request": request,
            "section": "group",
            "title": "CourtLine.Групповые зантия"
        }
    )

@app.get("/padel", response_class=HTMLResponse, include_in_schema=False)
async def padel(request: Request):
    return templates.TemplateResponse(
        request=request,
        name="index.html",
        context={
            "request": request,
            "section": "padel",
            "title": "CourtLine.Падел"
        }
    )

@app.get("/corporate", response_class=HTMLResponse, include_in_schema=False)
async def corporate(request: Request):
    return templates.TemplateResponse(
        request=request,
        name="index.html",
        context={
            "request": request,
            "section": "corporate",
            "title": "CourtLine.Корпоративные"
        }
    )

@app.get("/events", response_class=HTMLResponse, include_in_schema=False)
async def events(request: Request):
    return templates.TemplateResponse(
        request=request,
        name="index.html",
        context={
            "request": request,
            "section": "events",
            "title": "CourtLine.Мероприятия"
        }
    )

@app.get("/Zvenigorod", response_class=HTMLResponse, include_in_schema=False)
async def Zvenigorod(request: Request):
    return templates.TemplateResponse(
        request=request,
        name="index.html",
        context={
            "request": request,
            "section": "Zvenigorod",
            "title": "CourtLine.Звенигород"
        }
    )

@app.get("/PrivacyPolicy", response_class=HTMLResponse, include_in_schema=False)
async def PrivacyPolicy(request: Request):
    return templates.TemplateResponse(
        request=request,
        name="index.html",
        context={
            "request": request,
            "section": "PrivacyPolicy",
            "title": "CourtLine.Политика Конфеденциальности"
        }
    )

@app.get("/publicOffer", response_class=HTMLResponse, include_in_schema=False)
async def publicOffer(request: Request):
    return templates.TemplateResponse(
        request=request,
        name="index.html",
        context={
            "request": request,
            "section": "publicOffer",
            "title": "CourtLine.Оферта"
        }
    )