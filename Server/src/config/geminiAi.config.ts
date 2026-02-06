import { OpenAI } from "openai";
import {config} from "dotenv";
config()

const openAi = new OpenAI({
  apiKey: process.env.GEMINI_KEY,
  baseURL: process.env.GEMINI_URL,
});

export default openAi;
