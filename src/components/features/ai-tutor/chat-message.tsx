"use client";

import ReactMarkdown from "react-markdown";
import { motion } from "framer-motion";
import type { ChatMessage as ChatMessageType } from "@/stores/ai-tutor-store";

interface ChatMessageProps {
  message: ChatMessageType;
  isTyping?: boolean;
}

export function ChatMessage({ message, isTyping }: ChatMessageProps) {
  const isUser = message.role === "user";

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex ${isUser ? "justify-end" : "justify-start"}`}
    >
      <div
        className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm ${
          isUser
            ? "rounded-br-sm bg-[#7C3AED] text-white"
            : "rounded-bl-sm border border-white/10 bg-white/5 text-white/80"
        }`}
      >
        {isTyping ? (
          <div className="flex items-center gap-1 py-1">
            <span className="size-1.5 animate-bounce rounded-full bg-white/40 [animation-delay:0ms]" />
            <span className="size-1.5 animate-bounce rounded-full bg-white/40 [animation-delay:150ms]" />
            <span className="size-1.5 animate-bounce rounded-full bg-white/40 [animation-delay:300ms]" />
          </div>
        ) : isUser ? (
          <p>{message.content}</p>
        ) : (
          <div className="prose prose-invert prose-sm max-w-none prose-p:my-1 prose-pre:bg-black/30 prose-code:text-[#06B6D4]">
            <ReactMarkdown>{message.content}</ReactMarkdown>
          </div>
        )}
      </div>
    </motion.div>
  );
}
