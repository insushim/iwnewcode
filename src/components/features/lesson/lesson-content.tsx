"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import remarkGfm from "remark-gfm";
import { motion } from "framer-motion";
import { Copy, Check, Play } from "lucide-react";
import type { LessonContent as LessonContentType } from "@/types";
import { QuizQuestion } from "./quiz-question";

interface LessonContentProps {
  sections: LessonContentType[];
}

export function LessonContent({ sections }: LessonContentProps) {
  if (sections.length === 0) {
    return (
      <div className="flex h-64 items-center justify-center">
        <p className="text-white/30">레슨 콘텐츠를 불러오는 중...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {sections.map((section, i) => (
        <motion.div
          key={section.id}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
        >
          {section.type === "text" && <TextBlock section={section} />}
          {section.type === "code_example" && (
            <CodeExampleBlock section={section} />
          )}
          {section.type === "interactive" && (
            <InteractiveBlock section={section} />
          )}
          {section.type === "quiz" && (
            <QuizQuestion
              question={section.question}
              options={section.options}
              correctIndex={section.correctIndex}
              explanation={section.explanation}
            />
          )}
          {section.type === "challenge" && <ChallengeBlock section={section} />}
        </motion.div>
      ))}
    </div>
  );
}

function TextBlock({
  section,
}: {
  section: LessonContentType & { type: "text" };
}) {
  return (
    <div className="prose prose-invert max-w-none prose-headings:text-[#06B6D4] prose-a:text-[#7C3AED] prose-code:text-[#06B6D4]">
      {section.title && <h2 className="text-xl font-bold">{section.title}</h2>}
      <ReactMarkdown
        rehypePlugins={[rehypeHighlight]}
        remarkPlugins={[remarkGfm]}
      >
        {section.content}
      </ReactMarkdown>
    </div>
  );
}

function CodeExampleBlock({
  section,
}: {
  section: LessonContentType & { type: "code_example" };
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(section.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="overflow-hidden rounded-lg border border-white/10">
      <div className="flex items-center justify-between bg-white/5 px-4 py-2">
        <span className="text-xs font-medium text-white/50">
          {section.title}
        </span>
        <div className="flex items-center gap-2">
          <span className="rounded bg-[#7C3AED]/20 px-2 py-0.5 text-xs text-[#7C3AED]">
            {section.language}
          </span>
          <button
            onClick={handleCopy}
            className="rounded p-1 text-white/40 transition-colors hover:text-white"
          >
            {copied ? (
              <Check className="size-3.5" />
            ) : (
              <Copy className="size-3.5" />
            )}
          </button>
        </div>
      </div>
      <div className="bg-[#0a0a1a] p-4">
        <pre className="overflow-x-auto text-sm">
          <code className={`language-${section.language}`}>{section.code}</code>
        </pre>
      </div>
      {section.explanation && (
        <div className="border-t border-white/10 bg-white/5 px-4 py-3">
          <p className="text-sm text-white/60">{section.explanation}</p>
        </div>
      )}
    </div>
  );
}

function InteractiveBlock({
  section,
}: {
  section: LessonContentType & { type: "interactive" };
}) {
  return (
    <div className="rounded-lg border border-[#06B6D4]/30 bg-[#06B6D4]/5 p-4">
      <div className="mb-2 flex items-center gap-2">
        <Play className="size-4 text-[#06B6D4]" />
        <h3 className="font-medium text-[#06B6D4]">{section.title}</h3>
      </div>
      <p className="text-sm text-white/60">{section.instruction}</p>
      <div className="mt-3 rounded bg-[#0a0a1a] p-3">
        <p className="text-xs text-white/30">
          인터랙티브 위젯이 여기에 로드됩니다
        </p>
      </div>
    </div>
  );
}

function ChallengeBlock({
  section,
}: {
  section: LessonContentType & { type: "challenge" };
}) {
  return (
    <div className="rounded-lg border border-[#7C3AED]/30 bg-[#7C3AED]/5 p-4">
      <div className="mb-2 flex items-center justify-between">
        <h3 className="font-medium text-[#7C3AED]">{section.title}</h3>
        <span className="rounded bg-[#7C3AED]/20 px-2 py-0.5 text-xs text-[#7C3AED]">
          {section.difficulty} · {section.xpReward} XP
        </span>
      </div>
      <p className="text-sm text-white/60">{section.description}</p>
      <p className="mt-2 text-xs text-white/30">
        오른쪽 에디터에서 코드를 작성하세요
      </p>
    </div>
  );
}
