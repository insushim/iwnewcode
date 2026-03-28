"use client";

import { use, useState } from "react";
import {
  Heart,
  Share2,
  ArrowLeft,
  Eye,
  GitFork,
  MessageSquare,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import dynamic from "next/dynamic";

const MonacoEditor = dynamic(
  () => import("@monaco-editor/react").then((m) => m.default),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-96 items-center justify-center bg-space-dark text-gray-400">
        에디터 로딩 중...
      </div>
    ),
  },
);

const PROJECTS: Record<
  string,
  {
    title: string;
    description: string;
    author: { name: string; username: string; level: number };
    tags: string[];
    likes: number;
    views: number;
    language: string;
    code: string;
    previewHtml: string;
    comments: { author: string; text: string; time: string }[];
  }
> = {
  "1": {
    title: "나만의 포트폴리오",
    description:
      "HTML과 CSS를 활용해 만든 개인 포트폴리오 사이트입니다. 반응형 디자인을 적용했습니다.",
    author: { name: "민지", username: "minji", level: 18 },
    tags: ["HTML", "CSS"],
    likes: 42,
    views: 328,
    language: "html",
    code: `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <title>민지의 포트폴리오</title>
  <style>
    * { margin: 0; box-sizing: border-box; }
    body { font-family: sans-serif; background: #0F0F23; color: white; }
    .hero { padding: 4rem 2rem; text-align: center; }
    .hero h1 { font-size: 2.5rem; color: #7C3AED; }
    .hero p { margin-top: 1rem; color: #9CA3AF; }
    .skills { display: flex; gap: 1rem; justify-content: center; margin-top: 2rem; }
    .skill { background: rgba(124,58,237,0.2); padding: 0.5rem 1rem; border-radius: 9999px; font-size: 0.875rem; }
  </style>
</head>
<body>
  <section class="hero">
    <h1>안녕하세요, 민지입니다 👋</h1>
    <p>프론트엔드 개발자를 꿈꾸는 학생입니다.</p>
    <div class="skills">
      <span class="skill">HTML</span>
      <span class="skill">CSS</span>
      <span class="skill">JavaScript</span>
    </div>
  </section>
</body>
</html>`,
    previewHtml: `<div style="background:#0F0F23;color:white;padding:3rem;font-family:sans-serif;text-align:center"><h1 style="color:#7C3AED;font-size:2rem">안녕하세요, 민지입니다 👋</h1><p style="color:#9CA3AF;margin-top:1rem">프론트엔드 개발자를 꿈꾸는 학생입니다.</p><div style="display:flex;gap:0.75rem;justify-content:center;margin-top:1.5rem"><span style="background:rgba(124,58,237,0.2);padding:0.4rem 0.8rem;border-radius:9999px;font-size:0.8rem">HTML</span><span style="background:rgba(124,58,237,0.2);padding:0.4rem 0.8rem;border-radius:9999px;font-size:0.8rem">CSS</span><span style="background:rgba(124,58,237,0.2);padding:0.4rem 0.8rem;border-radius:9999px;font-size:0.8rem">JavaScript</span></div></div>`,
    comments: [
      {
        author: "재현",
        text: "깔끔한 디자인이네요! 색상 조합이 좋아요 👍",
        time: "2일 전",
      },
      {
        author: "수진",
        text: "반응형 부분 어떻게 구현하셨어요? 저도 배우고 싶어요!",
        time: "3일 전",
      },
      {
        author: "현우",
        text: "포트폴리오 영감 얻어갑니다! 감사합니다 🚀",
        time: "5일 전",
      },
    ],
  },
};

// Fallback for unknown IDs
const DEFAULT_PROJECT = PROJECTS["1"]!;

export default function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const project = PROJECTS[id] || DEFAULT_PROJECT;
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(project.likes);

  return (
    <div className="min-h-screen bg-space-dark p-4 text-white md:p-8">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/projects"
          className="mb-4 inline-flex items-center gap-1 text-sm text-gray-400 hover:text-white"
        >
          <ArrowLeft className="size-4" /> 프로젝트 목록
        </Link>

        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold">{project.title}</h1>
          <p className="mt-1 text-sm text-gray-400">{project.description}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-violet/20 px-3 py-0.5 text-xs text-violet"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Author & Actions */}
        <div className="mb-4 flex flex-wrap items-center gap-3">
          <Link
            href={`/profile/${project.author.username}`}
            className="flex items-center gap-2 hover:text-violet"
          >
            <div className="flex size-8 items-center justify-center rounded-full bg-gradient-to-br from-violet to-cyan text-xs font-bold">
              {project.author.name.slice(0, 1)}
            </div>
            <span className="text-sm">
              {project.author.name} · Lv.{project.author.level}
            </span>
          </Link>
          <span className="flex items-center gap-1 text-xs text-gray-400">
            <Eye className="size-3.5" /> {project.views}
          </span>
          <div className="ml-auto flex gap-2">
            <Button
              onClick={() => {
                setLiked(!liked);
                setLikeCount(liked ? likeCount - 1 : likeCount + 1);
              }}
              variant={liked ? "default" : "outline"}
              size="sm"
              className={liked ? "bg-red-500 hover:bg-red-600" : ""}
            >
              <Heart
                className={`mr-1 size-3.5 ${liked ? "fill-current" : ""}`}
              />{" "}
              {likeCount}
            </Button>
            <Button variant="outline" size="sm">
              <GitFork className="mr-1 size-3.5" /> 포크하기
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() =>
                navigator.clipboard.writeText(window.location.href)
              }
            >
              <Share2 className="mr-1 size-3.5" /> 공유
            </Button>
          </div>
        </div>

        {/* Code & Preview */}
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="overflow-hidden rounded-xl border border-violet/20">
            <div className="border-b border-violet/20 bg-space-light/50 px-4 py-2 text-sm font-medium">
              코드
            </div>
            <MonacoEditor
              height="400px"
              language={project.language}
              theme="vs-dark"
              value={project.code}
              options={{
                readOnly: true,
                minimap: { enabled: false },
                fontSize: 13,
                scrollBeyondLastLine: false,
              }}
            />
          </div>
          <div className="overflow-hidden rounded-xl border border-violet/20">
            <div className="border-b border-violet/20 bg-space-light/50 px-4 py-2 text-sm font-medium">
              미리보기
            </div>
            <iframe
              srcDoc={project.previewHtml}
              className="h-[400px] w-full bg-white"
              sandbox="allow-scripts"
              title="미리보기"
            />
          </div>
        </div>

        {/* Comments */}
        <div className="mt-8 pb-8">
          <h2 className="mb-4 flex items-center gap-2 text-lg font-bold">
            <MessageSquare className="size-5 text-violet" /> 댓글 (
            {project.comments.length})
          </h2>
          <div className="space-y-3">
            {project.comments.map((comment, i) => (
              <div
                key={i}
                className="rounded-xl border border-violet/20 bg-space-light/50 p-4"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="flex size-7 items-center justify-center rounded-full bg-gradient-to-br from-violet/60 to-cyan/60 text-xs font-bold">
                      {comment.author.slice(0, 1)}
                    </div>
                    <span className="text-sm font-medium">
                      {comment.author}
                    </span>
                  </div>
                  <span className="text-xs text-gray-500">{comment.time}</span>
                </div>
                <p className="mt-2 text-sm text-gray-300">{comment.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
