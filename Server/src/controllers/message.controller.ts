import axios from "axios";
import type { Request, Response } from "express";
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

    const { choices }: unknown = await openAi.chat.completions
      .create({
        model: "gemini-2.0-flash",
        messages: [
          {
            role: "user",
            content: prompt,
          },
        ],
      })
      .catch((err) => {
        if (err instanceof Error) {
          return res.status(500).json({
            error: true,
            message: err.message,
          });
        } else {
          res.status(500).json({
            error: true,
            message: err.message,
          });
        }
      });

    const response = { ...choices[0].message, createdAt: Date.now() };
    res.status(200).json({ error: false, response });
    chat.messages.push({ role: "assistant" }, response);
    await chat.save();
  } catch (error) {
    if (error instanceof Error) {
      return res.status(500).json({ error: true, message: error.message });
    } else {
      res.status(500).json({ error: true, message: "unknown server error" });
    }
  }
};

// Image AI MESSAGE CHAT
export const imagePrompts = async (req: Request, res: Response) => {
  const { userid } = req.session;
  const { chatId, prompt, isPublished } = req.body;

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
    const encodedPrompt = encodeURIComponent(prompt);
    const genImageUrl = `${process.env.IMAGEKIT_URI}/ik-genimg-prompt-${encodedPrompt}/TobiLLM/${prompt}.png?tr=w-800,h-800`;
    const genImageRes = await axios
      .get(genImageUrl, {
        responseType: "arraybuffer",
      })
      .catch((err) => {
        if (err instanceof Error) {
          return res.status(500).json({
            error: true,
            message: err.message,
          });
        } else {
          res.status(505).json({
            error: true,
            message: err.message,
          });
        }
      });

    const base64Conversion = `data:image/png;base64,${Buffer.from(
      genImageRes.data,
      "binary"
    ).toString("base64")}`;

    const reply = await mykit
      .upload({
        file: base64Conversion,
        fileName: `${prompt.png}`,
        folder: "TobiLLM",
      })
      .catch((err) => {
        if (err instanceof Error) {
          return res.status(500).json({
            error: true,
            message: err.message,
          });
        } else {
          res.status(505).json({
            error: true,
            message: err.message,
          });
        }
      });
    const response = {
      role: "assistant",
      content: reply.url,
      createdAt: Date.now(),
      isPublished,
    };
    res.status(200).json({
      error: false,
      response,
    });

    chat.messages.push(response);
    await chat.save();
  } catch (error) {
    if (error instanceof Error) {
      return res.status(500).json({ error: true, message: error.message });
    } else {
      res.status(500).json({ error: true, message: "unknown server error" });
    }
  }
};
