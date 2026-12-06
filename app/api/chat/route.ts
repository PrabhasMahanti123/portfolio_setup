import { personalData, projectsData, experienceData, skillsData } from "@/lib/data"
import { GoogleGenerativeAI } from "@google/generative-ai"

export const runtime = "nodejs"



// Portfolio information context
const PORTFOLIO_CONTEXT = `You answer questions about Prabhas Naidu Mahanti's portfolio.
Only use these facts; do not invent achievements or source availability.
${JSON.stringify({ personalData, projectsData, experienceData, skills: skillsData.map(({ category, skills }) => ({ category, skills })) })}
The formulary source is pending. MediRAG is a new reference implementation with no verified benchmark scores.
The orchestration source is a TypeScript/Playwright/Python local MVP, not the LangGraph implementation described in the resume.
`

export async function POST(req: Request) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return new Response(JSON.stringify({ error: "Server Configuration Error: GEMINI_API_KEY is missing in .env file." }), {
        status: 500,
        headers: { "Content-Type": "application/json" },
      })
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    const { messages } = await req.json()
    if (!Array.isArray(messages) || messages.length < 1 || messages.length > 30 || messages.some((m: any) => !m || !["user", "assistant"].includes(m.role) || typeof m.content !== "string" || m.content.length > 4000)) {
      return Response.json({ error: "Invalid conversation" }, { status: 400 })
    }

    // Add portfolio context to the conversation
    const systemMessage = {
      role: "user" as const,
      parts: [{ text: PORTFOLIO_CONTEXT }]
    }

    // Format messages for Gemini: [{role: "user"|"model", parts: [{text: string}]}]
    const formattedMessages = [
      systemMessage,
      ...messages.map((m: any) => ({
        role: m.role === "assistant" ? "model" : "user",
        parts: [{ text: m.content }]
      }))
    ]

    // List of models to try in order of preference
    const modelsToTry = [process.env.GEMINI_MODEL || "gemini-2.5-flash"];

    let text = "";
    let lastError = null;
    let success = false;

    for (const modelName of modelsToTry) {
      try {
        console.log(`Attempting to generate with model: ${modelName}`);
        const model = genAI.getGenerativeModel({ model: modelName });
        const result = await model.generateContent({
          contents: formattedMessages
        });
        text = result.response.text();
        success = true;
        break; // Stop if successful
      } catch (e: any) {
        console.error(`Failed with model ${modelName}:`, e.message);
        lastError = e;
        // Continue to next model
      }
    }

    if (!success) {
      // If all models failed, throw a descriptive error
      const is404 = lastError?.message?.includes("404");
      const customError = is404
        ? "Models not found. Ensure your API Key is from Google AI Studio (aistudio.google.com), NOT Google Cloud Vertex AI."
        : (lastError?.message || "Failed to generate response");
      throw new Error(customError);
    }

    return new Response(JSON.stringify({ text }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    })
  } catch (error: any) {
    console.error("Chat API Fatal Error:", error)
    return new Response(JSON.stringify({ error: `AI Error: ${error.message}` }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    })
  }
}