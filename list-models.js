const { GoogleGenerativeAI } = require("@google/generative-ai");

async function listModels() {
    // Manually fetch models since SDK might abstract it or error if key is weird
    const key = "AIzaSyAjDBerMP7RIDJ66hn6fOTV273vj8n5bBU";
    const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${key}`;

    try {
        const response = await fetch(url);
        const data = await response.json();
        const flashModels = data.models.filter(m => m.name.toLowerCase().includes("flash"));
        console.log("Flash Models:", JSON.stringify(flashModels, null, 2));
    } catch (e) {
        console.error("Error listing models:", e);
    }
}

listModels();
