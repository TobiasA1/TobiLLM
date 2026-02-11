import Logo from "@/assets/logo";
import { useAppContext } from "@/context/AllContext";
import { AxiosError } from "axios";
import { Images, LogOut, Plus, Search, Trash2, User, X } from "lucide-react";
import moment from "moment";
import {
  useState,
  type Dispatch,
  type MouseEvent,
  type SetStateAction,
} from "react";
import toast from "react-hot-toast";
import Switch from "./switchmy";

const SideNav = ({
  className,
  view,
  setView,
}: {
  className?: string;
  view: boolean;
  setView: Dispatch<SetStateAction<boolean>>;
}) => {
  const [search, setSearch] = useState("");
  const {
    user,
    chats,
    navigate,
    setSelectedChat,
    createnewChat,
    setChats,
    fetchChats,
    chatAPI,
  } = useAppContext();

  const logout = async (
    e: MouseEvent<HTMLOrSVGElement, globalThis.MouseEvent>
  ) => {
    try {
      e.stopPropagation();
      const confirmation = window.confirm("Are you sure you want to logout");
      if (!confirmation) return;
      const res = await chatAPI.post("/user/logout");
      if (!res.data.error) {
        localStorage.clear();
        navigate("/");
      }
    } catch (error) {
      if (error instanceof AxiosError) {
        console.log(error.message);
        toast.error(error.message);
      } else {
        console.log("an unknown error occured");
      }
    }
  };

  const deleteChat = async (
    e: MouseEvent<HTMLButtonElement, globalThis.MouseEvent>,
    chatId: string
  ) => {
    try {
      e.stopPropagation();
      const confirmation = window.confirm(
        "Do you really want to delete this chat?"
      );

      if (!confirmation) return;
      const { data } = await chatAPI.delete("/chats/delete", {
        data: {
          chatId,
        },
      });

      if (!data.error) {
        setChats((prev) => prev.filter((chat) => chat._id !== chatId));
        await fetchChats();
        toast.success(data.message);
      }
    } catch (error) {
      if (error instanceof AxiosError) {
        console.log(error.message);
        toast.error(error.message);
      } else {
        console.log("an unknown error occured");
      }
    }
  };

  return (
    <div
      className={`
    border h-full flex flex-col bg-gradient-to-br from-sidebar to-card 
    text-sidebar-foreground px-5 border-r min-w-75 backdrop-blur-2xl
    transition-all duration-500
    
    /* Mobile/Tablet behavior */
    max-md:absolute left-0 z-1
    ${!view ? "max-md:-translate-x-full" : ""}

    /* Desktop behavior: always visible */
    md:translate-x-0 md:static
    ${className}
  `}
    >
      {/* <div
      className={`border h-full flex flex-col bg-gradient-to-br from-sidebar to-card text-sidebar-foreground px-5 border-r min-w-75 backdrop-blur-2xl transition-all duration-500 max-md:absolute left-0 z-1 ${className} ${
        !view && "-translate-x-full"
      }`}
    > */}
      <header className="top-0 border-b w-full p-4 flex justify-between">
        {/* Logo Section */}
        <a href="#">
          <Logo className={`h-auto w-30`} />
        </a>
        <button
          onClick={() => setView(false)}
          className="active:scale-90 cursor-pointer transition-all duration-250 lg:hidden"
        >
          <X />
        </button>
      </header>

      <main className="flex-1 overflow-y-auto  flex flex-col w-full gap-4">
        {/* New Chats Button */}
        <button
          onClick={() => createnewChat()}
          className=" mt-2 text-primary-foreground  border p-3 rounded-2xl active:scale-95 cursor-pointer transition-all duration-250 bg-primary flex justify-center items-center gap-2"
        >
          <Plus />
          New Chat
        </button>

        {/* Search Bar Section */}
        <div className=" text-secondary-foreground flex pl-2 border rounded-2xl items-center py-1">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            type="text"
            placeholder="Search for Chat"
            className="border-none outline-none p-2 flex-1"
          />
          <button className="mr-2 rounded-full p-1 active:scale-95 transition-all duration-250">
            <Search />
          </button>
        </div>

        {/* Chats Section */}
        <section className="overflow-hidden w-full flex-1 flex flex-col items-center">
          {chats.length > 0 && <h2 className="fixed z-10">Chats</h2>}

          {/* Chats         */}
          <div className="mt-6 w-full overflow-y-auto">
            {chats
              .filter((chat) =>
                chat.messages[0]
                  ? chat.messages[0].content
                      .toLowerCase()
                      .includes(search.toLowerCase())
                  : chat.name.toLowerCase().includes(search.toLowerCase())
              )
              .map((chat) => {
                return (
                  <div
                    onClick={() => {
                      setView(false);
                      setSelectedChat(chat);
                      navigate("/dashboard");
                    }}
                    key={chat._id}
                    className=" group relative w-full bg-muted text-secondary-foreground flex flex-col pl-2 border rounded-2xl justify-center py-1 rounded-r-none border-r-0 mt-2"
                  >
                    <h3 className="truncate w-full">
                      {chat.messages.length > 0
                        ? chat.messages[0].content.slice(0, 32)
                        : chat.name}
                    </h3>
                    <p className="text-xs text-muted-foreground italic">
                      {moment(chat.updatedAt).fromNow()}
                    </p>
                    <button
                      onClick={(e) =>
                        toast.promise(deleteChat(e, chat._id), {
                          loading: "Deleting Chat....",
                        })
                      }
                      className="absolute right-4 lg:hidden group-hover:block active:scale-90"
                    >
                      <Trash2 />
                    </button>
                  </div>
                );
              })}
          </div>
        </section>

        {/* COMMUNITY IMAGES SECTION */}
        <button
          onClick={() => {
            navigate("/dashboard/community");
            setView(false);
          }}
          className=" flex justify-center items-center gap-2 text-primary-foreground mb-5 border p-3 rounded-2xl active:scale-95 cursor-pointer transition-all duration-250 bg-primary"
        >
          <Images /> Community images
        </button>
      </main>
      {/* DARK MODE TOGGLE */}
      <div className="w-full border my-2 rounded-lg p-2 flex justify-between">
        <span>Theme</span>
        <Switch />
      </div>

      {/* USER DETAILS SECTION */}
      <footer className="group bg-gradient-to-br from-sidebar-accent to-muted w-full p-2 rounded-t-xl flex justify-between items-center">
        {/* USER INFO */}
        <div className="flex gap-2 items-center">
          <div className="bg-muted rounded-full size-10 flex justify-center items-center">
            <User size={26} />
          </div>
          <div>
            <h3>{user?.fullName}</h3>
            <p className="text-xs">{user?.email}</p>
          </div>
        </div>
        <LogOut
          onClick={(e) =>
            toast.promise(logout(e), {
              loading: "Logging Out....",
            })
          }
          className="active:scale-90 hover:scale-95 mr-1.5"
        />
      </footer>
    </div>
  );
};

export default SideNav;
