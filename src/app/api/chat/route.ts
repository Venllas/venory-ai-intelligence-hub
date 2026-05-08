import { NextResponse } from 'next/server';

export async function POST(req: Request) {
    try {
        const { message } = await req.json();

        // Forward request to Local Python Backend (Venory Core)
        // Ensure your Python server is running on port 8000
        const pythonServerUrl = "http://localhost:8000/chat";

        const response = await fetch(pythonServerUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ message: message }) // Send just the message, backend handles context
        });

        if (!response.ok) {
            console.error("Python Backend Error Status:", response.status);
            return NextResponse.json({
                response: "⚠️ Error conectando con Venory Core (Local). ¿Está encendido el servidor Python?"
            }, { status: 503 });
        }

        const data = await response.json();
        return NextResponse.json({ response: data.response });

    } catch (error) {
        console.error("Proxy Error:", error);
        return NextResponse.json({
            response: "⚠️ Error crítico: No se encuentra el Cerebro Local. Asegúrate de correr 'backend/server.py'."
        }, { status: 500 });
    }
}
