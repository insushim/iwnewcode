"use client";

import { motion } from "framer-motion";
import { CheckCircle, XCircle } from "lucide-react";

interface TestResult {
  name: string;
  passed: boolean;
  message: string | null;
  input?: string;
  expected?: string;
  actual?: string;
}

interface TestRunnerProps {
  results: TestResult[];
}

export function TestRunner({ results }: TestRunnerProps) {
  if (results.length === 0) {
    return (
      <div className="flex h-full items-center justify-center bg-[#0a0a1a] p-4">
        <p className="text-sm text-white/30">테스트 결과가 여기에 표시됩니다</p>
      </div>
    );
  }

  const passCount = results.filter((r) => r.passed).length;

  return (
    <div className="h-full overflow-y-auto bg-[#0a0a1a] p-4">
      <div className="mb-3 flex items-center gap-2 text-sm">
        <span className="text-white/60">결과:</span>
        <span className="text-green-400">{passCount} 통과</span>
        <span className="text-white/30">/</span>
        <span
          className={
            results.length === passCount ? "text-green-400" : "text-red-400"
          }
        >
          {results.length} 전체
        </span>
      </div>

      <div className="space-y-2">
        {results.map((result, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className={`rounded-lg border p-3 ${
              result.passed
                ? "border-green-500/20 bg-green-500/5"
                : "border-red-500/20 bg-red-500/5"
            }`}
          >
            <div className="flex items-center gap-2">
              {result.passed ? (
                <CheckCircle className="size-4 text-green-400" />
              ) : (
                <XCircle className="size-4 text-red-400" />
              )}
              <span className="text-sm font-medium text-white/80">
                {result.name}
              </span>
            </div>

            {result.message && (
              <p className="mt-1 pl-6 text-xs text-white/50">
                {result.message}
              </p>
            )}

            {!result.passed && result.expected && (
              <div className="mt-2 space-y-1 pl-6 text-xs font-mono">
                {result.input && (
                  <p className="text-white/40">
                    입력: <span className="text-[#06B6D4]">{result.input}</span>
                  </p>
                )}
                <p className="text-white/40">
                  기대값:{" "}
                  <span className="text-green-400">{result.expected}</span>
                </p>
                <p className="text-white/40">
                  실제값: <span className="text-red-400">{result.actual}</span>
                </p>
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
