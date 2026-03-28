"use client";

import dynamic from "next/dynamic";

const CodeEditorLazy = dynamic(
  () =>
    import("@/components/features/editor/code-editor").then(
      (m) => m.CodeEditor,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full flex-col gap-2 bg-[#0F0F23] p-4">
        <div className="h-4 w-16 animate-pulse rounded bg-white/5" />
        <div className="h-4 w-48 animate-pulse rounded bg-white/5" />
        <div className="h-4 w-36 animate-pulse rounded bg-white/5" />
        <div className="h-4 w-56 animate-pulse rounded bg-white/5" />
        <div className="h-4 w-24 animate-pulse rounded bg-white/5" />
        <div className="h-4 w-40 animate-pulse rounded bg-white/5" />
        <div className="h-4 w-32 animate-pulse rounded bg-white/5" />
        <div className="mt-auto flex items-center justify-center">
          <div className="h-5 w-5 animate-spin rounded-full border-2 border-[#7C3AED] border-t-transparent" />
          <span className="ml-2 text-xs text-white/30">에디터 로딩 중...</span>
        </div>
      </div>
    ),
  },
);

export default CodeEditorLazy;
