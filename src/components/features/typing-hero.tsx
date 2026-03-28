"use client";

import { useState, useEffect } from "react";

const phrases = [
  "코드의 세계를 여행하다",
  "AI와 함께 성장하다",
  "게임처럼 배우다",
];

export function TypingHero() {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = phrases[phraseIndex];
    const timeout = isDeleting ? 40 : 80;

    if (!isDeleting && charIndex === current.length) {
      const pause = setTimeout(() => setIsDeleting(true), 2000);
      return () => clearTimeout(pause);
    }

    if (isDeleting && charIndex === 0) {
      setIsDeleting(false);
      setPhraseIndex((prev) => (prev + 1) % phrases.length);
      return;
    }

    const timer = setTimeout(() => {
      setCharIndex((prev) => prev + (isDeleting ? -1 : 1));
    }, timeout);

    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, phraseIndex]);

  const displayText = phrases[phraseIndex].slice(0, charIndex);

  return (
    <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">
      {displayText}
      <span className="animate-pulse text-violet">|</span>
    </h1>
  );
}
