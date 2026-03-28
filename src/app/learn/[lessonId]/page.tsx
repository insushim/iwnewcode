"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowLeft, Clock, Play, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { LessonContent } from "@/components/features/lesson/lesson-content";
import { LessonNav } from "@/components/features/lesson/lesson-nav";
import { HintSystem } from "@/components/features/lesson/hint-system";
import { CodePreview } from "@/components/features/editor/code-preview";
import { ChatPanel } from "@/components/features/ai-tutor/chat-panel";
import { XpToast } from "@/components/features/gamification/xp-toast";
import type { LessonContent as LessonContentType } from "@/types";

const CodeEditor = dynamic(
  () => import("@/components/features/editor/code-editor-lazy"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full items-center justify-center bg-[#0F0F23]">
        <div className="w-full space-y-3 p-4">
          <div className="h-4 w-3/4 animate-pulse rounded bg-white/5" />
          <div className="h-4 w-1/2 animate-pulse rounded bg-white/5" />
          <div className="h-4 w-2/3 animate-pulse rounded bg-white/5" />
          <div className="h-4 w-1/3 animate-pulse rounded bg-white/5" />
          <div className="h-4 w-3/5 animate-pulse rounded bg-white/5" />
        </div>
      </div>
    ),
  },
);

// ── 하드코딩된 레슨 데이터 (Python 변수와 자료형) ──────────

const SAMPLE_LESSON_CONTENT: LessonContentType[] = [
  {
    type: "text",
    id: "intro",
    title: "변수란 무엇인가?",
    content: `프로그래밍에서 **변수(variable)**는 데이터를 저장하는 이름이 붙은 공간입니다.

마치 상자에 이름표를 붙이고, 그 안에 물건을 넣는 것과 같습니다.

Python에서는 \`=\` 기호를 사용하여 변수에 값을 **할당(assign)**합니다.

\`\`\`python
name = "코드버스"
age = 25
is_student = True
\`\`\`

위 코드에서:
- \`name\`은 **문자열(string)** "코드버스"를 저장합니다
- \`age\`는 **정수(integer)** 25를 저장합니다
- \`is_student\`는 **불리언(boolean)** True를 저장합니다`,
  },
  {
    type: "code_example",
    id: "example1",
    title: "변수 선언과 출력",
    code: `# 변수에 값 할당하기
name = "코드버스"
level = 1
xp = 150.5

# 변수 값 출력하기
print(name)
print(f"레벨: {level}")
print(f"경험치: {xp}")`,
    language: "python",
    explanation:
      "f-string을 사용하면 문자열 안에 변수 값을 쉽게 삽입할 수 있습니다. 중괄호 {} 안에 변수 이름을 넣으면 됩니다.",
    runnable: true,
    expectedOutput: "코드버스\n레벨: 1\n경험치: 150.5",
  },
  {
    type: "text",
    id: "types",
    title: "Python의 기본 자료형",
    content: `Python에는 여러 가지 **자료형(data type)**이 있습니다:

| 자료형 | 설명 | 예시 |
|--------|------|------|
| \`str\` | 문자열 | \`"안녕하세요"\` |
| \`int\` | 정수 | \`42\` |
| \`float\` | 실수 | \`3.14\` |
| \`bool\` | 참/거짓 | \`True\`, \`False\` |
| \`list\` | 리스트 | \`[1, 2, 3]\` |
| \`dict\` | 딕셔너리 | \`{"key": "value"}\` |

\`type()\` 함수를 사용하면 변수의 자료형을 확인할 수 있습니다.`,
  },
  {
    type: "quiz",
    id: "quiz1",
    question: "다음 중 Python에서 변수 이름으로 사용할 수 없는 것은?",
    options: ["my_name", "_count", "2nd_place", "userName"],
    correctIndex: 2,
    explanation:
      "Python에서 변수 이름은 숫자로 시작할 수 없습니다. '2nd_place'는 숫자 2로 시작하므로 유효하지 않은 변수 이름입니다. 변수 이름은 문자 또는 밑줄(_)로 시작해야 합니다.",
    xpReward: 5,
  },
  {
    type: "interactive",
    id: "interactive1",
    title: "직접 해보기: 변수 만들기",
    instruction:
      "오른쪽 에디터에서 자신의 이름을 저장하는 변수를 만들고 출력해보세요. print() 함수를 사용하여 결과를 확인하세요.",
    initialCode: 'name = "코드버스"\nprint(name)',
    language: "python",
    validationFn: "output.length > 0",
    successMessage: "훌륭합니다! 첫 번째 변수를 성공적으로 만들었습니다!",
    xpReward: 10,
  },
];

const SAMPLE_HINTS = [
  "print() 함수를 사용하여 변수의 값을 출력할 수 있습니다.",
  '변수에 문자열을 저장할 때는 따옴표("")를 사용하세요.',
  'name = "여러분의 이름"\nprint(name)',
];

