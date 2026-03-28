"use client";

import { Heart, Eye } from "lucide-react";

interface ProjectCardProps {
  title: string;
  description: string;
  author: { name: string; avatar: string };
  tags: string[];
  likes: number;
  views: number;
  thumbnail: string;
}

export function ProjectCard({
  title,
  description,
  author,
  tags,
  likes,
  views,
  thumbnail,
}: ProjectCardProps) {
  return (
    <div className="group overflow-hidden rounded-xl border border-white/10 bg-white/5 transition-all hover:border-violet-500/50 hover:bg-white/10">
      <div className={`h-32 ${thumbnail}`} />
      <div className="p-4">
        <h3 className="font-semibold group-hover:text-violet-400">{title}</h3>
        <p className="mt-1 text-sm text-gray-400 line-clamp-1">{description}</p>
        <div className="mt-2 flex flex-wrap gap-1">
          {tags.map((tag) => (
            <span
              key={tag}
              className="rounded bg-white/10 px-2 py-0.5 text-xs text-gray-300"
            >
              {tag}
            </span>
          ))}
        </div>
        <div className="mt-3 flex items-center justify-between text-sm text-gray-400">
          <div className="flex items-center gap-1.5">
            <span className="text-base">{author.avatar}</span>
            <span>{author.name}</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <Heart className="h-3.5 w-3.5" />
              {likes}
            </span>
            <span className="flex items-center gap-1">
              <Eye className="h-3.5 w-3.5" />
              {views}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
