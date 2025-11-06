import { createContext, useContext, useEffect, useState } from "react";

const AppContext = createContext();
export const AllContext = ({ children }) => {
  //  Section For The use NAvigate Hook

  const [user, setUser] = useState(null);
  const [chats, setChats] = useState([]);
  const [selectedChat, setSelectedChat] = useState(null);

  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

  const fetchUser = async () => {};

  const fetchUserChats = async () => {};

  useEffect(() => {
    if (user) {
      fetchUserChats();
    } else {
      setChats([]);
      setSelectedChat(null);
    }
  }, [user]);

  useEffect(() => {
    fetchUser();
  }, []);

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);

  const value = {};
  return <AppContext.Provider value={value}></AppContext.Provider>;
};

export const useAllContext = () => useContext(AppContext);
