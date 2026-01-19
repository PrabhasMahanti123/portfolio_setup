const { GoogleGenerativeAI } = require("@google/generative-ai");
const fs = require('fs');
const path = require('path');

async function testGemini() {
    try {
        // 1. Manually read .env to avoid dotenv dependency issues if not installed
        const envPath = path.join(__dirname, '.env');
        if (!fs.existsSync(envPath)) {
            console.error("❌ ERROR: .env file not found at " + envPath);
            return;
        }

        const envContent = fs.readFileSync(envPath, 'utf8');
        const match = envContent.match(/GEMINI_API_KEY=(.*)/);

        if (!match || !match[1]) {
            console.error("❌ ERROR: GEMINI_API_KEY not found in .env file");
            return;
        }

        const apiKey = match[1].trim().replace(/^["']|["']$/g, ''); // Remove quotes if present

        console.log("🔑 API Key found: " + apiKey.substring(0, 8) + "..." + apiKey.substring(apiKey.length - 4));
        console.log("   Length:", apiKey.length);

        if (!apiKey.startsWith("AIza")) {
            console.warn("⚠️ WARNING: Key does not start with 'AIza'. This usually indicates an invalid Google API Key.");
        }

        // 2. Initialize Gemini
        const genAI = new GoogleGenerativeAI(apiKey);

        // 3. Test Models
        const models = ["gemini-pro", "gemini-1.5-flash"];

        for (const modelName of models) {
            console.log(`\n🤖 Testing model: ${modelName}...`);
            try {
                const model = genAI.getGenerativeModel({ model: modelName });
                const result = await model.generateContent("Say hello");
                const response = await result.response;
                const text = response.text();
                console.log(`✅ SUCCESS with ${modelName}! Response: "${text.trim()}"`);
                return; // Exit on first success
            } catch (error) {
                console.error(`❌ FAILED with ${modelName}:`);
                console.error(`   Error Message: ${error.message}`);
                if (error.message.includes("404")) {
                    console.log("   (404 implies model not found or key not authorized for this model)");
                }
            }
        }

    } catch (e) {
        console.error("❌ CRITICAL ERROR:", e);
    }
}

testGemini();
