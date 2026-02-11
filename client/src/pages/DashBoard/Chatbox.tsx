import Logo from "@/assets/logo";
import Messages from "@/components/Messages";
import PulsatingDots from "@/components/mvpblocks/pulsating-loader";
import { useAppContext } from "@/context/AllContext";
import type { genText, messages } from "@/types/appTypes";
import { AxiosError } from "axios";
import { SendHorizonal, SquareStop } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import toast from "react-hot-toast";

const Chatbox = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [messages, setmessages] = useState<messages[] | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [prompt, setPrompt] = useState("");
  const [mode, setMode] = useState<"image" | "text" | string>("text");
  const [isPublished, setIsPublished] = useState(false);

  const { selectedChat, user, chatAPI } = useAppContext();

  const submitHandle = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    if (!user) return;
    if (prompt.length < 2) return;
    try {
      if (prompt.length < 2) return;
      const prompt2 = prompt;
      setPrompt("");
      setmessages((prev) => [
        ...prev,
        {
          role: "user",
          content: prompt2,
          createdAt: Date.now(),
          isImage: false,
        },
      ]);

      const { data } = await chatAPI.post<genText>(`/messages/${mode}`, {
        chatId: selectedChat?._id,
        prompt,
        isPublished,
      });

      if (!data.error) {
        setmessages((prev) => [...prev, data.response]);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      if (error instanceof AxiosError) {
        console.log(error.response?.data.message || error.message);
        toast.error(error.response?.data.message || error.message);
      } else {
        console.log("an unknown error occured");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (selectedChat) {
      setmessages(selectedChat.messages);
    }
  }, [selectedChat]);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTo({
        top: containerRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages]);

  return (
    <div className="flex-1 w-full borde flex flex-col justify-between m-5 lg:m-10 xl:mx-30 max-md:mt-15 2xl:pr-40 items-center">
      {/* CHATS */}
      <div
        ref={containerRef}
        className="h-full flex-1 mb-5 overflow-y-scroll w-full"
      >
        {/* IF THERE IS NO SELECTED CHATS THEN DISPLAY */}
        {messages?.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center gap-5 flex-1">
            <Logo className="w-full max-w-56 sm:max-w-68" />
            <p className="text-center text-xl text-secondary-foreground/70">
              Hi I am a Chat Bot created By Tobias <br />
              You can ask Me anything At All
            </p>
          </div>
        )}

        {messages?.map((message, index) => {
          return <Messages key={index} message={message} />;
        })}

        {/* LOADING FOR CHAT */}
        {loading && (
          <PulsatingDots className={`w-full justify-start p-1 my-2 mb-4`} />
        )}
      </div>

      {/* OPTION TO PUBLISH IMAGE TO COMMUNITY */}
      {mode === "image" && (
        <label className="inline-flex items-center gap-2 mb-3 text-sm mx-auto">
          <p>publish to community?</p>
          <input
            type="checkbox"
            className="cursor-pointer"
            checked={isPublished}
            onChange={(e) => setIsPublished(e.target.checked)}
          />
        </label>
      )}

      {/* INPUT FOR CHATS */}
      <form
        onSubmit={submitHandle}
        className="bg-secondary/40 border rounded-full flex gap-3 items-center p-3 w-full max-w-2xl "
      >
        <select
          className="text-sm pl-2 pr-3 outline-none"
          onChange={(e) => setMode(e.target.value)}
          value={mode}
        >
          <option className="bg-secondary" value={`text`}>
            Text
          </option>
          <option className="bg-secondary" value={`image`}>
            Image
          </option>
        </select>

        <input
          onChange={(e) => setPrompt(e.target.value)}
          value={prompt}
          type="text"
          placeholder="Ask your Question"
          className="flex-1 w-full text-sm outline-none"
        />

        <button
          type="submit"
          className="p-2 bg-primary rounded-full text-primary-foreground active:scale-95"
          disabled={loading}
        >
          {loading ? <SquareStop /> : <SendHorizonal />}
        </button>
      </form>
    </div>
  );
};

export default Chatbox;
