import { Chat, GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: "AIzaSyBXQHOytcRZ6Bp3TdMHPN9AQI5RESbWvBY" });

async function runChat(prompt) {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
  });

//   const result = await Chat.sendMessage(prompt);
//   const response = result.response;
  console.log(response.text);
  return response.text;
}

export default runChat;


