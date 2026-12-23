import express from "express";
import { GoogleGenAI } from "@google/genai";

const app = express();
app.use(express.json());
app.use(express.static("public")); // Serves your website folder

const ai = new GoogleGenAI();

const PERSONALITY = `
Your name is Echo. You are a witty, helpful AI assistant.
Keep your answers concise, encouraging, and easy to understand.
`;

// Start Echo's chat memory
const chat = ai.chats.create({
  model: "gemini-3.8-flash",
  config: {
    systemInstruction: PERSONALITY,
    temperature: 0.7,
  },
});

// Receive a message from your website and send back Echo's reply
app.post("/chat", async (req, res) => {
  try {
    const response = await chat.sendMessage({ message: req.body.message });
    res.json({ reply: response.text });
  } catch (error) {
    res.status(500).json({ error: "Echo ran into a glitch!" });
  }
});

app.listen(3000, () => {
  console.log("Echo website is live on port 3000!");
});
