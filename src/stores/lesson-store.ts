import { create } from "zustand";
import type { Lesson } from "@/types";

export interface TestResult {
  description: string;
  passed: boolean;
  input: string;
  expectedOutput: string;
  actualOutput: string;
}

export interface ExecutionResult {
  output: string;
  error: string | null;
  executionTimeMs: number;
}

interface LessonState {
  currentLesson: Lesson | null;
  userCode: string;
  executionResult: ExecutionResult | null;
  testResults: TestResult[];
  isRunning: boolean;
  showHints: number;
  showAiTutor: boolean;

  setCurrentLesson: (lesson: Lesson | null) => void;
  setCode: (code: string) => void;
  runCode: () => Promise<void>;
  submitCode: () => Promise<void>;
  nextHint: () => void;
  toggleAiTutor: () => void;
  reset: () => void;
}

export const useLessonStore = create<LessonState>((set, get) => ({
  currentLesson: null,
  userCode: "",
  executionResult: null,
  testResults: [],
  isRunning: false,
  showHints: 0,
  showAiTutor: false,

  setCurrentLesson: (lesson) =>
    set({
      currentLesson: lesson,
      userCode: "",
      executionResult: null,
      testResults: [],
      showHints: 0,
    }),

  setCode: (code) => set({ userCode: code }),

  runCode: async () => {
    set({ isRunning: true, executionResult: null });
    try {
      const { userCode } = get();
      const res = await fetch("/api/execute", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: userCode, language: "python" }),
      });
      const data = await res.json();
      set({
        executionResult: {
          output: data.output ?? "",
          error: data.error ?? null,
          executionTimeMs: data.executionTimeMs ?? 0,
        },
      });
    } catch {
      set({
        executionResult: {
          output: "",
          error: "Failed to execute code. Please try again.",
          executionTimeMs: 0,
        },
      });
    } finally {
      set({ isRunning: false });
    }
  },

  submitCode: async () => {
    set({ isRunning: true, testResults: [] });
    try {
      const { userCode, currentLesson } = get();
      const res = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          code: userCode,
          lessonId: currentLesson?.id,
          language: "python",
        }),
      });
      const data = await res.json();
      set({ testResults: data.testResults ?? [] });
    } catch {
      set({
        testResults: [
          {
            description: "Submission failed",
            passed: false,
            input: "",
            expectedOutput: "",
            actualOutput: "Network error",
          },
        ],
      });
    } finally {
      set({ isRunning: false });
    }
  },

  nextHint: () => {
    const { showHints } = get();
    if (showHints < 3) set({ showHints: showHints + 1 });
  },

  toggleAiTutor: () => set((s) => ({ showAiTutor: !s.showAiTutor })),

  reset: () =>
    set({
      currentLesson: null,
      userCode: "",
      executionResult: null,
      testResults: [],
      isRunning: false,
      showHints: 0,
      showAiTutor: false,
    }),
}));
