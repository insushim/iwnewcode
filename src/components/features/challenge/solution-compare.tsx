"use client";

import dynamic from "next/dynamic";

const MonacoEditor = dynamic(
  () => import("@monaco-editor/react").then((m) => m.default),
  { ssr: false },
);

interface SolutionCompareProps {
  userSolution: string;
  optimalSolution: string;
}

export function SolutionCompare({
  userSolution,
  optimalSolution,
}: SolutionCompareProps) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/5 p-4">
      <h3 className="mb-4 text-lg font-semibold">솔루션 비교</h3>
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <p className="mb-2 text-sm font-medium text-cyan-400">내 솔루션</p>
          <div className="h-48 overflow-hidden rounded-lg border border-white/10">
            <MonacoEditor
              height="100%"
              language="javascript"
              theme="vs-dark"
              value={userSolution}
              options={{
                readOnly: true,
                minimap: { enabled: false },
                fontSize: 13,
                scrollBeyondLastLine: false,
                lineNumbers: "on",
              }}
            />
          </div>
        </div>
        <div>
          <p className="mb-2 text-sm font-medium text-green-400">최적 솔루션</p>
          <div className="h-48 overflow-hidden rounded-lg border border-green-500/20">
            <MonacoEditor
              height="100%"
              language="javascript"
              theme="vs-dark"
              value={optimalSolution}
              options={{
                readOnly: true,
                minimap: { enabled: false },
                fontSize: 13,
                scrollBeyondLastLine: false,
                lineNumbers: "on",
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
