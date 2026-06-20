import axios from "axios";
import { log } from "console";
import { type Request, type Response } from "express";
import { OpenAIError } from "openai";
import eMailer from "../config/emailer.config.js";
import openAi from "../config/geminiAi.config.js";
import mykit from "../config/imageKit.config.js";
import Chat from "../models/chat.model.js";

//  AI TEXT CHAT
export const textPrompts = async (req: Request, res: Response) => {
  const { userId } = req.session;
  const { chatId, prompt } = req.body;

  if (!chatId || !prompt || !req.body) {
    return res.status(401).json({
      error: true,
      message: "provide A prompt and a chat collection",
    });
  }

  try {
    const chat = await Chat.findOne({ userId, _id: chatId });
    if (!chat) {
      return res.status(400).json({
        error: true,
        message: "No chat to add to",
      });
    }

    chat.messages.push({ content: prompt });

    const { choices } = await openAi.chat.completions.create({
      model: "gemini-3-flash-preview",
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
    });

    const response = { ...choices[0].message, createdAt: Date.now() };
    res.status(200).json({ error: false, response });
    chat.messages.push(response);
    await chat.save();
  } catch (err) {
    if (err instanceof Error || err instanceof OpenAIError) {
      return res.status(501).json({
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

// AI IMAGE CHAT
export const imagePrompts = async (req: Request, res: Response) => {
  const { userId } = req.session;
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

  // POLLINATION IMAGE GENERATION FUNCTION
  const polliNationGen = async (prompt: string) => {
    const safePrompt = encodeURIComponent(prompt);
    const url = `https://image.pollinations.ai/prompt/${safePrompt}`;
    const { data } = await axios.get(url, {
      responseType: "arraybuffer",
    });
    return Buffer.from(data).toString("base64");
  };

  // HUGGINFACE IMAGE GENERATION FUNCTION
  const hugginFaceGen = async (prompt: string) => {
    const { data } = await axios.post(
      // "https://router.huggingface.co/hf-inference/models/black-forest-labs/FLUX.1-schnell" ||

      // "https://router.huggingface.co/hf-inference/models/runwayml/stable-diffusion-v1-5" ||
      //  https://router.huggingface.co/hf-inference/models/prompthero/openjourney ||
      // "https://router.huggingface.co/hf-inference/stabilityai/stable-diffusion-2",
      "https://router.huggingface.co/hf-inference/models/black-forest-labs/FLUX.1-dev",
      // "https://router.huggingface.co/hf-inference/models/stabilityai/sdxl-turbo",
      {
        inputs: prompt,
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.HUGGINGFACE_KEY}`,
          Accept: "image/png",
        },
        responseType: "arraybuffer",
        timeout: 30000,
      },
    );
    return Buffer.from(data).toString("base64");
  };

  // IMAGEKIT IMAGE GENERATION FUNCTION
  const imageKitGen = async (prompt: string) => {
    const encodedPrompt = encodeURIComponent(prompt);
    const ImageUrl = `${
      process.env.IMAGEKIT_URI
    }/ik-genimg-prompt-${encodedPrompt}/TobiLLM/${prompt
      .split(" ")
      .join("-")}.png?tr=w-800,h-800`;
    const { data } = await axios.get(ImageUrl, { responseType: "arraybuffer" });
    return Buffer.from(data).toString("base64");
  };

  // IMAGE GENERATION TRY TO GENERATE
  try {
    const chat = await Chat.findOne({ userId, _id: chatId });
    if (!chat) {
      return res.status(400).json({
        error: true,
        message: "No chat to add to",
      });
    }
    chat.messages.push({ content: prompt });

    let base64: string = "";

    try {
      base64 = await polliNationGen(prompt);
      log("pollination success");
    } catch (error: any) {
      console.log(
        "Pollination failed, trying huggingFace...",
        error.response?.data || error.message,
      );
      try {
        base64 = await hugginFaceGen(prompt);
        log("huggingFace success");
      } catch (error: any) {
        console.log(
          "HugginFace failed, trying imageKit...",
          error.response?.data.toString() || error.message.toString(),
        );
        try {
          base64 = await imageKitGen(prompt);
          log("imageKit success");
        } catch (error: any) {
          console.error(
            "imageKit failed",
            error.response?.data.toString() || error.message.toString(),
          );
          if (error instanceof Error) {
            return res.status(500).json({
              error: true,
              message: error.message,
            });
          } else {
            res.status(500).json({
              error: true,
              message: error.response?.data || "Image generation failed",
            });
          }
        }
      }
    }

    const reply = await mykit.upload({
      file: base64,
      fileName: `${prompt.split(" ").join("-")}.png`,
      folder: "TobiLLM",
    });

    const response = {
      role: "assistant",
      isImage: true,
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
      return res.status(505).json({ error: true, message: error.message });
    } else {
      res.status(500).json({ error: true, message: "unknown server error" });
    }
  }
};

export const emailMe = async (req: Request, res: Response) => {
  const {
    name,
    email,
    message,
  }: { name: string; email: string; message: string } = req.body;

  if (name.length === 0 || email.length === 0 || message.length === 0) {
    return res.status(401).json({
      error: true,
      message: "Name,Email and Message Must be provided",
    });
  }

  try {
    log(process.env.GOOGLE_USER);
    const response = await eMailer.sendMail({
      from: `${name} <${email}>`,
      to: process.env.GOOGLE_USER,
      replyTo: email,
      text: message,
      subject: `Contacted from ${name}`,
      envelope: {
        from: `${name} <${email}>`,
        to: process.env.GOOGLE_USER,
      },
    });

    if (response) {
      console.log(response.accepted, response.messageId);
      res.status(200).json({
        error: false,
        message: " Message Sent Thank you",
      });
    }
  } catch (error) {
    if (error instanceof Error) {
      return res.status(500).json({ error: true, message: error.message });
    } else {
      res.status(500).json({ error: true, message: "unknown server error" });
    }
  }
};
