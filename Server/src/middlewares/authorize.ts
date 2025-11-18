import type { NextFunction, Request, Response } from "express";

export const authorize = (req: Request, res: Response, next: NextFunction) => {
  const { userId } = req.session;
  if (!userId) {
    return res
      .status(401)
      .json({ error: true, messsage: "you don't have access" });
  }
  if (req.session && req.session.userId) {
    next();
  }
};
