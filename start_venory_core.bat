@echo off
echo Starting Venory Core (Local Intelligence)...
echo Ensure Ollama is running (ollama serve)!
cd backend
venv\Scripts\python server.py
pause
