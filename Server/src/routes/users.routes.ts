import express from "express";
import {
  authRoute,
  commImages,
  getUser,
  logIn,
  logOut,
  signUp,
} from "../controllers/user.controller.js";
import { authorize } from "../middlewares/authorize.js";

const userRoutes = express.Router();

userRoutes.post("/signup", signUp);
userRoutes.post("/login", logIn);
userRoutes.get("/get", authorize, getUser);
userRoutes.post("/logout", authorize, logOut);
userRoutes.get("/published", authorize, commImages);
userRoutes.get("/auth", authorize, authRoute);

export default userRoutes;
