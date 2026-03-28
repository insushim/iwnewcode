import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { z } from "zod/v4";

const TestCaseSchema = z.object({
  input: z.string(),
  expectedOutput: z.string(),
  description: z.string().optional(),
});

const ExecuteCodeSchema = z.object({
  code: z.string().min(1).max(50000),
  language: z.enum(["javascript", "python", "typescript"]),
  testCases: z.array(TestCaseSchema).optional(),
});

// Dangerous patterns to block in JS execution
const DANGEROUS_PATTERNS = [
  /process\./,
  /require\s*\(/,
  /import\s+/,
  /eval\s*\(/,
  /Function\s*\(/,
  /child_process/,
  /fs\./,
  /globalThis/,
  /__dirname/,
  /__filename/,
  /fetch\s*\(/,
  /XMLHttpRequest/,
];

function validateJavaScriptSafety(code: string): string | null {
  for (const pattern of DANGEROUS_PATTERNS) {
    if (pattern.test(code)) {
      return `보안상 허용되지 않는 코드 패턴이 감지되었습니다: ${pattern.source}`;
    }
  }
  return null;
}

function executeJavaScript(
  code: string,
  input: string,
): { output: string; error: string | null } {
  try {
    const logs: string[] = [];
    const mockConsole = {
      log: (...args: unknown[]) => logs.push(args.map(String).join(" ")),
      error: (...args: unknown[]) => logs.push(args.map(String).join(" ")),
      warn: (...args: unknown[]) => logs.push(args.map(String).join(" ")),
    };

    // Build a sandboxed function
    const wrappedCode = `
      "use strict";
      const console = __console__;
      const __input__ = __inputValue__;
      ${code}
    `;

    const fn = new Function("__console__", "__inputValue__", wrappedCode);
    const result = fn(mockConsole, input);

    const output =
      logs.length > 0
        ? logs.join("\n")
        : result !== undefined
          ? String(result)
          : "";
    return { output: output.trim(), error: null };
  } catch (err) {
    return {
      output: "",
      error: err instanceof Error ? err.message : String(err),
    };
  }
}

export async function POST(request: Request) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const parsed = ExecuteCodeSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid input", details: parsed.error.issues },
        { status: 400 },
      );
    }

    const { code, language, testCases } = parsed.data;

    // Python: instruct client to use Pyodide
    if (language === "python") {
      return NextResponse.json({
        executeOn: "client",
        engine: "pyodide",
        message:
          "Python 코드는 브라우저에서 Pyodide를 사용하여 실행됩니다. 클라이언트에서 실행해주세요.",
        code,
        testCases: testCases || [],
      });
    }

    // JavaScript / TypeScript: server-side safe execution
    const safetyError = validateJavaScriptSafety(code);
    if (safetyError) {
      return NextResponse.json({ error: safetyError }, { status: 400 });
    }

    if (!testCases || testCases.length === 0) {
      const { output, error } = executeJavaScript(code, "");
      return NextResponse.json({
        output,
        error,
        passed: error === null,
        results: [],
      });
    }

    // Run against test cases
    const results = testCases.map((tc) => {
      const { output, error } = executeJavaScript(code, tc.input);
      const expected = tc.expectedOutput.trim();
      const passed = !error && output === expected;

      return {
        input: tc.input,
        expectedOutput: expected,
        actualOutput: output,
        passed,
        error,
        description: tc.description || "",
      };
    });

    const allPassed = results.every((r) => r.passed);

    return NextResponse.json({
      output: results.map((r) => r.actualOutput).join("\n"),
      passed: allPassed,
      results,
    });
  } catch (error) {
    console.error("Execute code error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
