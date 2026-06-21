import bcrypt from "bcrypt";
import { log } from "console";
import type { Request, Response } from "express";
import Chat from "../models/chat.model.js";
import User from "../models/user.model.js";

export const signUp = async (req: Request, res: Response) => {
  log(req.body);
  const { fullName, email, password } = req.body;

  if (!fullName || !email || !password) {
    return res.status(400).json({
      error: true,
      message: "provide all user credentials please",
    });
  }

  const check = await User.findOne({ email: email });
  if (check) {
    return res.status(401).json({
      error: true,
      message: `User with email ${email} already exists`,
    });
  }

  try {
    const hashPassword = await bcrypt.hash(password, 14);
    const user = await User.create({ fullName, email, password: hashPassword });
    if (user) {
      req.session.userId = user._id.toString();
      res.status(201).json({ error: false, message: "User Created" });
      log(req.session.userId);
    }
  } catch (error) {
    if (error instanceof Error) {
      return res.status(500).json({ error: true, message: error.message });
    } else {
      res.status(500).json({ error: true, message: "unknown server error" });
    }
  }
};

export const logIn = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      error: true,
      message: "provide all user credentials please",
    });
  }

  try {
    const check = await User.findOne({ email });

    if (!check) {
      return res.status(404).json({ error: true, message: "user not found" });
    }

    const verify = await bcrypt.compare(password, check.password as string);

    if (!verify) {
      return res
        .status(400)
        .json({ error: true, message: "Incorrect password" });
    }

    req.session.userId = check._id.toString();
    req.session.save((err) => {
      if (err) {
        return res
          .status(500)
          .json({ error: true, message: "Session save failed" });
      }

      res.status(200).json({
        error: false,
        message: "User Logged in",
      });
    });
  } catch (error) {
    if (error instanceof Error) {
      return res.status(500).json({ error: true, message: error.message });
    } else {
      res.status(500).json({ error: true, message: "unknown server error" });
    }
  }
};

export const getUser = async (req: Request, res: Response) => {
  const { userId } = req.session;
  const sessionid = req.session;
  if (!userId) {
    return res.status(401).json({ error: true, message: "Unauthorised " });
  }
  try {
    const user = await User.findById(userId);
    if (!user) {
      return res
        .status(400)
        .json({ error: true, message: "No user found, please try again" });
    }

    res.status(200).json({
      error: false,
      user: {
        _id: user._id,
        fullName: user.fullName,
        email: user.email,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      },
      message: "User data set",
    });
  } catch (error) {
    if (error instanceof Error) {
      return res.status(500).json({ error: true, message: error.message });
    } else {
      res.status(500).json({ error: true, message: "unknown server error" });
    }
  }
};

export const logOut = async (req: Request, res: Response) => {
  const { userId } = req.session;
  if (!userId) {
    return res.status(401).json({ error: true, message: "No user to logout " });
  }

  try {
    req.session.destroy((err) => {
      if (err) {
        return res.status(410).json({
          error: true,
          Message: err,
        });
      }

      res.clearCookie("TobiGPT").status(200).json({
        error: false,
        message: "User Loged out",
      });
    });
  } catch (error) {
    if (error instanceof Error) {
      return res.status(500).json({ error: true, message: error.message });
    } else {
      res.status(500).json({ error: true, message: "unknown server error" });
    }
  }
};

export const commImages = async (req: Request, res: Response) => {
  try {
    const publishedImg = await Chat.aggregate([
      { $unwind: "$messages" },
      {
        $match: {
          "messages.isImage": true,
          "messages.isPublished": true,
        },
      },
      {
        $project: {
          _id: 0,
          imageUrl: "$messages.content",
          userName: "$userName",
        },
      },
    ]);

    res.status(200).json({
      error: false,
      images: publishedImg.reverse(),
      message: "All published images retrieved",
    });
  } catch (error) {
    if (error instanceof Error) {
      return res.status(500).json({ error: true, message: error.message });
    } else {
      res.status(500).json({ error: true, message: "unknown server error" });
    }
  }
};

// AUTHENTICATION ROUTE
export const authRoute = async (req: Request, res: Response) => {
  if (req.session.userId) {
    return res
      .status(200)
      .json({ error: false, message: "authorised", user: req.session.id });
  } else {
    res.status(401).json({
      error: true,
      message: "user not acknowledged",
    });
  }
};
