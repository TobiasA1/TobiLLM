import type { messages } from "@/types/appTypes";
// 💡 CHANGE: Switched to a popular dark theme from highlight.js
import "highlight.js/styles/atom-one-dark.css";
import { User } from "lucide-react";
import moment from "moment";
import rehypeHighlight from "rehype-highlight";
import rehypeRaw from "rehype-raw";
import remarkGfm from "remark-gfm";

import Markdown from "react-markdown";

const Messages = ({ message }: { message: messages }) => {
  return (
    <div>
      {message.role === "user" ? (
        // USER PROMPT SECTION
        <div className="flex my-4 gap-2 justify-end items-start">
          <div className="flex flex-col gap-2 p-4 bg-card border rounded-lg max-w-2xl">
            <p className="text-sm">{message.content}</p>
            <span className="text-xs text-muted-foreground">
              {moment(message.createdAt).fromNow()}
            </span>
          </div>

          <span className="rounded-full bg-secondary flex justify-center items-center p-1.5">
            <User size={22} />
          </span>
        </div>
      ) : (
        // AI RESPONSE SECTION

        // IMAGE SECTION
        <div className="inline-flex flex-col gap-2 p-2 px-4 max-w-xl bg-primary/20 border/30 rounded-lg my-4">
          {message.isImage ? (
            <img
              src={message.content}
              alt=""
              className="mt-2 rounded-lg w-full max-w-md"
            />
          ) : (
            // TEXT SECTION
            <div
              className="text-sm prose prose-invert text-card-foreground max-w-full break-words
  prose-pre:bg-black/50 prose-pre:text-card-foreground prose-pre:rounded-lg
  prose-pre:overflow-x-auto prose-pre:[white-space:pre-wrap] prose-pre:[word-break:break-word]
  **prose-li:text-card-foreground prose-ol:text-card-foreground prose-ul:text-card-foreground**
  "
            >
              <Markdown
                remarkPlugins={[remarkGfm]}
                rehypePlugins={[rehypeHighlight, rehypeRaw]}
              >
                {message.content}
              </Markdown>
            </div>
          )}
          <span className="text-sm text-muted-foreground">
            {moment(message.createdAt).fromNow()}
          </span>
        </div>
      )}
    </div>
  );
};

export default Messages;
