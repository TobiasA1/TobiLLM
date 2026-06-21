import MongoStore from "connect-mongo";
import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import session from "express-session";
import chatRoutes from "./routes/chats.routes.js";
import messageRoutes from "./routes/messages.routes.js";
import userRoutes from "./routes/users.routes.js";
dotenv.config();
const app = express();

// middlewares
app.use(express.json());
app.use(
  cors({
    origin: process.env.CLIENT,
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

app.set("trust proxy", 1);

const isProduction = process.env.NODE_ENV === "production";

app.use(
  session({
    name: "TobiGPT",
    secret: process.env.SECRET as string,
    saveUninitialized: false,
    resave: false,
    cookie: {
      httpOnly: true,
      secure: isProduction,
      sameSite: isProduction ? "none" : "lax",
      maxAge: 60000 * 60 * 24,
    },
    store: MongoStore.create({
      mongoUrl: process.env.DATABASE_URI,
      collectionName: "sessions",
      ttl: 60000 * 60 * 24,
    }),
  }),
);

// routes
app.use("/api/v1/user", userRoutes);
app.use("/api/v1/chats", chatRoutes);
app.use("/api/v1/messages", messageRoutes);

app.get("/", (req, res) => {
  res.status(200).json({
    message: "welcome to the chat api",
    session: req.session,
    id: req.sessionID,
  });
});

export default app;
