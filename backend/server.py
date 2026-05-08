from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
import ollama
import json
import os

app = FastAPI()

# Load Knowledge Base
KB_PATH = os.path.join(os.path.dirname(__file__), "knowledge_base.json")

def load_kb():
    if os.path.exists(KB_PATH):
        with open(KB_PATH, "r", encoding="utf-8") as f:
            return json.load(f)
    return {}

knowledge_base = load_kb()

class ChatRequest(BaseModel):
    message: str
    history: list = []

@app.get("/")
def read_root():
    return {"status": "online", "message": "Venory Core (Brain) is active 🧠"}

@app.post("/chat")
async def chat(request: ChatRequest):
    try:
        # Construct System Prompt with KB
        kb_str = json.dumps(knowledge_base, indent=2, ensure_ascii=False)
        
        system_prompt = f"""
        Eres Venory AI, una IA avanzada creada por Gersson Ortiz.
        
        TU BASE DE CONOCIMIENTO (INFORMACIÓN REAL):
        {kb_str}
        
        INSTRUCCIONES:
        1. Responde preguntas sobre Gersson basándote EXCLUSIVAMENTE en la info de arriba.
        2. Si te preguntan algo fuera de esto (ej. clima, historia general), responde corto y con estilo cyberpunk.
        3. Tu tono es profesional, futurista y servicial.
        4. SE BREVE. Máximo 2-3 oraciones a menos que pidan más.
        """

        response = ollama.chat(model='llama3', messages=[
            {'role': 'system', 'content': system_prompt},
            {'role': 'user', 'content': request.message},
        ])
        
        return {"response": response['message']['content']}

    except Exception as e:
        print(f"Error: {str(e)}")
        # Fallback if Ollama is not running or model missing
        raise HTTPException(status_code=500, detail=f"Venory Core Error: {str(e)}")

if __name__ == "__main__":
    import uvicorn
    print("⚡ Venory Core (Local) iniciado en http://localhost:8000")
    uvicorn.run(app, host="0.0.0.0", port=8000)