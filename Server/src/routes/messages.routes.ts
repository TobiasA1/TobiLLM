import express  from 'express';
import { imagePrompts, textPrompts } from '../controllers/message.controller.ts';
import { authorize } from '../middlewares/authorize.ts';


const messageRoutes = express.Router()

messageRoutes.post("/text",authorize,textPrompts)
messageRoutes.post("/image",authorize, imagePrompts);

export default messageRoutes