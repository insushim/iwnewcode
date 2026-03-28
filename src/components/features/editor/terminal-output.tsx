"use client";

interface TerminalOutputProps {
  output: string;
  error: string | null;
  executionTime?: number;
}

export function TerminalOutput({
  output,
  error,
  executionTime,
}: TerminalOutputProps) {
  return (
    <div className="h-full overflow-y-auto bg-[#0a0a1a] p-4 font-mono text-sm">
      {executionTime !== undefined && (
        <div className="mb-2 text-xs text-white/30">
          실행 시간: {executionTime}ms
        </div>
      )}

      {output && (
        <pre className="whitespace-pre-wrap text-green-300">{output}</pre>
      )}

      {error && (
        <pre className="mt-2 whitespace-pre-wrap text-red-400">{error}</pre>
      )}

      {!output && !error && <p className="text-white/30">출력 없음</p>}
    </div>
  );
}
