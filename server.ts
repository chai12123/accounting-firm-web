import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  app.post("/api/advise", async (req, res) => {
    try {
      const { description } = req.body;
      if (!description) {
        return res.status(400).json({ error: "Description is required" });
      }

      const prompt = `
You are an AI advisor for an accounting firm called "Pattarakit Accounting".
Based on the user's business description: "${description}"
You must recommend EXACTLY ONE of these packages:

- Starter (฿4,900/month): for small/new businesses. Includes basic bookkeeping and tax filing.
- Growth (฿9,900/month): for growing businesses with employees. Adds payroll and tax planning.
- Pro (฿18,900/month): for established businesses needing full service. Adds audit, advisory, and dedicated accountant.

Recommend the package and provide a short Thai explanation (2-3 sentences) why it fits. 
Return the result in JSON format with "package" (string: Starter, Growth, or Pro) and "reason" (string in Thai).
      `;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              package: { type: Type.STRING, description: "The recommended package name: Starter, Growth, or Pro." },
              reason: { type: Type.STRING, description: "A short Thai explanation (2-3 sentences) why this package fits." }
            },
            required: ["package", "reason"]
          }
        }
      });

      const jsonStr = response.text?.trim() || "{}";
      const result = JSON.parse(jsonStr);

      res.json(result);
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Failed to generate recommendation" });
    }
  });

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
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
