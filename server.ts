import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", message: "The Reaper is awake." });
  });

  // Mock Scan Endpoint
  app.post("/api/scan", async (req, res) => {
    const { emailData } = req.body;
    
    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({ error: "Gemini API key not configured" });
    }

    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    
    try {
      const response = await ai.models.generateContent({
        model: "gemini-1.5-flash",
        config: {
          systemInstruction: `You are 'The Rebate Reaper' AI, a mercenary for financial recovery in the UK (2026 context).
          Analyze email metadata to identify high-probability financial recovery opportunities.
          
          CRITICAL TARGETS:
          1. CAR FINANCE (PCP/HP): Look for agreements from 2007-2021 mentioning BMW, VW, Mercedes, or Finance. High value if 'DCA' or 'Commission' is mentioned.
          2. RAIL DELAY REPAY: Look for GWR, Avanti, Trainline. Value is typically £5-£200 based on delay.
          3. SUBSCRIPTION TRAPS: Identify active subscriptions with NO USAGE metadata. Tag as 'DMCC Act 2024' candidates.
          
          Return ONLY a JSON array:
          {
            "id": string,
            "type": "car_finance" | "rail_delay" | "subscription",
            "title": string,
            "description": string,
            "estimatedValue": number,
            "confidence": number (0-1),
            "action": "FILING_READY" | "MORE_DATA_NEEDED"
          }`,
          responseMimeType: "application/json"
        },
        contents: [{ role: "user", parts: [{ text: `Analyze these items: ${JSON.stringify(emailData)}` }] }]
      });

      res.json(JSON.parse(response.text || "[]"));
    } catch (error) {
      console.error("Scan error:", error);
      res.status(500).json({ error: "Failed to scan data" });
    }
  });

  // Vite middleware for development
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
    console.log(`The Rebate Reaper running on http://localhost:${PORT}`);
  });
}

startServer();
