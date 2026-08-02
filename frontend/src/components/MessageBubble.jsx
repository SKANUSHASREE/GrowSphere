import { Bot, User } from "lucide-react";

export default function MessageBubble({ role, content }) {
  const isUser = role === "user";

  return (
    <div
      className={`flex mb-5 ${
        isUser ? "justify-end" : "justify-start"
      }`}
    >
      <div
        className={`flex gap-3 max-w-[75%] ${
          isUser ? "flex-row-reverse" : ""
        }`}
      >
        {/* Avatar */}
        <div
          className={`w-10 h-10 rounded-full flex items-center justify-center ${
            isUser
              ? "bg-cyan-500"
              : "bg-violet-600"
          }`}
        >
          {isUser ? (
            <User size={20} />
          ) : (
            <Bot size={20} />
          )}
        </div>

        {/* Bubble */}
        <div
          className={`rounded-2xl px-5 py-4 shadow-lg ${
            isUser
              ? "bg-cyan-500 text-white"
              : "bg-zinc-800 text-zinc-100"
          }`}
        >
          <p className="leading-7 whitespace-pre-wrap">
            {content}
          </p>
        </div>
      </div>
    </div>
  );
}