"use client";

import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import { CheckCircle, XCircle } from "lucide-react";

interface FillBlankProps {
  code: string; // ___ 로 빈칸 표시
  answers: string[];
  onComplete?: (correct: boolean) => void;
}

export function FillBlank({ code, answers, onComplete }: FillBlankProps) {
  const parts = code.split("___");
  const blankCount = parts.length - 1;
  const [values, setValues] = useState<string[]>(Array(blankCount).fill(""));
  const [submitted, setSubmitted] = useState(false);
  const [results, setResults] = useState<boolean[]>([]);

  const handleChange = useCallback((index: number, value: string) => {
    setValues((prev) => {
      const next = [...prev];
      next[index] = value;
      return next;
    });
  }, []);

  const handleSubmit = () => {
    const checkResults = values.map(
      (v, i) => v.trim().toLowerCase() === answers[i]?.trim().toLowerCase(),
    );
    setResults(checkResults);
    setSubmitted(true);
    onComplete?.(checkResults.every(Boolean));
  };

  const handleReset = () => {
    setValues(Array(blankCount).fill(""));
    setSubmitted(false);
    setResults([]);
  };

  const allCorrect = submitted && results.every(Boolean);

  return (
    <div className="rounded-lg border border-white/10 bg-[#0a0a1a] p-4">
      <h3 className="mb-3 text-sm font-medium text-white/60">
        빈칸을 채우세요
      </h3>

      <pre className="overflow-x-auto text-sm leading-8">
        <code>
          {parts.map((part, i) => (
            <span key={i}>
              <span className="text-white/80">{part}</span>
              {i < blankCount && (
                <span className="relative inline-block">
                  <input
                    type="text"
                    value={values[i]}
                    onChange={(e) => handleChange(i, e.target.value)}
                    disabled={submitted}
                    className={`mx-1 inline-block w-28 rounded border bg-transparent px-2 py-0.5 font-mono text-sm outline-none transition-colors ${
                      submitted
                        ? results[i]
                          ? "border-green-500 text-green-400"
                          : "border-red-500 text-red-400"
                        : "border-[#7C3AED]/50 text-[#06B6D4] focus:border-[#7C3AED]"
                    }`}
                    placeholder="___"
                  />
                  {submitted && (
                    <span className="absolute -right-5 top-1/2 -translate-y-1/2">
                      {results[i] ? (
                        <CheckCircle className="size-3.5 text-green-400" />
                      ) : (
                        <XCircle className="size-3.5 text-red-400" />
                      )}
                    </span>
                  )}
                </span>
              )}
            </span>
          ))}
        </code>
      </pre>

      <div className="mt-4 flex items-center gap-3">
        {!submitted ? (
          <button
            onClick={handleSubmit}
            disabled={values.some((v) => !v.trim())}
            className="rounded-lg bg-[#7C3AED] px-4 py-1.5 text-sm font-medium transition-colors hover:bg-[#7C3AED]/80 disabled:opacity-50"
          >
            제출
          </button>
        ) : (
          <>
            {allCorrect ? (
              <motion.p
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-sm font-medium text-green-400"
              >
                정답입니다!
              </motion.p>
            ) : (
              <>
                <p className="text-sm text-red-400">다시 시도해보세요</p>
                <button
                  onClick={handleReset}
                  className="rounded-lg bg-white/10 px-3 py-1.5 text-sm transition-colors hover:bg-white/20"
                >
                  다시
                </button>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}
