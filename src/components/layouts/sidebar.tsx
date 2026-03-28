"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Route,
  Swords,
  Gamepad2,
  Code2,
  Trophy,
  FolderKanban,
  User,
  Settings,
  ChevronLeft,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { LevelBar } from "@/components/features/gamification/level-bar";

export const navItems = [
  { href: "/dashboard", label: "대시보드", icon: LayoutDashboard, emoji: "🏠" },
  { href: "/tracks", label: "학습 트랙", icon: Route, emoji: "📚" },
  { href: "/challenges", label: "일일 챌린지", icon: Swords, emoji: "⚔️" },
  { href: "/rpg", label: "코딩 RPG", icon: Gamepad2, emoji: "🎮" },
  { href: "/playground", label: "플레이그라운드", icon: Code2, emoji: "💻" },
  { href: "/leaderboard", label: "리더보드", icon: Trophy, emoji: "🏆" },
  { href: "/projects", label: "프로젝트", icon: FolderKanban, emoji: "📁" },
];

export const bottomNavItems = [
  { href: "/profile", label: "프로필", icon: User, emoji: "👤" },
  { href: "/settings", label: "설정", icon: Settings, emoji: "⚙️" },
];

interface SidebarProps {
  collapsed: boolean;
  onToggle?: () => void;
}

export function Sidebar({ collapsed, onToggle }: SidebarProps) {
  const pathname = usePathname();

  return (
    <div className="flex h-full flex-col">
      {/* Logo */}
      <div className="flex items-center gap-2 px-4 py-5">
        {!collapsed ? (
          <Link href="/" className="text-lg font-bold text-white">
            <span className="text-violet-400">Code</span>Verse
          </Link>
        ) : (
          <span className="mx-auto text-xl font-bold text-violet-400">C</span>
        )}
      </div>

      {/* Main nav */}
      <nav className="flex-1 space-y-1 px-2">
        {navItems.map((item) => {
          const active =
            pathname === item.href || pathname.startsWith(item.href + "/");
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors",
                active
                  ? "bg-violet-500/15 text-violet-400"
                  : "text-muted-foreground hover:bg-white/5 hover:text-white",
              )}
            >
              <item.icon className="h-5 w-5 shrink-0" />
              {!collapsed && <span>{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Bottom section */}
      <div className="border-t border-white/5 px-2 py-3 space-y-1">
        {!collapsed && (
          <div className="px-3 pb-3">
            <LevelBar totalXp={1250} />
          </div>
        )}
        {bottomNavItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-white/5 hover:text-white"
          >
            <item.icon className="h-5 w-5 shrink-0" />
            {!collapsed && <span>{item.label}</span>}
          </Link>
        ))}
      </div>

      {/* Collapse toggle */}
      {onToggle && (
        <button
          onClick={onToggle}
          className="mx-auto mb-3 flex h-6 w-6 items-center justify-center rounded-full border border-white/10 bg-[#0F0F23] text-muted-foreground hover:text-white"
        >
          <ChevronLeft
            className={cn(
              "h-3 w-3 transition-transform",
              collapsed && "rotate-180",
            )}
          />
        </button>
      )}
    </div>
  );
}
