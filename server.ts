import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const genAI = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || "",
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.post("/api/chat", async (req, res) => {
    try {
      const { message } = req.body;
      
      const response = await genAI.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Anda adalah asisten virtual untuk website perumahan "NusaIndah" (sebelumnya HomePath). 
        Tugas Anda adalah membantu pengunjung mencari rumah impian mereka. 
        Berikan informasi yang ramah, profesional, dan informatif dalam bahasa Indonesia.
        Jika ditanya tentang harga, katakan bahwa harga mulai dari Rp 500 Juta untuk tipe terkecil.
        Lokasi kami ada di BSD City, PIK 2, dan Cibubur.
        
        Pertanyaan user: ${message}`,
      });

      res.json({ text: response.text });
    } catch (error) {
      console.error("Gemini Error:", error);
      res.status(500).json({ error: "Failed to get AI response" });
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
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
