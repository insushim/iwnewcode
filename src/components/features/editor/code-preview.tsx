"use client";

import { TerminalOutput } from "./terminal-output";
import { TestRunner } from "./test-runner";

interface ExecutionResult {
  output: string;
  error: string | null;
  executionTime: number;
}

interface TestResult {
  name: string;
  passed: boolean;
  message: string | null;
}

interface CodePreviewProps {
  result: ExecutionResult | null;
  testResults: TestResult[];
  activeTab: "output" | "tests";
}

export function CodePreview({
  result,
  testResults,
  activeTab,
}: CodePreviewProps) {
  if (activeTab === "tests") {
    return <TestRunner results={testResults} />;
  }

  if (!result) {
    return (
      <div className="flex h-full items-center justify-center bg-[#0a0a1a] p-4">
        <p className="text-sm text-white/30">
          코드를 실행하면 결과가 여기에 표시됩니다
        </p>
      </div>
    );
  }

  return (
    <TerminalOutput
      output={result.output}
      error={result.error}
      executionTime={result.executionTime}
    />
  );
}
