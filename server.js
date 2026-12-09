import express from 'express';
import { GoogleGenAI } from '@google/genai';

const app = express();
app.use(express.json());

// API key reads automatically from GEMINI_API_KEY environment variable on Render
const ai = new GoogleGenAI({});
const port = process.env.PORT || 3000;

app.get("/*", (req, res) => {
  res.json({ status: "ok", message: "Gemini API server is running" });
});

app.post("/api/generate", async (req, res) => {
  try {
    const { prompt } = req.body;
    if (!prompt) {
      return res.status(400).json({ error: "Missing 'prompt' in request body" });
    }

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    res.json({ text: response.text });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message || "Failed to generate response" });
  }
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
