"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Plus, Heart, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const FILTER_TABS = ["전체", "인기", "최신"] as const;

const PROJECTS = [
  {
    id: "1",
    title: "나만의 포트폴리오",
    author: "minji",
    tags: ["HTML", "CSS"],
    likes: 42,
    views: 328,
    gradient: "from-violet/30 to-pink-500/30",
    emoji: "🎨",
  },
  {
    id: "2",
    title: "할 일 목록 앱",
    author: "jaehyun",
    tags: ["JavaScript", "React"],
    likes: 38,
    views: 256,
    gradient: "from-cyan/30 to-blue-500/30",
    emoji: "✅",
  },
  {
    id: "3",
    title: "계산기",
    author: "sujin",
    tags: ["Python"],
    likes: 25,
    views: 180,
    gradient: "from-emerald/30 to-green-500/30",
    emoji: "🔢",
  },
  {
    id: "4",
    title: "날씨 앱",
    author: "hyunwoo",
    tags: ["React", "API"],
    likes: 31,
    views: 220,
    gradient: "from-amber/30 to-yellow-500/30",
    emoji: "🌤️",
  },
  {
    id: "5",
    title: "미니 블로그",
    author: "youngmi",
    tags: ["Next.js"],
    likes: 19,
    views: 145,
    gradient: "from-violet/30 to-cyan/30",
    emoji: "📝",
  },
  {
    id: "6",
    title: "코딩 퀴즈 게임",
    author: "minjun",
    tags: ["JavaScript"],
    likes: 45,
    views: 390,
    gradient: "from-pink-500/30 to-violet/30",
    emoji: "🎮",
  },
];

export default function ProjectsPage() {
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] =
    useState<(typeof FILTER_TABS)[number]>("전체");

  const filtered = PROJECTS.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase()),
  ).sort((a, b) => {
    if (activeTab === "인기") return b.likes - a.likes;
    if (activeTab === "최신") return Number(b.id) - Number(a.id);
    return 0;
  });

  return (
    <div className="min-h-screen bg-space-dark p-4 text-white md:p-8">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">🎨 프로젝트 갤러리</h1>
            <p className="mt-1 text-gray-400">
              다른 학습자들의 멋진 프로젝트를 구경하세요
            </p>
          </div>
          <Link href="/projects/new">
            <Button className="bg-violet hover:bg-violet/80">
              <Plus className="mr-2 size-4" /> 새 프로젝트
            </Button>
          </Link>
        </div>

        {/* Search & Tabs */}
        <div className="mb-6 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-gray-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="프로젝트 검색..."
              className="w-full rounded-xl border border-violet/20 bg-space-light/50 py-2.5 pl-10 pr-4 text-sm placeholder:text-gray-500 focus:border-violet focus:outline-none"
            />
          </div>
          <div className="flex gap-2">
            {FILTER_TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`rounded-full px-4 py-1.5 text-sm transition-colors ${
                  activeTab === tab
                    ? "bg-violet text-white"
                    : "border border-violet/20 text-gray-400 hover:text-white"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid gap-4 sm:grid-cols-2">
          {filtered.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Link href={`/projects/${project.id}`}>
                <div className="group rounded-xl border border-violet/20 bg-space-light/50 p-4 transition-colors hover:border-violet/40">
                  <div
                    className={`mb-4 flex h-36 items-center justify-center rounded-lg bg-gradient-to-br ${project.gradient}`}
                  >
                    <span className="text-5xl">{project.emoji}</span>
                  </div>
                  <h3 className="text-lg font-semibold group-hover:text-violet">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-sm text-gray-400">
                    @{project.author}
                  </p>
                  <div className="mt-3 flex items-center justify-between">
                    <div className="flex gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-violet/10 px-2 py-0.5 text-xs text-violet"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center gap-3 text-xs text-gray-400">
                      <span className="flex items-center gap-1">
                        <Heart className="size-3.5" /> {project.likes}
                      </span>
                      <span className="flex items-center gap-1">
                        <Eye className="size-3.5" /> {project.views}
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="py-20 text-center text-gray-500">
            검색 결과가 없습니다
          </div>
        )}
      </div>
    </div>
  );
}
