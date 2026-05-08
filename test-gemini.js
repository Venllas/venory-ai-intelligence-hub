const { GoogleGenerativeAI } = require("@google/generative-ai");

async function test() {
    const genAI = new GoogleGenerativeAI("AIzaSyAqstZhkejRAmodekaVurHszYUTNbkHZ3w");
    const model = genAI.getGenerativeModel({ model: "models/gemini-1.5-flash" });

    try {
        const prompt = "Hello, are you working?";
        const result = await model.generateContent(prompt);
        const response = await result.response;
        console.log("SUCCESS:", response.text());
    } catch (error) {
        console.error("FAILURE:", error.message);
    }
}

test();
