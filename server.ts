import { GoogleGenAI, Type } from "@google/genai";
import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

const WORD_COUNT = 25;

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Server-side endpoint to generate words securely
  app.get("/api/gemini/generate", async (req, res) => {
    try {
      if (!process.env.GEMINI_API_KEY) {
        throw new Error("GEMINI_API_KEY is missing from environment secrets.");
      }

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: `Genereer een lijst van precies ${WORD_COUNT} unieke, losse zelfstandige naamwoorden in het Nederlands die nauw gerelateerd zijn aan:
        1. Gezondheidszorgmarketing en patiëntencommunicatie (bijv. PATIËNT, ARTS, VERPLEEGKUNDIGE, TRIAGE, KLINIEK, EPD, PRIVACY, AVG, ZORG)
        2. Agile werken en productontwikkeling (bijv. SCRUM, KANBAN, SPRINT, SPRINT-BACKLOG, RETRO, BLOCKER, KPI, BRIEFING, SCOPE, AGILE, STAKEHOLDER).
        Wees creatief, zorg dat de woorden makkelijk te raden zijn in een Codenames-omgeving. Zonder lidwoorden, volledig in HOOFDLETTERS, maximaal 2 woorden per term. Geen accenten of speciale tekens waar dat niet hoeft (gebruik gewone letters of standaard trema's waar nodig).`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              words: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
            },
            required: ["words"]
          },
        },
      });

      const text = response.text;
      const json = JSON.parse(text || '{"words": []}');
      let words: string[] = json.words || [];

      // Clean terms
      words = words.map((w: string) => w.toUpperCase().trim()).filter(Boolean);

      res.json({ words });
    } catch (error: any) {
      console.error("Server-side Gemini generation failed:", error);
      res.status(500).json({ error: error.message || "Zorg-woordengeneratie is mislukt door een fout." });
    }
  });

  // Vite middleware setup
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server is gestart en luistert op http://0.0.0.0:${PORT}`);
  });
}

startServer();
