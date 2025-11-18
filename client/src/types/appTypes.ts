import type { AxiosInstance } from "axios";
import type { Dispatch, SetStateAction } from "react";
import type { NavigateFunction } from "react-router-dom";

export interface User {
  _id: string;
  fullName: string;
  email: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface getUserD {
  error: boolean;
  user: User;
  message: string;
}

export interface messages {
  role: "user" | "assistant";
  isImage: boolean;
  content: string;
  isPublished: boolean;
  createdAt: Date;
}
export interface genText {
  error: boolean;
  response: messages;
  message: string;
}
export interface chats {
  _id: string;
  userId: string;
  userName: string;
  name: string;
  messages: messages[];
  createdAt: Date;
  updatedAt: Date;
}
export interface getChatD {
  error: boolean;
  chats: chats[];
  message: string;
}

export interface appContextValues {
  user: User | null;
  theme: string;
  setChats: React.Dispatch<React.SetStateAction<chats[] | []>>;
  setTheme: React.Dispatch<React.SetStateAction<string>>;
  chats: chats[] | [];
  selectedChat: chats | null;
  setSelectedChat: React.Dispatch<React.SetStateAction<chats | null>>;
  fetchUser: () => Promise<void>;
  fetchChats: () => Promise<void>;
  navigate: NavigateFunction;
  chatAPI: AxiosInstance;
  createnewChat: () => Promise<void>;
  loading: boolean;
  setUser: Dispatch<SetStateAction<User | null>>;
  setLoading: Dispatch<SetStateAction<boolean>>;
  checkAuth: () => Promise<void>;
}

export interface auth {
  error: boolean;
  user?: string;
  message?: string;
}

export interface basicRes {
  error: boolean;
  message: string;
}
export interface comm {
  _id: string;
  imageUrl: string;
  userName: string;
}
export interface commImg {
  error: boolean;
  images: comm[];
  message: string;
}
