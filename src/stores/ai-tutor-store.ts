import { create } from "zustand";

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

interface AiTutorState {
  messages: ChatMessage[];
  isLoading: boolean;
  isOpen: boolean;
  remainingChats: number;

  addMessage: (role: "user" | "assistant", content: string) => void;
  sendMessage: (content: string, lessonId?: string) => Promise<void>;
  toggleOpen: () => void;
  resetChat: () => void;
  setRemainingChats: (count: number) => void;
}

export const useAiTutorStore = create<AiTutorState>((set, get) => ({
  messages: [],
  isLoading: false,
  isOpen: false,
  remainingChats: 5,

  addMessage: (role, content) => {
    const message: ChatMessage = {
      id: crypto.randomUUID(),
      role,
      content,
      timestamp: new Date().toISOString(),
    };
    set((s) => ({ messages: [...s.messages, message] }));
  },

  sendMessage: async (content, lessonId) => {
    const { remainingChats, addMessage } = get();
    if (remainingChats <= 0) return;

    addMessage("user", content);
    set({ isLoading: true });

    try {
      const res = await fetch("/api/ai-tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: content,
          lessonId,
          history: get().messages.map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });
      const data = await res.json();
      addMessage("assistant", data.reply ?? "Sorry, I could not respond.");
      set((s) => ({ remainingChats: s.remainingChats - 1 }));
    } catch {
      addMessage("assistant", "An error occurred. Please try again.");
    } finally {
      set({ isLoading: false });
    }
  },

  toggleOpen: () => set((s) => ({ isOpen: !s.isOpen })),

  resetChat: () => set({ messages: [], isLoading: false }),

  setRemainingChats: (count) => set({ remainingChats: count }),
}));
