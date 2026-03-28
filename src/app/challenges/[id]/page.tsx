"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Send,
  CheckCircle,
  XCircle,
  Trophy,
  ArrowLeft,
  Zap,
  Eye,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import dynamic from "next/dynamic";

const MonacoEditor = dynamic(
  () => import("@monaco-editor/react").then((m) => m.default),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-80 items-center justify-center bg-[#0F0F23] text-gray-400">
        에디터 로딩 중...
      </div>
    ),
  },
);

interface TestCase {
  input: string;
  expected: string;
  passed?: boolean;
}

const CHALLENGE = {
  title: "팰린드롬 확인",
  description:
    '주어진 문자열이 앞뒤로 같은지 확인하는 함수를 작성하세요.\n\n팰린드롬이란 앞에서 읽으나 뒤에서 읽으나 같은 문자열을 말합니다.\n\n예시:\n- "racecar" → True (거꾸로 해도 racecar)\n- "hello" → False\n- "" (빈 문자열) → True\n- "a" → True',
  difficulty: "보통" as const,
  xpReward: 50,
  starterCode: "def is_palindrome(s):\n    pass",
  testCases: [
    { input: 'is_palindrome("racecar")', expected: "True" },
    { input: 'is_palindrome("hello")', expected: "False" },
    { input: 'is_palindrome("")', expected: "True" },
    { input: 'is_palindrome("a")', expected: "True" },
  ] as TestCase[],
};

const DIFFICULTY_COLORS = {
  쉬움: "bg-green-500/20 text-green-400",
  보통: "bg-yellow-500/20 text-yellow-400",
  어려움: "bg-red-500/20 text-red-400",
};

