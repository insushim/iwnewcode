"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";

interface ActivityHeatmapProps {
  data?: Record<string, number>;
}

function generateMockData(): Record<string, number> {
  const data: Record<string, number> = {};
  const today = new Date();
  for (let i = 0; i < 365; i++) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const key = d.toISOString().split("T")[0];
    const rand = Math.random();
    if (rand > 0.3) {
      data[key] = Math.floor(Math.random() * 300);
    }
  }
  return data;
}

function getColor(xp: number): string {
  if (xp === 0) return "bg-white/5";
  if (xp < 50) return "bg-violet-900/60";
  if (xp < 100) return "bg-violet-700/70";
  if (xp < 200) return "bg-violet-500/80";
  return "bg-violet-400";
}

export function ActivityHeatmap({ data }: ActivityHeatmapProps) {
  const activityData = useMemo(() => data || generateMockData(), [data]);
  const [tooltip, setTooltip] = useState<{
    date: string;
    xp: number;
    x: number;
    y: number;
  } | null>(null);

  const weeks = useMemo(() => {
    const result: { date: string; xp: number }[][] = [];
    const today = new Date();
    const dayOfWeek = today.getDay();

    let current = new Date(today);
    current.setDate(current.getDate() - (364 + dayOfWeek));

    let week: { date: string; xp: number }[] = [];
    for (let i = 0; i < 371; i++) {
      const key = current.toISOString().split("T")[0];
      if (current <= today) {
        week.push({ date: key, xp: activityData[key] || 0 });
      }
      if (current.getDay() === 6) {
        if (week.length > 0) result.push(week);
        week = [];
      }
      current.setDate(current.getDate() + 1);
    }
    if (week.length > 0) result.push(week);
    return result;
  }, [activityData]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="rounded-xl border border-white/10 bg-[#0F0F23]/80 p-4"
    >
      <h3 className="mb-3 text-sm font-semibold text-white">활동 기록</h3>
      <div className="relative overflow-x-auto">
        <div className="flex gap-[3px]">
          {weeks.map((week, wi) => (
            <div key={wi} className="flex flex-col gap-[3px]">
              {week.map((day) => (
                <div
                  key={day.date}
                  className={`h-[12px] w-[12px] rounded-[2px] cursor-pointer transition-colors ${getColor(day.xp)}`}
                  onMouseEnter={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    setTooltip({
                      date: day.date,
                      xp: day.xp,
                      x: rect.left,
                      y: rect.top - 40,
                    });
                  }}
                  onMouseLeave={() => setTooltip(null)}
                />
              ))}
            </div>
          ))}
        </div>
        {tooltip && (
          <div
            className="fixed z-50 rounded-md bg-gray-900 px-2 py-1 text-xs text-white shadow-lg pointer-events-none"
            style={{ left: tooltip.x, top: tooltip.y }}
          >
            {tooltip.date} &middot; {tooltip.xp} XP
          </div>
        )}
      </div>
      <div className="mt-2 flex items-center gap-1 text-xs text-muted-foreground">
        <span>적음</span>
        {[
          "bg-white/5",
          "bg-violet-900/60",
          "bg-violet-700/70",
          "bg-violet-500/80",
          "bg-violet-400",
        ].map((c) => (
          <div key={c} className={`h-[10px] w-[10px] rounded-[2px] ${c}`} />
        ))}
        <span>많음</span>
      </div>
    </motion.div>
  );
}
