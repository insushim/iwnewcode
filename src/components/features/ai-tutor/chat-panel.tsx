"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, MessageCircle } from "lucide-react";
import { useAiTutorStore } from "@/stores/ai-tutor-store";
import { ChatMessage } from "./chat-message";

const QUICK_ACTIONS = ["이 코드 설명해줘", "힌트 줘", "에러 해결해줘"];

const MOCK_RESPONSES: Record<string, string> = {
  "이 코드 설명해줘":
    '이 코드는 Python에서 **변수를 선언하고 출력**하는 기본 예제입니다.\n\n`name = "코드버스"` 이 줄은 `name`이라는 변수에 문자열 `"코드버스"`를 할당합니다.\n\n`print(name)`은 변수에 저장된 값을 화면에 출력합니다.',
  "힌트 줘":
    '`print()` 함수 안에 변수 이름을 넣으면 해당 변수의 값이 출력됩니다.\n\n예시:\n```python\nmy_var = "Hello"\nprint(my_var)  # Hello 출력\n```',
  "에러 해결해줘":
    "코드에서 흔히 발생하는 에러들을 확인해보세요:\n\n1. **NameError**: 정의되지 않은 변수를 사용할 때\n2. **SyntaxError**: 따옴표를 닫지 않았거나, 괄호가 맞지 않을 때\n3. **IndentationError**: 들여쓰기가 올바르지 않을 때",
};

const DEFAULT_RESPONSE =
  "좋은 질문이네요! 현재 레슨은 Python의 **변수와 자료형**에 대해 다루고 있습니다.\n\n변수는 데이터를 저장하는 이름이 붙은 공간입니다. `=` 기호로 값을 할당할 수 있어요.\n\n더 구체적인 질문이 있다면 편하게 물어보세요!";

interface ChatPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ChatPanel({ isOpen, onClose }: ChatPanelProps) {
  const { messages, isLoading, remainingChats, addMessage } = useAiTutorStore();
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = (text?: string) => {
    const content = (text ?? input).trim();
    if (!content || isLoading) return;

    setInput("");
    addMessage("user", content);

    setTimeout(() => {
      const response = MOCK_RESPONSES[content] ?? DEFAULT_RESPONSE;
      addMessage("assistant", response);
    }, 1200);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm sm:hidden"
          />

          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed bottom-0 right-0 top-0 z-50 flex w-full flex-col border-l border-white/10 bg-[#0F0F23] shadow-2xl sm:w-96"
          >
            {/* 헤더 */}
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
              <div className="flex items-center gap-2">
                <div className="flex size-8 items-center justify-center rounded-full bg-gradient-to-br from-[#7C3AED] to-[#06B6D4]">
                  <MessageCircle className="size-4 text-white" />
                </div>
                <div>
                  <h2 className="text-sm font-semibold text-white">AI 튜터</h2>
                  <p className="text-xs text-white/40">
                    오늘 남은 질문: {remainingChats}/5
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="rounded-lg p-1.5 text-white/40 transition-colors hover:bg-white/10 hover:text-white"
              >
                <X className="size-4" />
              </button>
            </div>

            {/* 메시지 목록 */}
            <div className="flex-1 overflow-y-auto p-4">
              {messages.length === 0 && (
                <div className="flex h-full flex-col items-center justify-center gap-4">
                  <div className="flex size-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#7C3AED]/20 to-[#06B6D4]/20">
                    <MessageCircle className="size-8 text-[#7C3AED]" />
                  </div>
                  <div className="text-center">
                    <p className="text-sm font-medium text-white/60">
                      AI 튜터에게 물어보세요
                    </p>
                    <p className="mt-1 text-xs text-white/30">
                      코드에 대해 궁금한 점을 물어보세요
                    </p>
                  </div>
                </div>
              )}
              <div className="space-y-4">
                {messages.map((msg) => (
                  <ChatMessage key={msg.id} message={msg} />
                ))}
                {isLoading && (
                  <ChatMessage
                    message={{
                      id: "loading",
                      role: "assistant",
                      content: "",
                      timestamp: "",
                    }}
                    isTyping
                  />
                )}
              </div>
              <div ref={messagesEndRef} />
            </div>

            {/* 빠른 액션 */}
            {messages.length === 0 && (
              <div className="border-t border-white/5 px-4 py-3">
                <p className="mb-2 text-xs text-white/30">빠른 질문</p>
                <div className="flex flex-wrap gap-2">
                  {QUICK_ACTIONS.map((action) => (
                    <button
                      key={action}
                      onClick={() => handleSend(action)}
                      className="rounded-full border border-[#7C3AED]/30 bg-[#7C3AED]/10 px-3 py-1.5 text-xs font-medium text-[#7C3AED] transition-colors hover:bg-[#7C3AED]/20"
                    >
                      {action}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* 입력 */}
            <div className="border-t border-white/10 p-4">
              <div className="flex items-end gap-2 rounded-lg border border-white/10 bg-white/5 p-2">
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="질문을 입력하세요..."
                  rows={1}
                  className="max-h-24 flex-1 resize-none bg-transparent text-sm text-white outline-none placeholder:text-white/30"
                />
                <button
                  onClick={() => handleSend()}
                  disabled={!input.trim() || isLoading}
                  className="rounded-lg bg-[#7C3AED] p-2 transition-colors hover:bg-[#7C3AED]/80 disabled:opacity-50"
                >
                  <Send className="size-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
