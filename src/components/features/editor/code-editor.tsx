"use client";

import Editor, { type OnMount } from "@monaco-editor/react";
import { useCallback, useRef } from "react";
import { useEditorStore } from "@/stores/editor-store";

interface CodeEditorProps {
  language?: string;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string | undefined) => void;
  readOnly?: boolean;
}

export function CodeEditor({
  language = "python",
  value,
  defaultValue = "",
  onChange,
  readOnly = false,
}: CodeEditorProps) {
  const { fontSize } = useEditorStore();
  const editorRef = useRef<Parameters<OnMount>[0] | null>(null);

  const handleMount: OnMount = useCallback((editor, monaco) => {
    editorRef.current = editor;

    // 커스텀 테마 정의
    monaco.editor.defineTheme("codeverse-dark", {
      base: "vs-dark",
      inherit: true,
      rules: [
        { token: "comment", foreground: "6272a4", fontStyle: "italic" },
        { token: "keyword", foreground: "7C3AED" },
        { token: "string", foreground: "06B6D4" },
        { token: "number", foreground: "bd93f9" },
        { token: "type", foreground: "8be9fd" },
      ],
      colors: {
        "editor.background": "#0F0F23",
        "editor.foreground": "#f8f8f2",
        "editor.lineHighlightBackground": "#1a1a3e",
        "editor.selectionBackground": "#7C3AED33",
        "editorCursor.foreground": "#06B6D4",
        "editorLineNumber.foreground": "#6272a4",
      },
    });
    monaco.editor.setTheme("codeverse-dark");
  }, []);

  return (
    <div className="h-full w-full">
      <Editor
        height="100%"
        language={language}
        value={value}
        defaultValue={value ? undefined : defaultValue}
        onChange={onChange}
        onMount={handleMount}
        theme="vs-dark"
        loading={
          <div className="flex h-full items-center justify-center bg-[#0F0F23]">
            <div className="h-6 w-6 animate-spin rounded-full border-2 border-[#7C3AED] border-t-transparent" />
          </div>
        }
        options={{
          fontSize,
          fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
          fontLigatures: true,
          readOnly,
          minimap: {
            enabled: typeof window !== "undefined" && window.innerWidth > 768,
          },
          lineNumbers: "on",
          scrollBeyondLastLine: false,
          automaticLayout: true,
          padding: { top: 16 },
          wordWrap: "on",
          tabSize: 2,
          bracketPairColorization: { enabled: true },
          smoothScrolling: true,
          cursorBlinking: "smooth",
          cursorSmoothCaretAnimation: "on",
          renderLineHighlight: "gutter",
        }}
      />
    </div>
  );
}
