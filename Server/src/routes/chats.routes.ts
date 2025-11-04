import {
  createChat,
  getAllUserChat,
  deleteChat,
} from "../controllers/chats.controller.ts";
import express from "express";

import { authorize } from "../middlewares/authorize.ts";


const chatRoutes = express.Router();

chatRoutes.get("/create", authorize, createChat);
chatRoutes.get("/get", authorize, getAllUserChat);
chatRoutes.delete("/delete", authorize, deleteChat);

export default chatRoutes;
