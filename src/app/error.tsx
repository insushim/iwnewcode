"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#0F0F23] text-white">
      <div className="text-center">
        <p className="text-6xl">💥</p>
        <h1 className="mt-4 text-2xl font-bold">우주 폭풍 발생!</h1>
        <p className="mt-2 text-gray-400">예상치 못한 오류가 발생했습니다.</p>
        <p className="mt-1 text-sm text-gray-600">{error.message}</p>
        <button
          onClick={reset}
          className="mt-8 rounded-xl bg-violet-600 px-6 py-3 font-medium transition-colors hover:bg-violet-700"
        >
          다시 시도
        </button>
      </div>
    </div>
  );
}
