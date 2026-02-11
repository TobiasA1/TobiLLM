import type {
  appContextValues,
  auth,
  chats as ChatType,
  getChatD,
  getUserD,
  User,
} from "@/types/appTypes";
import axios, { AxiosError } from "axios";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const chatAPI = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true,
});

const AppContext = createContext<appContextValues | null>(null);

export const AllContextProvider = ({ children }: { children: ReactNode }) => {
  const navigate = useNavigate();

  const [user, setUser] = useState<User | null>(null);
  const [chats, setChats] = useState<ChatType[]>([]);
  const [selectedChat, setSelectedChat] = useState<ChatType | null>(null);
  // const [authChecked, setAuthChecked] = useState(false);
  const [theme, setTheme] = useState<string>(
    localStorage.getItem("theme") || "dark"
  );
  const [loading, setLoading] = useState<boolean>(true);

  // fetchUser: properly set loading at the start, handle errors, and set user
  const fetchUser = useCallback(async () => {
    setLoading(true);
    try {
      const { data }: { data: getUserD } = await chatAPI.get("/user/get");
      if (!data.error) {
        setUser(data.user);
      } else {
        toast.error(data.message);
        setUser(null);
      }
    } catch (error) {
      if (error instanceof AxiosError) {
        console.error(
          "fetchUser:",
          error.response?.data.message || error.message
        );
        toast.error(error.response?.data.message || error.message);
      } else {
        console.error("fetchUser: unknown error");
      }
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * fetchChats:
   * - Fetches chats
   * - If zero chats, create one and re-fetch (creates on server side)
   * - Stable: no circular dependency with createnewChat (we call chatAPI.create directly here)
   */
  const fetchChats = useCallback(async () => {
    try {
      const { data }: { data: getChatD } = await chatAPI.get("/chats/get");

      if (!data.error) {
        if (data.chats.length === 0) {
          await chatAPI.get("/chats/create");
          // re-fetch
          const { data: newData }: { data: getChatD } = await chatAPI.get(
            "/chats/get"
          );
          if (!newData.error) {
            setChats(newData.chats);
            setSelectedChat(newData.chats[0] ?? null);
          } else {
            toast.error(newData.message);
          }
        } else {
          setChats(data.chats);
          setSelectedChat(data.chats[0] ?? null);
        }
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      if (error instanceof AxiosError) {
        console.error(
          "fetchChats:",
          error.response?.data.message || error.message
        );
        toast.error(error.response?.data.message || error.message);
      } else {
        console.error("fetchChats: unknown error");
      }
    } finally {
      setLoading(false);
    }
  }, []);

  // CREATE NEW CHAT
  const createnewChat = useCallback(async () => {
    try {
      if (!user) {
        toast("Please login to create a new chat");
        navigate("/login");
        return;
      }
      await chatAPI.get("/chats/create");
      await fetchChats();
    } catch (error) {
      if (error instanceof AxiosError) {
        console.error(
          "createnewChat:",
          error.response?.data.message || error.message
        );
        toast.error(error.response?.data.message || error.message);
      } else {
        console.error("createnewChat: unknown error");
      }
    } finally {
      setLoading(false);
    }
  }, [user, navigate, fetchChats]);

  const checkAuth = useCallback(async () => {
    setLoading(true);
    try {
      const { data, status }: { data: auth; status: number } =
        await chatAPI.get("/user/auth");
      if (status === 304 && user) {
        return;
      }
      if (!data.error) {
        await fetchUser();
        console.log(data.message);
        navigate("/dashboard");
        return;
      } else {
        setUser(null);
      }
    } catch (error) {
      if (error instanceof AxiosError) {
        console.error(
          "auth check:",
          error.response?.data.message || error.message
        );
      } else {
        console.error("auth check: unknown error");
      }
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, [fetchUser, navigate, user]);

  useEffect(() => {
    if (user) {
      fetchChats();
    } else {
      setChats([]);
      setSelectedChat(null);
    }
  }, [user, fetchChats]);

  // Initial auth check
  useEffect(() => {
    void checkAuth();
  }, [fetchUser]);

  // THEME TOGGLE
  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  // MEMOIZING VALUES
  const values = useMemo<appContextValues>(
    () => ({
      user,
      setUser,
      theme,
      setTheme,
      chats,
      setChats,
      fetchUser,
      fetchChats,
      navigate,
      selectedChat,
      setSelectedChat,
      createnewChat,
      loading,
      setLoading,
      chatAPI,
      checkAuth,
    }),
    [
      user,
      theme,
      chats,
      fetchUser,
      fetchChats,
      navigate,
      selectedChat,
      createnewChat,
      loading,
      checkAuth,
    ]
  );

  return <AppContext.Provider value={values}>{children}</AppContext.Provider>;
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("no context to use");
  }
  return context;
};
