const https = require('https');

async function testModel(modelName) {
    const apiKey = "AIzaSyAjDBerMP7RIDJ66hn6fOTV273vj8n5bBU";
    // Construct URL: v1beta/models/{modelName}:generateContent
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${apiKey}`;

    const data = JSON.stringify({
        contents: [{ role: "user", parts: [{ text: "Hello" }] }]
    });

    return new Promise((resolve) => {
        const req = https.request(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Content-Length': data.length
            }
        }, (res) => {
            let body = '';
            res.on('data', (chunk) => body += chunk);
            res.on('end', () => {
                if (res.statusCode === 200) {
                    console.log(`✅ SUCCESS: ${modelName}`);
                    resolve(true);
                } else {
                    console.log(`❌ FAILED: ${modelName} (${res.statusCode}) - ${body}`);
                    resolve(false);
                }
            });
        });

        req.on('error', (e) => {
            console.log(`❌ ERROR: ${modelName} - ${e.message}`);
            resolve(false);
        });

        req.write(data);
        req.end();
    });
}

async function run() {
    const models = [
        "gemini-2.0-flash-001",
        "gemini-1.5-flash",
        "gemini-pro",
        "gemini-flash-latest",
        "gemini-1.5-flash-latest",
        "gemini-1.5-pro",
        "gemini-2.0-flash-lite-preview-02-05"
    ];

    console.log("Testing models...");
    for (const m of models) {
        if (await testModel(m)) break; // Stop on first success
    }
}

run();
