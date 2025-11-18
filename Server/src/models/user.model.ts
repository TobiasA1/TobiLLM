import mongoose, { Model } from "mongoose";

export interface myUser {
  _id: string;
  fullName: string;
  email: string;
  password: string;
  createdAt: Date;
  updatedAt: Date;
}
const userSchema = new mongoose.Schema(
  {
    fullName: { type: String },
    email: { type: String },
    password: { type: String },
  },
  { timestamps: true }
);

const User = mongoose.model("User", userSchema); 
export default User;
