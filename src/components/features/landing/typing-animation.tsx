"use client";

import { useState, useEffect } from "react";

const codeExamples = [
  'print("Hello, World!")',
  'console.log("Hello, World!")',
  'System.out.println("Hello, World!")',
];

export function TypingAnimation() {
  const [exampleIndex, setExampleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = codeExamples[exampleIndex];
    const speed = isDeleting ? 30 : 60;

    if (!isDeleting && charIndex === current.length) {
      const pause = setTimeout(() => setIsDeleting(true), 2000);
      return () => clearTimeout(pause);
    }

    if (isDeleting && charIndex === 0) {
      setIsDeleting(false);
      setExampleIndex((prev) => (prev + 1) % codeExamples.length);
      return;
    }

    const timer = setTimeout(() => {
      setCharIndex((prev) => prev + (isDeleting ? -1 : 1));
    }, speed);

    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, exampleIndex]);

  const displayText = codeExamples[exampleIndex].slice(0, charIndex);

  return (
    <div className="mx-auto mt-8 max-w-xl rounded-xl border border-violet/30 bg-space-light/60 p-4 font-mono backdrop-blur-sm">
      <div className="mb-2 flex items-center gap-1.5">
        <div className="size-3 rounded-full bg-red-500/70" />
        <div className="size-3 rounded-full bg-yellow-500/70" />
        <div className="size-3 rounded-full bg-green-500/70" />
      </div>
      <div className="flex items-center text-sm sm:text-base">
        <span className="mr-2 text-gray-500">&gt;</span>
        <span className="text-emerald">{displayText}</span>
        <span className="ml-0.5 inline-block w-2 animate-pulse bg-violet text-transparent">
          |
        </span>
      </div>
    </div>
  );
}