export default function ChallengeDetailPage() {
  const params = useParams();
  const [code, setCode] = useState(CHALLENGE.starterCode);
  const [submitted, setSubmitted] = useState(false);
  const [testResults, setTestResults] = useState<TestCase[]>([]);
  const [allPassed, setAllPassed] = useState(false);
  const [showOtherSolutions, setShowOtherSolutions] = useState(false);

  const handleSubmit = () => {
    // Simulate test execution: check if code contains key patterns
    const hasReturn = code.includes("return");
    const hasReverse =
      code.includes("[::-1]") ||
      code.includes("reversed") ||
      code.includes("reverse");
    const isCorrect = hasReturn && hasReverse;

    const results = CHALLENGE.testCases.map((tc) => ({
      ...tc,
      passed: isCorrect,
    }));

    setTestResults(results);
    setSubmitted(true);
    setAllPassed(isCorrect);
  };

  return (
    <div className="min-h-screen bg-[#0F0F23] px-4 py-6 text-white md:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Back Link */}
        <Link
          href="/challenges"
          className="mb-4 inline-flex items-center gap-1 text-sm text-gray-400 hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" /> 챌린지 목록
        </Link>

        {/* Header */}
        <div className="mb-6">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-2xl font-bold">{CHALLENGE.title}</h1>
            <span
              className={`rounded-full px-3 py-0.5 text-xs font-medium ${DIFFICULTY_COLORS[CHALLENGE.difficulty]}`}
            >
              {CHALLENGE.difficulty}
            </span>
            <span className="flex items-center gap-1 text-sm text-cyan-400">
              <Zap className="h-4 w-4" /> +{CHALLENGE.xpReward} XP
            </span>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          {/* Left: Problem + Test Results */}
          <div className="space-y-4">
            {/* Problem Description */}
            <div className="rounded-xl border border-white/10 bg-white/5 p-6">
              <h2 className="mb-3 text-lg font-semibold text-cyan-400">
                문제 설명
              </h2>
              <pre className="whitespace-pre-wrap text-sm leading-relaxed text-gray-300">
                {CHALLENGE.description}
              </pre>
            </div>

            {/* Test Cases Display */}
            <div className="rounded-xl border border-white/10 bg-white/5 p-5">
              <h3 className="mb-3 font-semibold text-gray-300">
                테스트 케이스
              </h3>
              <div className="space-y-2">
                {(submitted ? testResults : CHALLENGE.testCases).map(
                  (tc, i) => (
                    <div
                      key={i}
                      className={`flex items-center gap-3 rounded-lg p-3 text-sm ${
                        submitted
                          ? tc.passed
                            ? "bg-green-500/10 border border-green-500/20"
                            : "bg-red-500/10 border border-red-500/20"
                          : "bg-white/[0.03] border border-white/5"
                      }`}
                    >
                      {submitted ? (
                        tc.passed ? (
                          <CheckCircle className="h-4 w-4 shrink-0 text-green-400" />
                        ) : (
                          <XCircle className="h-4 w-4 shrink-0 text-red-400" />
                        )
                      ) : (
                        <div className="h-4 w-4 shrink-0 rounded-full border border-white/20" />
                      )}
                      <div>
                        <p className="font-mono text-gray-300">{tc.input}</p>
                        <p className="text-gray-500">기대값: {tc.expected}</p>
                      </div>
                    </div>
                  ),
                )}
              </div>
            </div>

            {/* Success Toast */}
            <AnimatePresence>
              {allPassed && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="rounded-xl border border-yellow-500/30 bg-gradient-to-r from-yellow-500/10 to-violet-500/10 p-5"
                >
                  <div className="flex items-center gap-2">
                    <Trophy className="h-6 w-6 text-yellow-400" />
                    <span className="text-lg font-bold text-yellow-400">
                      +{CHALLENGE.xpReward} XP!
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-gray-400">
                    모든 테스트를 통과했습니다!
                  </p>
                  <Button
                    onClick={() => setShowOtherSolutions(true)}
                    variant="outline"
                    className="mt-3 border-white/10 text-gray-300"
                    size="sm"
                  >
                    <Eye className="mr-1 h-4 w-4" /> 다른 풀이 보기
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Other Solutions */}
            <AnimatePresence>
              {showOtherSolutions && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-xl border border-white/10 bg-white/5 p-5"
                >
                  <h3 className="mb-3 font-semibold text-violet-400">
                    다른 풀이
                  </h3>
                  <div className="space-y-3">
                    <div className="rounded-lg bg-[#0a0a1a] p-4">
                      <p className="mb-1 text-xs text-gray-500">
                        풀이 1 - 슬라이싱
                      </p>
                      <pre className="text-sm text-gray-300">
                        {`def is_palindrome(s):
    return s == s[::-1]`}
                      </pre>
                    </div>
                    <div className="rounded-lg bg-[#0a0a1a] p-4">
                      <p className="mb-1 text-xs text-gray-500">
                        풀이 2 - 투 포인터
                      </p>
                      <pre className="text-sm text-gray-300">
                        {`def is_palindrome(s):
    left, right = 0, len(s) - 1
    while left < right:
        if s[left] != s[right]:
            return False
        left += 1
        right -= 1
    return True`}
                      </pre>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right: Editor + Submit */}
          <div className="space-y-4">
            <div className="h-80 overflow-hidden rounded-xl border border-white/10">
              <MonacoEditor
                height="100%"
                language="python"
                theme="vs-dark"
                value={code}
                onChange={(v) => setCode(v || "")}
                options={{
                  minimap: { enabled: false },
                  fontSize: 14,
                  scrollBeyondLastLine: false,
                  padding: { top: 12 },
                  fontFamily: "'JetBrains Mono', monospace",
                }}
              />
            </div>

            <Button
              onClick={handleSubmit}
              className="w-full bg-violet-600 hover:bg-violet-700"
              size="lg"
              disabled={submitted && allPassed}
            >
              <Send className="mr-2 h-4 w-4" />
              {submitted && allPassed ? "제출 완료" : "제출하기"}
            </Button>

            {submitted && !allPassed && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center text-sm text-red-400"
              >
                일부 테스트가 실패했습니다. 코드를 수정하고 다시 제출하세요.
              </motion.p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
