# Real-Time Customer Support Voice Agent

A real-time conversational voice agent that converts speech to text, generates intelligent customer-support responses using a local LLM (Phi3 via Ollama), and delivers natural voice responses through Text-to-Speech.

---

## Features

- 🎤 Real-time Speech-to-Text
- 🤖 Local LLM Inference (Phi3 via Ollama)
- 🔊 Text-to-Speech Responses
- 🛑 Barge-In / Interrupt Handling
- ⏱️ End-to-End Latency Monitoring
- 💬 Customer Support Conversation Flow
- ⚡ FastAPI Backend
- 🎨 Interactive Voice-Agent UI

---

## Tech Stack

- Python
- FastAPI
- Ollama
- Phi3
- JavaScript
- HTML
- CSS
- Web Speech API

---

## Architecture

User Speech
↓
Speech-to-Text
↓
FastAPI Backend
↓
Phi3 (Ollama)
↓
Response Generation
↓
Text-to-Speech
↓
Audio Output

---

## Project Highlights

- Developed a real-time customer support voice agent using Speech-to-Text, local LLM inference, and Text-to-Speech.
- Implemented latency monitoring across the voice pipeline.
- Designed interruption (barge-in) handling for seamless conversations.
- Built an interactive frontend inspired by modern AI voice-agent platforms.

---


## Screenshots

### Main Interface

![Main UI](screenshots/Home-UI.png)

### Listening State

![Listening](screenshots/listening-state.png)

### Customer Support Response

![Response](screenshots/support-response.png)

---

## Future Improvements

- Streaming LLM responses
- Conversation memory
- Voice activity detection
- Cloud deployment
- Multi-agent workflows
