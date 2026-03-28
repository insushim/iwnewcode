import { create } from "zustand";
import { persist } from "zustand/middleware";

interface EditorState {
  fontSize: number;
  theme: string;
  language: string;
  wordWrap: boolean;

  setFontSize: (size: number) => void;
  setTheme: (theme: string) => void;
  setLanguage: (language: string) => void;
  toggleWordWrap: () => void;
}

export const useEditorStore = create<EditorState>()(
  persist(
    (set) => ({
      fontSize: 14,
      theme: "vs-dark",
      language: "python",
      wordWrap: true,

      setFontSize: (fontSize) => set({ fontSize }),
      setTheme: (theme) => set({ theme }),
      setLanguage: (language) => set({ language }),
      toggleWordWrap: () => set((s) => ({ wordWrap: !s.wordWrap })),
    }),
    { name: "codeverse-editor-settings" },
  ),
);
