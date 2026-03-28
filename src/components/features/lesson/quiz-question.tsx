"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle, XCircle } from "lucide-react";

interface QuizQuestionProps {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  onAnswer?: (correct: boolean) => void;
}

export function QuizQuestion({
  question,
  options,
  correctIndex,
  explanation,
  onAnswer,
}: QuizQuestionProps) {
  const [selected, setSelected] = useState<number | null>(null);

  const handleSelect = (index: number) => {
    if (selected !== null) return;
    setSelected(index);
    onAnswer?.(index === correctIndex);
  };

  return (
    <div className="rounded-lg border border-white/10 bg-white/5 p-5">
      <p className="mb-4 text-base font-medium text-white/90">{question}</p>

      <div className="space-y-2">
        {options.map((option, i) => {
          const isSelected = selected === i;
          const isCorrect = i === correctIndex;
          const showResult = selected !== null;

          let borderColor = "border-white/10 hover:border-white/20";
          let bgColor = "bg-transparent hover:bg-white/5";

          if (showResult) {
            if (isCorrect) {
              borderColor = "border-green-500/50";
              bgColor = "bg-green-500/10";
            } else if (isSelected && !isCorrect) {
              borderColor = "border-red-500/50";
              bgColor = "bg-red-500/10";
            } else {
              borderColor = "border-white/5";
              bgColor = "bg-transparent opacity-50";
            }
          }

          return (
            <motion.button
              key={i}
              onClick={() => handleSelect(i)}
              disabled={selected !== null}
              whileHover={selected === null ? { scale: 1.01 } : undefined}
              whileTap={selected === null ? { scale: 0.99 } : undefined}
              className={`flex w-full items-center gap-3 rounded-lg border px-4 py-3 text-left text-sm transition-colors ${borderColor} ${bgColor}`}
            >
              <span className="flex size-6 shrink-0 items-center justify-center rounded-full border border-white/20 text-xs text-white/50">
                {String.fromCharCode(65 + i)}
              </span>
              <span className="flex-1 text-white/80">{option}</span>
              {showResult && isCorrect && (
                <CheckCircle className="size-4 text-green-400" />
              )}
              {showResult && isSelected && !isCorrect && (
                <XCircle className="size-4 text-red-400" />
              )}
            </motion.button>
          );
        })}
      </div>

      {selected !== null && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className={`mt-4 rounded-lg p-3 ${
            selected === correctIndex ? "bg-green-500/10" : "bg-red-500/10"
          }`}
        >
          <p className="text-sm text-white/70">{explanation}</p>
        </motion.div>
      )}
    </div>
  );
}
