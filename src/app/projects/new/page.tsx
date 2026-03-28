"use client";

import { useState } from "react";
import { Save, Plus, X, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import dynamic from "next/dynamic";

const MonacoEditor = dynamic(
  () => import("@monaco-editor/react").then((m) => m.default),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-64 items-center justify-center bg-[#0F0F23] text-gray-400">
        에디터 로딩 중...
      </div>
    ),
  },
);

const TAG_OPTIONS = [
  "React",
  "JavaScript",
  "TypeScript",
  "Python",
  "HTML",
  "CSS",
  "Node.js",
  "API",
];

export default function NewProjectPage() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [files, setFiles] = useState([
    {
      name: "index.js",
      language: "javascript",
      code: "// 여기에 코드를 작성하세요\n",
    },
  ]);
  const [activeFileIndex, setActiveFileIndex] = useState(0);

  const addFile = () => {
    const name = prompt("파일 이름을 입력하세요 (예: style.css)");
    if (name) {
      const ext = name.split(".").pop() || "";
      const langMap: Record<string, string> = {
        js: "javascript",
        ts: "typescript",
        py: "python",
        html: "html",
        css: "css",
        json: "json",
      };
      setFiles([
        ...files,
        { name, language: langMap[ext] || "plaintext", code: "" },
      ]);
      setActiveFileIndex(files.length);
    }
  };

  const removeFile = (i: number) => {
    if (files.length <= 1) return;
    setFiles(files.filter((_, idx) => idx !== i));
    setActiveFileIndex(Math.max(0, activeFileIndex - 1));
  };

  const toggleTag = (tag: string) => {
    setSelectedTags(
      selectedTags.includes(tag)
        ? selectedTags.filter((t) => t !== tag)
        : [...selectedTags, tag],
    );
  };

  return (
    <div className="min-h-screen bg-[#0F0F23] p-4 text-white md:p-8">
      <div className="mx-auto max-w-4xl">
        <Link
          href="/projects"
          className="mb-4 inline-flex items-center gap-1 text-sm text-gray-400 hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" /> 프로젝트 목록
        </Link>

        <h1 className="mb-6 text-2xl font-bold">새 프로젝트</h1>

        <div className="space-y-6">
          <div>
            <label className="mb-1 block text-sm font-medium">제목</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="프로젝트 제목을 입력하세요"
              className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2 outline-none focus:border-violet-500"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">설명</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="프로젝트에 대해 설명해주세요"
              rows={3}
              className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2 outline-none focus:border-violet-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">태그</label>
            <div className="flex flex-wrap gap-2">
              {TAG_OPTIONS.map((tag) => (
                <button
                  key={tag}
                  onClick={() => toggleTag(tag)}
                  className={`rounded-full px-3 py-1 text-xs transition-colors ${selectedTags.includes(tag) ? "bg-violet-600 text-white" : "bg-white/5 text-gray-400 hover:bg-white/10"}`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">코드</label>
            <div className="overflow-hidden rounded-xl border border-white/10">
              <div className="flex items-center gap-1 border-b border-white/10 bg-white/5 px-2 py-1">
                {files.map((file, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveFileIndex(i)}
                    className={`flex items-center gap-1 rounded px-2 py-1 text-xs ${i === activeFileIndex ? "bg-violet-600 text-white" : "text-gray-400 hover:bg-white/10"}`}
                  >
                    {file.name}
                    {files.length > 1 && (
                      <X
                        className="h-3 w-3 opacity-50 hover:opacity-100"
                        onClick={(e) => {
                          e.stopPropagation();
                          removeFile(i);
                        }}
                      />
                    )}
                  </button>
                ))}
                <button
                  onClick={addFile}
                  className="rounded p-1 text-gray-400 hover:bg-white/10"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
              <MonacoEditor
                height="300px"
                language={files[activeFileIndex]?.language}
                theme="vs-dark"
                value={files[activeFileIndex]?.code}
                onChange={(v) => {
                  const u = [...files];
                  u[activeFileIndex] = { ...u[activeFileIndex], code: v || "" };
                  setFiles(u);
                }}
                options={{
                  minimap: { enabled: false },
                  fontSize: 14,
                  scrollBeyondLastLine: false,
                }}
              />
            </div>
          </div>

          <Button
            className="w-full bg-violet-600 hover:bg-violet-700"
            size="lg"
          >
            <Save className="mr-2 h-4 w-4" /> 프로젝트 저장
          </Button>
        </div>
      </div>
    </div>
  );
}
