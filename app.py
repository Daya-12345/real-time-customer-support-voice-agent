from fastapi import FastAPI, Request
from fastapi.templating import Jinja2Templates
from fastapi.staticfiles import StaticFiles

from pydantic import BaseModel

import requests

import time

app = FastAPI()

templates = Jinja2Templates(directory="templates")

app.mount(
    "/static",
    StaticFiles(directory="static"),
    name="static"
)


class ChatRequest(BaseModel):
    prompt: str


@app.get("/")
def home(request: Request):

    return templates.TemplateResponse(
        request=request,
        name="index.html"
    )


@app.post("/chat")
def chat(data: ChatRequest):

    start_time = time.time()

    response = requests.post(
        "http://localhost:11434/api/generate",
        json={
            "model":"phi3",
            "prompt":f"""
    You are SupportBot, a professional customer support voice agent.

    Rules:
    - Be polite and friendly.
    - Answer in 2-3 concise sentences.
    - Focus on helping customers.
    - Ask follow-up questions when needed.
    - Sound natural for voice conversations.
    - Avoid very long answers.

    Customer Query:

    {data.prompt}
    """,
            "stream":False
        }
    )

    latency = round(
        time.time() - start_time,
        2
    )

    result = response.json()

    return {
        "response": result["response"],
        "latency": latency
    }