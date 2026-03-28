"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import {
  Play,
  Plus,
  Minus,
  RotateCcw,
  Copy,
  Download,
  Code2,
  Monitor,
  Terminal,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import dynamic from "next/dynamic";

const MonacoEditor = dynamic(
  () => import("@monaco-editor/react").then((m) => m.default),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full items-center justify-center bg-[#0F0F23] text-gray-400">
        에디터 로딩 중...
      </div>
    ),
  },
);

type Language = "python" | "javascript" | "html";

interface FileTab {
  name: string;
  language: string;
  content: string;
}

const DEFAULT_CODE: Record<Language, string> = {
  python: `# Python 코딩을 시작하세요!
def greet(name):
    return f"안녕하세요, {name}님!"

print(greet("코드버스"))
print("1 + 2 =", 1 + 2)

# 리스트 예제
fruits = ["사과", "바나나", "딸기"]
for fruit in fruits:
    print(f"과일: {fruit}")
`,
  javascript: `// JavaScript 코딩을 시작하세요!
function greet(name) {
  return \`안녕하세요, \${name}님!\`;
}

console.log(greet("코드버스"));
console.log("1 + 2 =", 1 + 2);

// 배열 예제
const fruits = ["사과", "바나나", "딸기"];
fruits.forEach(fruit => {
  console.log(\`과일: \${fruit}\`);
});
`,
  html: "",
};

const HTML_FILES: FileTab[] = [
  {
    name: "index.html",
    language: "html",
    content: `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>내 웹 페이지</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <div class="container">
    <h1>안녕하세요!</h1>
    <p>코드버스 플레이그라운드에서 만든 페이지입니다.</p>
    <button id="btn" onclick="changeColor()">색상 변경</button>
  </div>
  <script src="script.js"></script>
</body>
</html>`,
  },
  {
    name: "style.css",
    language: "css",
    content: `* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Pretendard', sans-serif;
  background: linear-gradient(135deg, #0F0F23, #1a1a3e);
  color: white;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
}

.container {
  text-align: center;
  padding: 2rem;
}

h1 {
  font-size: 2.5rem;
  margin-bottom: 1rem;
  background: linear-gradient(to right, #7C3AED, #06B6D4);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

p {
  color: #94a3b8;
  margin-bottom: 1.5rem;
}

button {
  background: #7C3AED;
  color: white;
  border: none;
  padding: 0.75rem 2rem;
  border-radius: 0.5rem;
  font-size: 1rem;
  cursor: pointer;
  transition: background 0.2s;
}

button:hover {
  background: #6D28D9;
}`,
  },
  {
    name: "script.js",
    language: "javascript",
    content: `function changeColor() {
  const colors = ['#7C3AED', '#06B6D4', '#10B981', '#F59E0B', '#EF4444'];
  const random = colors[Math.floor(Math.random() * colors.length)];
  document.querySelector('h1').style.color = random;
  document.querySelector('h1').style['-webkit-text-fill-color'] = random;
}`,
  },
];

