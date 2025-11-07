import "dotenv/config";
import express from "express";
import cors from "cors";
import { GoogleGenAI } from "@google/genai";

const app = express();

// ✅ Inisialisasi Gemini
const ai = new GoogleGenAI({ apiKey: process.env.GOOGLE_API_KEY });
const GEMINI_MODEL = "gemini-2.5-flash"; // model yang umum aktif di semua akun

// ✅ Middleware
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

// ✅ Endpoint utama chatbot
app.post("/api/chat", async (req, res) => {
  const { messages } = req.body;

  try {
    // Validasi input
    if (!Array.isArray(messages)) throw new Error("Messages must be an array");

    // Siapkan format untuk Gemini API
    const contents = messages.map(({ role, content }) => ({
      role,
      parts: [{ text: content }],
    }));

    // Kirim ke Gemini API
    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents,
    });

    // Kirim balik hasil ke frontend / Postman
    res.status(200).json({ result: response.text });
  } catch (e) {
    console.error("❌ Server error:", e);
    res.status(500).json({ message: e.message });
  }
});

// ✅ Jalankan server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`✅ Server is running on http://localhost:${PORT}`));
