import { OpenAI } from "openai";

const openAi = new OpenAI({
  apiKey: process.env.GEMINI_KEY,
  baseURL: "",
});

export default openAi;
