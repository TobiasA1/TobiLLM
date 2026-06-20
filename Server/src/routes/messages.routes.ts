import express  from 'express';
import { emailMe, imagePrompts, textPrompts } from '../controllers/message.controller.js';
import { authorize } from '../middlewares/authorize.js';


const messageRoutes = express.Router()

messageRoutes.post("/text",authorize,textPrompts)
messageRoutes.post("/image",authorize, imagePrompts);
messageRoutes.post("/email",emailMe);

export default messageRoutes