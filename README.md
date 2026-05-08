# Venory AI Intelligence Hub

## Overview
Venory AI is a high-performance enterprise intelligence dashboard designed for knowledge management and automated interaction. The system integrates a modern Next.js frontend with a robust FastAPI backend, utilizing both cloud-based LLMs (Google Gemini) and local inference (Ollama/Llama 3) to process private knowledge bases.

## Engineering Architecture

### 1. Intelligence Engine (The Brain)
- **Hybrid LLM Strategy**: Support for Google Gemini Pro via API and local Llama 3 via Ollama for privacy-preserving offline tasks.
- **RAG Implementation**: Custom Knowledge Retrieval system utilizing structured JSON datasets to augment AI responses with domain-specific information.
- **System Prompting**: Advanced engineering of system instructions for professional, cyberpunk-styled, and concise agent behavior.

### 2. Frontend Infrastructure
- **Framework**: Next.js 15 (App Router architecture) with React 19.
- **Design System**: High-density UI implemented with TailwindCSS, featuring optimized typography (Geist) and responsive telemetry layouts.
- **Real-time Interaction**: Asynchronous chat interface with streaming support and session history management.

### 3. Backend & Tooling
- **Microservices Architecture**: Decoupled FastAPI server for AI processing (Ollama Integration).
- **Automated Workflows**: Utility scripts for model discovery (`list-models.js`), prompt testing (`test-generate.js`), and system health diagnostics.

## Technical Stack
- **Frontend**: React, Next.js, TailwindCSS, TypeScript.
- **Backend**: Python, FastAPI, Pydantic.
- **AI Models**: Google Gemini (Cloud), Ollama/Llama 3 (Local).
- **Environment**: Node.js 20+, Python 3.10+.

## Deployment & Setup
- **Core Server**: `python backend/server.py`
- **Frontend Server**: `npm run dev`
- **Ollama**: Requires a local Llama 3 instance for private RAG features.

## License
Proprietary Intelligence System. All rights reserved.
