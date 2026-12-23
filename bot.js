import { GoogleGenAI } from "@google/genai";
import * as readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

// 1. Connect to Gemini (automatically reads your GEMINI_API_KEY)
const ai = new GoogleGenAI();

// 2. Define Echo's custom personality and rules
const PERSONALITY = `
Your name is Echo. You are a witty, helpful AI assistant.
Keep your answers concise, encouraging, and easy to understand.
`;

async function main() {
  // 3. Create a chat session with memory and Echo's custom rules
  const chat = ai.chats.create({
    model: "gemini-3.8-flash",
    config: {
      systemInstruction: PERSONALITY,
      temperature: 0.7,
    },
  });

  const rl = readline.createInterface({ input, output });
  console.log("Echo is online! Type 'quit' to exit.\n");

  // 4. Run the conversation loop
  while (true) {
    const userMessage = await rl.question("You: ");

    if (["quit", "exit"].includes(userMessage.trim().toLowerCase())) {
      console.log("Goodbye!");
      rl.close();
      break;
    }

    // Send your message and print Echo's reply
    const response = await chat.sendMessage({ message: userMessage });
    console.log(`\nEcho: ${response.text}\n`);
  }
}

main();
