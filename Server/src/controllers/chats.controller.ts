import type { Request, Response } from "express";
import Chat from "../models/chat.model.ts";
import User from "../models/user.model.ts";

export const createChat = async (req: Request, res: Response) => {
  const { userId } = req.session;

  try {
    const user = await User.findOne({ _id: userId });
    if (!user) {
      return res.status(404).json({
        errror: true,
        message: "no user found",
      });
    }

    const chat = await Chat.create({
      userId,
      userName: user.fullName,
      name: "New Chat",
      messages: [],
    });

    if (!chat) {
      return res.status(404).json({
        errror: true,
        message: "issue with creating default chat",
      });
    }

    res.status(201).json({
      error: false,
      message: "Chat Created successfully",
    });
  } catch (error) {
    if (error instanceof Error) {
      return res.status(400).json({
        error: true,
        message: error.message,
      });
    } else {
      res.status(505).json({
        error: true,
        message: "A crititcal error occure in the chats",
      });
    }
  }
};

export const getAllUserChat = async (req: Request, res: Response) => {
  const { userId } = req.session;

  try {
    const chats = await Chat.find({ userId }).sort({ updatedAt: -1 });
    if (!chats) {
      return res.status(404).json({
        errror: true,
        message: "no chats found",
      });
    }
    if (chats.length === 0) {
      return res.status(200).json({
        error: false,
        chats,
        message: "You have no chats yet",
      });
    }
    res.status(200).json({
      error: false,
      chats,
      message: "Chats retrieved",
    });
  } catch (error) {
    if (error instanceof Error) {
      return res.status(400).json({
        error: true,
        message: error.message,
      });
    } else {
      res.status(505).json({
        error: true,
        message: "A crititcal error occure in the chats",
      });
    }
  }
};

export const deleteChat = async (req: Request, res: Response) => {
  const { userId } = req.session;
  
  
  const { chatId } = req.body;
  console.log(chatId);
  if (!chatId) {
    return res.status(400).json({
      error: true,
      message: "provide the chat to delete",
    });
  }

  try {
    const deleted = await Chat.deleteOne({ userId, _id: chatId });
    if (!deleted) {
      return res.status(400).json({
        error: true,
        message: "no such chat found",
      });
    }

    res.status(200).json({
      error: false,
      message: "Chat Deleted",
    });
  } catch (error) {
    if (error instanceof Error) {
      return res.status(400).json({
        error: true,
        message: error.message,
      });
    } else {
      res.status(505).json({
        error: true,
        message: "A crititcal error occure in the chats",
      });
    }
  }
};
