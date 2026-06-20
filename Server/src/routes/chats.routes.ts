import express from "express";
import {
  createChat,
  deleteChat,
  getAllUserChat,
} from "../controllers/chats.controller.js";

import { authorize } from "../middlewares/authorize.js";

const chatRoutes = express.Router();

chatRoutes.get("/create", authorize, createChat);
chatRoutes.get("/get", authorize, getAllUserChat);
chatRoutes.delete("/delete", authorize, deleteChat);

export default chatRoutes;