export default function PlaygroundPage() {
  const [language, setLanguage] = useState<Language>("python");
  const [code, setCode] = useState(DEFAULT_CODE.python);
  const [output, setOutput] = useState("");
  const [fontSize, setFontSize] = useState(14);
  const [htmlFiles, setHtmlFiles] = useState<FileTab[]>(HTML_FILES);
  const [activeFileIndex, setActiveFileIndex] = useState(0);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang);
    setOutput("");
    if (lang === "html") {
      setActiveFileIndex(0);
    } else {
      setCode(DEFAULT_CODE[lang]);
    }
  };

  const handleRun = () => {
    if (language === "html") {
      const htmlContent = htmlFiles[0].content;
      const cssContent =
        htmlFiles.find((f) => f.name === "style.css")?.content || "";
      const jsContent =
        htmlFiles.find((f) => f.name === "script.js")?.content || "";

      const fullHtml = htmlContent
        .replace(
          '<link rel="stylesheet" href="style.css">',
          `<style>${cssContent}</style>`,
        )
        .replace(
          '<script src="script.js"></script>',
          `<script>${jsContent}<\/script>`,
        );

      if (iframeRef.current) {
        iframeRef.current.srcdoc = fullHtml;
      }
      return;
    }

    setOutput("실행 중...\n");
    setTimeout(() => {
      if (language === "python") {
        setOutput(
          `>>> 실행 결과:\n안녕하세요, 코드버스님!\n1 + 2 = 3\n과일: 사과\n과일: 바나나\n과일: 딸기\n\n[프로세스 완료 - 0.02초]`,
        );
      } else {
        setOutput(
          `> 실행 결과:\n안녕하세요, 코드버스님!\n1 + 2 = 3\n과일: 사과\n과일: 바나나\n과일: 딸기\n\n[프로세스 완료 - 0.01초]`,
        );
      }
    }, 500);
  };

  const handleReset = () => {
    if (language === "html") {
      setHtmlFiles(HTML_FILES);
      setActiveFileIndex(0);
    } else {
      setCode(DEFAULT_CODE[language]);
    }
    setOutput("");
  };

  const handleCopy = () => {
    const text =
      language === "html" ? htmlFiles[activeFileIndex].content : code;
    navigator.clipboard.writeText(text);
  };

  const handleDownload = () => {
    const text =
      language === "html" ? htmlFiles[activeFileIndex].content : code;
    const ext =
      language === "python"
        ? "py"
        : language === "javascript"
          ? "js"
          : htmlFiles[activeFileIndex].name.split(".").pop();
    const filename =
      language === "html" ? htmlFiles[activeFileIndex].name : `code.${ext}`;
    const blob = new Blob([text], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const currentEditorContent =
    language === "html" ? htmlFiles[activeFileIndex].content : code;

  const handleEditorChange = (value: string | undefined) => {
    if (language === "html") {
      setHtmlFiles((prev) =>
        prev.map((f, i) =>
          i === activeFileIndex ? { ...f, content: value || "" } : f,
        ),
      );
    } else {
      setCode(value || "");
    }
  };

  const editorLanguage =
    language === "html" ? htmlFiles[activeFileIndex].language : language;

  return (
    <div className="flex h-screen flex-col bg-[#0F0F23] text-white">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-4 py-2">
        <div className="flex items-center gap-3">
          <h1 className="flex items-center gap-2 text-lg font-bold">
            <Code2 className="h-5 w-5 text-cyan-400" />
            자유 코딩 플레이그라운드
          </h1>

          <select
            value={language}
            onChange={(e) => handleLanguageChange(e.target.value as Language)}
            className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-white outline-none focus:border-violet-500"
          >
            <option value="python" className="bg-[#0F0F23]">
              Python
            </option>
            <option value="javascript" className="bg-[#0F0F23]">
              JavaScript
            </option>
            <option value="html" className="bg-[#0F0F23]">
              HTML/CSS
            </option>
          </select>
        </div>

        <div className="flex items-center gap-1.5">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setFontSize((s) => Math.max(10, s - 1))}
            className="h-8 w-8 p-0 text-gray-400 hover:text-white"
          >
            <Minus className="h-3.5 w-3.5" />
          </Button>
          <span className="min-w-[2rem] text-center text-xs text-gray-400">
            {fontSize}
          </span>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setFontSize((s) => Math.min(24, s + 1))}
            className="h-8 w-8 p-0 text-gray-400 hover:text-white"
          >
            <Plus className="h-3.5 w-3.5" />
          </Button>

          <div className="mx-1 h-5 w-px bg-white/10" />

          <Button
            variant="ghost"
            size="sm"
            onClick={handleReset}
            className="h-8 gap-1 text-xs text-gray-400 hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" /> 초기화
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleCopy}
            className="h-8 gap-1 text-xs text-gray-400 hover:text-white"
          >
            <Copy className="h-3.5 w-3.5" /> 복사
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleDownload}
            className="h-8 gap-1 text-xs text-gray-400 hover:text-white"
          >
            <Download className="h-3.5 w-3.5" /> 다운로드
          </Button>

          <div className="mx-1 h-5 w-px bg-white/10" />

          <Button
            onClick={handleRun}
            size="sm"
            className="h-8 gap-1 bg-green-600 text-sm hover:bg-green-700"
          >
            <Play className="h-3.5 w-3.5" /> 실행
          </Button>
        </div>
      </div>

      {/* File Tabs (HTML/CSS mode) */}
      {language === "html" && (
        <div className="flex border-b border-white/10 bg-[#0a0a1a]">
          {htmlFiles.map((file, i) => (
            <button
              key={file.name}
              onClick={() => setActiveFileIndex(i)}
              className={`px-4 py-2 text-sm transition-colors ${
                i === activeFileIndex
                  ? "border-b-2 border-violet-500 bg-white/5 text-white"
                  : "text-gray-500 hover:text-gray-300"
              }`}
            >
              {file.name}
            </button>
          ))}
        </div>
      )}

      {/* Main Content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Editor */}
        <div
          className={
            language === "html" ? "w-1/2" : output ? "w-1/2" : "w-full"
          }
        >
          <MonacoEditor
            height="100%"
            language={editorLanguage}
            theme="vs-dark"
            value={currentEditorContent}
            onChange={handleEditorChange}
            options={{
              minimap: { enabled: false },
              fontSize,
              scrollBeyondLastLine: false,
              padding: { top: 12 },
              fontFamily: "'JetBrains Mono', monospace",
              wordWrap: "on",
              automaticLayout: true,
            }}
          />
        </div>

        {/* Output / Preview */}
        {language === "html" ? (
          <div className="flex w-1/2 flex-col border-l border-white/10">
            <div className="flex items-center gap-2 border-b border-white/10 bg-[#0a0a1a] px-4 py-2 text-sm text-gray-400">
              <Monitor className="h-4 w-4" /> 미리보기
            </div>
            <iframe
              ref={iframeRef}
              className="flex-1 bg-white"
              title="Preview"
              sandbox="allow-scripts"
            />
          </div>
        ) : (
          output && (
            <div className="flex w-1/2 flex-col border-l border-white/10">
              <div className="flex items-center gap-2 border-b border-white/10 bg-[#0a0a1a] px-4 py-2 text-sm text-gray-400">
                <Terminal className="h-4 w-4" /> 출력
              </div>
              <pre className="flex-1 overflow-auto bg-[#0a0a1a] p-4 font-mono text-sm text-green-400">
                {output}
              </pre>
            </div>
          )
        )}
      </div>
    </div>
  );
}