const STARTER_CODE = `# 변수를 만들고 출력해보세요!
name = "코드버스"
print(name)
`;

interface SampleTestCase {
  input: string[];
  expected: string;
  description: string;
}

const TEST_CASES: SampleTestCase[] = [
  { input: [], expected: "코드버스", description: "name 변수를 출력합니다" },
];

export default function LessonPage() {
  const [userCode, setUserCode] = useState(STARTER_CODE);
  const [activeTab, setActiveTab] = useState<"output" | "tests">("output");
  const [output, setOutput] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [testResults, setTestResults] = useState<
    {
      name: string;
      passed: boolean;
      message: string | null;
      input?: string;
      expected?: string;
      actual?: string;
    }[]
  >([]);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [showXp, setShowXp] = useState(false);
  const [xpAmount, setXpAmount] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    timerRef.current = setInterval(() => setElapsed((p) => p + 1), 1000);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m.toString().padStart(2, "0")}:${sec.toString().padStart(2, "0")}`;
  };

  const currentIndex = 3;
  const totalLessons = 6;

  const handleCodeChange = useCallback((value: string | undefined) => {
    if (value !== undefined) setUserCode(value);
  }, []);

  // Simple mock Python executor
  const executeMockPython = useCallback((code: string) => {
    const lines = code.split("\n");
    const outputs: string[] = [];
    const vars: Record<string, string> = {};

    for (const line of lines) {
      const trimmed = line.trim();
      if (trimmed.startsWith("#") || trimmed === "") continue;

      const assignMatch = trimmed.match(/^(\w+)\s*=\s*(.+)$/);
      if (assignMatch) {
        let val = assignMatch[2].trim();
        if (
          (val.startsWith('"') && val.endsWith('"')) ||
          (val.startsWith("'") && val.endsWith("'"))
        ) {
          val = val.slice(1, -1);
        }
        vars[assignMatch[1]] = val;
      }

      const printMatch = trimmed.match(/^print\((.+)\)$/);
      if (printMatch) {
        let arg = printMatch[1].trim();
        if (vars[arg]) {
          outputs.push(vars[arg]);
        } else if (
          (arg.startsWith('"') && arg.endsWith('"')) ||
          (arg.startsWith("'") && arg.endsWith("'"))
        ) {
          outputs.push(arg.slice(1, -1));
        } else if (arg.startsWith('f"') || arg.startsWith("f'")) {
          let fstr = arg.slice(2, -1);
          fstr = fstr.replace(
            /\{(\w+)\}/g,
            (_, key) => vars[key] ?? `{${key}}`,
          );
          outputs.push(fstr);
        } else {
          outputs.push(arg);
        }
      }
    }
    return outputs;
  }, []);

  const handleRun = useCallback(() => {
    setIsRunning(true);
    setActiveTab("output");
    setError(null);
    setOutput(null);

    setTimeout(() => {
      try {
        const outputs = executeMockPython(userCode);
        setOutput(outputs.length > 0 ? outputs.join("\n") : "출력 없음");
      } catch {
        setError("코드 실행 중 오류가 발생했습니다.");
      }
      setIsRunning(false);
    }, 800);
  }, [userCode, executeMockPython]);

  const handleSubmit = useCallback(() => {
    setIsRunning(true);
    setActiveTab("tests");

    setTimeout(() => {
      const outputs = executeMockPython(userCode);
      const actualOutput = outputs.join("\n");

      const results = TEST_CASES.map((tc) => {
        const passed = actualOutput.includes(tc.expected);
        return {
          name: tc.description,
          passed,
          message: passed ? "통과!" : "기대한 출력과 일치하지 않습니다",
          input: tc.input.length > 0 ? JSON.stringify(tc.input) : "없음",
          expected: tc.expected,
          actual: actualOutput || "(출력 없음)",
        };
      });

      setTestResults(results);
      setIsRunning(false);

      if (results.every((r) => r.passed)) {
        setTimeout(() => {
          setXpAmount(15);
          setShowXp(true);
        }, 500);
      }
    }, 1000);
  }, [userCode, executeMockPython]);

  return (
    <div className="flex h-screen flex-col bg-[#0F0F23] text-white">
      {/* 상단 바 */}
      <header className="flex items-center justify-between border-b border-white/10 bg-[#0F0F23]/95 px-4 py-2.5 backdrop-blur-sm">
        <div className="flex items-center gap-4">
          <Link
            href="/tracks"
            className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm text-white/60 transition-colors hover:bg-white/5 hover:text-white"
          >
            <ArrowLeft className="size-4" />
            <span className="hidden sm:inline">트랙으로 돌아가기</span>
          </Link>

          <div className="flex items-center gap-3">
            <div className="h-2 w-28 overflow-hidden rounded-full bg-white/10 sm:w-40">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-[#7C3AED] to-[#06B6D4]"
                initial={{ width: 0 }}
                animate={{
                  width: `${(currentIndex / totalLessons) * 100}%`,
                }}
                transition={{ duration: 0.6, ease: "easeOut" }}
              />
            </div>
            <span className="text-xs font-medium text-white/50">
              레슨 {currentIndex}/{totalLessons}
            </span>
          </div>
        </div>

        <h1 className="hidden text-sm font-semibold text-white/90 md:block">
          변수와 자료형
        </h1>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 text-xs text-white/40">
            <Clock className="size-3.5" />
            <span className="font-mono">{formatTime(elapsed)}</span>
          </div>
          <LessonNav
            prevLesson={{ id: "variables-intro", title: "변수 소개" }}
            nextLesson={{ id: "operators", title: "연산자" }}
          />
        </div>
      </header>

      {/* 메인 영역: 50/50 split */}
      <div className="flex flex-1 overflow-hidden">
        {/* 왼쪽: 레슨 콘텐츠 */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-full overflow-y-auto border-r border-white/10 md:w-1/2"
        >
          <div className="space-y-6 p-6">
            <LessonContent sections={SAMPLE_LESSON_CONTENT} />

            <HintSystem hints={SAMPLE_HINTS} mpCost={[5, 5, 5]} />

            <div className="border-t border-white/10 pt-6">
              <LessonNav
                prevLesson={{ id: "variables-intro", title: "변수 소개" }}
                nextLesson={{ id: "operators", title: "연산자" }}
              />
            </div>
          </div>
        </motion.div>

        {/* 오른쪽: 코드 에디터 + 출력 */}
        <div className="flex w-full flex-col md:w-1/2">
          <div className="flex items-center justify-between border-b border-white/10 bg-[#0a0a1a] px-4 py-2">
            <div className="flex items-center gap-2">
              <span className="rounded bg-[#7C3AED]/20 px-2 py-0.5 text-xs font-medium text-[#7C3AED]">
                Python
              </span>
              <span className="text-xs text-white/30">main.py</span>
            </div>
            <span className="text-xs text-white/30">
              Python은 Pyodide로 실행됩니다
            </span>
          </div>

          <div className="flex-1 overflow-hidden">
            <CodeEditor
              language="python"
              defaultValue={STARTER_CODE}
              onChange={handleCodeChange}
            />
          </div>

          <div className="flex items-center justify-between border-y border-white/10 bg-[#0a0a1a] px-4 py-2">
            <div className="flex items-center gap-2">
              <button
                onClick={handleRun}
                disabled={isRunning}
                className="flex items-center gap-1.5 rounded-lg bg-[#7C3AED] px-4 py-1.5 text-sm font-medium transition-all hover:bg-[#7C3AED]/80 disabled:opacity-50"
              >
                <Play className="size-3.5" />
                {isRunning ? "실행 중..." : "코드 실행"}
              </button>
              <button
                onClick={handleSubmit}
                disabled={isRunning}
                className="flex items-center gap-1.5 rounded-lg border border-green-500/30 bg-green-500/10 px-4 py-1.5 text-sm font-medium text-green-400 transition-all hover:bg-green-500/20 disabled:opacity-50"
              >
                <CheckCircle2 className="size-3.5" />
                제출하기
              </button>
            </div>

            <div className="flex gap-1">
              <button
                onClick={() => setActiveTab("output")}
                className={`rounded px-3 py-1 text-xs font-medium transition-colors ${
                  activeTab === "output"
                    ? "bg-white/10 text-white"
                    : "text-white/40 hover:text-white/60"
                }`}
              >
                출력
              </button>
              <button
                onClick={() => setActiveTab("tests")}
                className={`rounded px-3 py-1 text-xs font-medium transition-colors ${
                  activeTab === "tests"
                    ? "bg-white/10 text-white"
                    : "text-white/40 hover:text-white/60"
                }`}
              >
                테스트 결과
              </button>
            </div>
          </div>

          <div className="h-48 overflow-y-auto">
            <CodePreview
              result={
                output !== null || error !== null
                  ? {
                      output: output ?? "",
                      error,
                      executionTime: 42,
                    }
                  : null
              }
              testResults={testResults}
              activeTab={activeTab}
            />
          </div>
        </div>
      </div>

      {/* AI 튜터 토글 */}
      <motion.button
        onClick={() => setIsChatOpen(true)}
        className="fixed bottom-6 right-6 z-40 flex size-14 items-center justify-center rounded-full bg-gradient-to-br from-[#7C3AED] to-[#06B6D4] shadow-lg shadow-[#7C3AED]/30 transition-shadow hover:shadow-xl hover:shadow-[#7C3AED]/40"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        <span className="text-lg">🤖</span>
      </motion.button>

      <ChatPanel isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />

      <XpToast
        xp={xpAmount}
        visible={showXp}
        onClose={() => setShowXp(false)}
      />
    </div>
  );
}
