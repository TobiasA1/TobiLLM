import mongoose from "mongoose";

const chatSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true },
    userName: { type: String, required: true },
    name: { type: String },
    messages: [
      {
        role: { type: String, default: "user" },
        isImage: { type: Boolean, default: false },
        content: { type: String, required: true },
        isPublished: { type: Boolean, default: false },
        createdAt: { type: Date, default: Date.now() },
      },
    ],
  },
  { timestamps: true }
);

const Chat = mongoose.model("Chat", chatSchema);
export default Chat;
