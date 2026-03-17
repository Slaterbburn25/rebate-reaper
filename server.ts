import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

// Load from both .env and .env.local
dotenv.config();
dotenv.config({ path: path.resolve(process.cwd(), '.env.local') });

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", message: "The Reaper is awake." });
  });

  // Mock Scan Endpoint with Fallback
  app.post("/api/scan", async (req, res) => {
    const apiKey = process.env.GEMINI_API_KEY;
    
    // Fallback static data if API Key is missing
    const fallbackData = [
      { id: 'pcp-bmw-2018', type: 'car_finance', title: 'BMW PCP Hidden Commission', description: 'Agreement PCP-9921 from 2018. Discretionary commission detected.', estimatedValue: 2450.00, confidence: 0.98, action: 'FILING_READY' },
      { id: 'rail-gwr-feb', type: 'rail_delay', title: 'GWR Delay Repay: Reading to Paddington', description: '45-minute delay detected on Feb 12th.', estimatedValue: 42.50, confidence: 0.95, action: 'FILING_READY' },
      { id: 'sub-gym-exit', type: 'subscription', title: 'PureGym Membership Exit', description: 'Identifying zero-usage period of 6 months. DMCC Act candidate.', estimatedValue: 270.00, confidence: 0.89, action: 'FILING_READY' },
      { id: 'pcp-vw-2017', type: 'car_finance', title: 'Volkswagen Finance Redress', description: 'Hidden fee structure identified in 2017 contract.', estimatedValue: 1850.00, confidence: 0.92, action: 'FILING_READY' },
      { id: 'sub-adobe-trap', type: 'subscription', title: 'Adobe Creative Cloud Termination', description: 'Unfair contract term detected under 2024 Digital Markets Act.', estimatedValue: 145.00, confidence: 0.94, action: 'FILING_READY' },
      { id: 'rail-avanti-jan', type: 'rail_delay', title: 'Avanti West Coast: Manchester Delay', description: 'Full refund eligibility for 60+ min delay.', estimatedValue: 85.00, confidence: 0.99, action: 'FILING_READY' }
    ];

    if (!apiKey || apiKey === 'YOUR_GEMINI_API_KEY_HERE') {
      console.warn("⚠️ GEMINI_API_KEY missing. Using high-fidelity fallback data.");
      return res.json(fallbackData);
    }

    try {
      const genAI = new GoogleGenAI(apiKey);
      const model = genAI.getGenerativeModel({ 
        model: "gemini-1.5-flash",
        generationConfig: { responseMimeType: "application/json" }
      });
      
      const prompt = `You are 'The Rebate Reaper' AI. 
      Generate a LIST OF 6-8 varied financial recovery items for a UK user in 2026.
      
      Include:
      - 2 Car Finance (PCP) claims from 2014-2019 (Values £1500-£4500)
      - 3 Rail Delay Repay items from the last 3 months (Values £12-£85)
      - 2-3 Subscription Traps (Gyms, Software, Streaming) with NO USAGE (Values £30-£150)
      
      Return ONLY a JSON array of objects:
      {
        "id": string (unique slug),
        "type": "car_finance" | "rail_delay" | "subscription",
        "title": string,
        "description": string,
        "estimatedValue": number,
        "confidence": number,
        "action": "FILING_READY"
      }`;

      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      res.json(JSON.parse(text || "[]"));
    } catch (error) {
      console.error("Scan error:", error);
      // Even if AI fails, return fallback so the user experience doesn't break
      res.json(fallbackData);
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
    console.log(`💀 The Rebate Reaper is running at http://localhost:${PORT}`);
  });
}

startServer();
