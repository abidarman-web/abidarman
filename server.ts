import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

// Server side Gemini client initialization
function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// API Routes
app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.post("/api/ai/assistant", async (req, res) => {
  try {
    const { prompt, userRole } = req.body;
    const ai = getGeminiClient();
    if (!ai) {
      return res.status(500).json({ error: "Gemini API Key is not configured." });
    }

    const systemInstruction = `You are the AI Co-Pilot for 'Abidarman Web App Hub', a modern glassmorphic web app management portal. Abidarman is a Grade 10 student who builds and deploys web applications for school STEM projects, personal tools, and his father's digital office ('digoff').
Current user role in session: '${userRole || 'Abidarman'}'.
Provide clear, encouraging, structured, and practical answers.
If asked about Grade 10 STEM, coding, Web app deployment (Cloud Run, Vercel, Netlify, Docker), or app ideas, provide actionable steps with code snippets where helpful. Use markdown formatting.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: { systemInstruction },
    });

    res.json({ text: response.text || "No response text generated." });
  } catch (err: any) {
    console.error("AI Assistant error:", err);
    res.status(500).json({ error: err.message || "Failed to process AI assistant query" });
  }
});

app.post("/api/ai/app-idea", async (req, res) => {
  try {
    const { prompt } = req.body;
    const ai = getGeminiClient();
    if (!ai) {
      return res.status(500).json({ error: "Gemini API Key is not configured." });
    }

    const systemInstruction = `You are a Senior Full-Stack Architect helping Abidarman (Grade 10 developer) design web applications.
Given a prompt or app idea, generate a structured JSON object with:
{
  "title": "Short catchy app title",
  "description": "2-3 sentence overview of what the app does",
  "category": "School & STEM" | "Father's Digoff" | "Utilities & Tools" | "AI & Innovation" | "Games & Interactive",
  "tags": ["React", "TypeScript", "Tailwind", "Node.js"],
  "features": ["Key Feature 1", "Key Feature 2", "Key Feature 3", "Key Feature 4"],
  "deploymentPlatform": "Cloud Run" | "Vercel" | "Netlify" | "GitHub Pages" | "AI Studio",
  "recommendedStack": "React + Express + Tailwind + Vite",
  "estimatedDevHours": 4,
  "suggestedIcon": "Code"
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: `Design a web app blueprint based on: ${prompt}`,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
      },
    });

    res.json(JSON.parse(response.text || "{}"));
  } catch (err: any) {
    console.error("AI App Blueprint error:", err);
    res.status(500).json({ error: err.message || "Failed to generate app blueprint" });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
