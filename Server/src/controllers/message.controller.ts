import axios from "axios";
import type { Request, Response } from "express";
import { OpenAIError } from "openai";
import mykit from "../config/imageKit.config.ts";
import openAi from "../config/openAi.config.ts";
import Chat from "../models/chat.model.ts";

// TEXT AI MESSAGE CHAT

export const textPrompts = async (req: Request, res: Response) => {
  const { userid } = req.session;
  const { chatId, prompt } = req.body;

  if (!chatId || !prompt || !req.body) {
    return res.status(401).json({
      error: true,
      message: "provide A prompt and a chat collection",
    });
  }

  try {
    const chat = await Chat.findOne({ userid, _id: chatId });
    if (!chat) {
      return res.status(400).json({
        error: true,
        message: "No chat to add to",
      });
    }

    chat.messages.push({ content: prompt });

    const { choices } = await openAi.chat.completions.create({
      model: "gemini-2.0-flash",
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
    });

    const response = { ...choices[0].message, createdAt: Date.now() };
    console.log(choices[0]);
    res.status(200).json({ error: false, response });
    chat.messages.push(response);
    await chat.save();
  } catch (err) {
    if (err instanceof Error || err instanceof OpenAIError) {
      return res.status(500).json({
        error: true,
        message: err.message + " " + err.cause,
      });
    } else {
      res.status(500).json({
        error: true,
        message: "Some Error Occured in the Server",
      });
    }
  }
};

// Image AI MESSAGE CHAT
export const imagePrompts = async (req: Request, res: Response) => {
  const { userid } = req.session;
  const {
    chatId,
    prompt,
    isPublished,
  }: { chatId: string; prompt: string; isPublished: boolean } = req.body;
  if (!chatId || !prompt) {
    return res.status(401).json({
      error: true,
      message: "provide A prompt and a chat collection",
    });
  }

  try {
    const chat = await Chat.findOne({ userid, _id: chatId });
    if (!chat) {
      return res.status(400).json({
        error: true,
        message: "No chat to add to",
      });
    }
    chat.messages.push({ content: prompt });
    // ENCODING THE PROMPT FOR API TO UNDERSTAND
    const encodedPrompt = encodeURIComponent(prompt);
    // CONSTRUCTING THE GENERAL IMAGE URL
    const genImageUrl = `${
      process.env.IMAGEKIT_URI
    }/ik-genimg-prompt-${encodedPrompt}/TobiLLM/${prompt
      .split(" ")
      .join("-")}.png?tr=w-400,h-400`;

const reply = await mykit.upload({
  file:genImageUrl,
  fileName:`${prompt.split(" ").join("-")}.png`,
  folder:"TobiLLM"
})

   console.log("upload reply:", reply);

    const response = {
      role: "assistant",
      content: reply.url,
      createdAt: Date.now(),
      isPublished,
    };

    console.log(response);

    res.status(200).json({
      error:false,
      response,
    });

    chat.messages.push(response);
    await chat.save();
  } catch (error) {
    if (error instanceof Error) {
      return res.status(503).json({ error: true, message: error.message });
    } else {
         res.status(500).json({ error: true, message: "unknown server error" });
    }
  }
};
