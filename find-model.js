const { GoogleGenerativeAI } = require("@google/generative-ai");

async function findWorkingModel() {
    const genAI = new GoogleGenerativeAI("AIzaSyAqstZhkejRAmodekaVurHszYUTNbkHZ3w");
    // Candidates from the previous list
    const candidates = [
        "gemini-1.5-flash",
        "gemini-1.5-flash-latest",
        "gemini-1.5-pro",
        "gemini-1.5-pro-latest",
        "gemini-pro",
        "gemini-1.0-pro",
    ];

    for (const modelName of candidates) {
        console.log(`Testing ${modelName}...`);
        try {
            const model = genAI.getGenerativeModel({ model: modelName });
            const result = await model.generateContent("Test");
            const response = await result.response;
            console.log(`SUCCESS with ${modelName}:`, response.text());
            return; // Exit on first success
        } catch (e) {
            console.log(`FAILED ${modelName}: ${e.message.split(':')[0]}`);
        }
    }
}

findWorkingModel();
