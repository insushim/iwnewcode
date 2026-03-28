"use client";

import { useState, useEffect, useCallback } from "react";
import { createClient } from "@/lib/supabase/client";
import type { UserProgress } from "@/types";

export function useProgress(userId?: string, trackId?: string) {
  const [progress, setProgress] = useState<UserProgress[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!userId) {
      setLoading(false);
      return;
    }

    const supabase = createClient();

    async function fetchProgress() {
      setLoading(true);
      setError(null);

      let query = supabase
        .from("user_progress")
        .select("*")
        .eq("user_id", userId!);

      if (trackId) {
        query = query.eq("track_id", trackId);
      }

      const { data, error: err } = await query;

      if (err) {
        setError(err.message);
      } else {
        setProgress((data ?? []) as UserProgress[]);
      }
      setLoading(false);
    }

    fetchProgress();
  }, [userId, trackId]);

  const completeLesson = useCallback(
    async (params: {
      lessonId: string;
      trackId: string;
      moduleId: string;
      xpEarned: number;
      quizScore?: number;
      timeSpentSeconds: number;
    }) => {
      if (!userId) return { error: "No user ID" };

      const supabase = createClient();

      const { data, error: err } = await supabase
        .from("user_progress")
        .upsert(
          {
            user_id: userId,
            lesson_id: params.lessonId,
            track_id: params.trackId,
            module_id: params.moduleId,
            is_completed: true,
            completed_at: new Date().toISOString(),
            xp_earned: params.xpEarned,
            quiz_score: params.quizScore ?? null,
            time_spent_seconds: params.timeSpentSeconds,
          },
          { onConflict: "user_id,lesson_id" },
        )
        .select()
        .single();

      if (err) return { error: err.message, data: null };

      const updated = data as UserProgress;
      setProgress((prev) => {
        const idx = prev.findIndex((p) => p.lessonId === params.lessonId);
        if (idx >= 0) {
          const next = [...prev];
          next[idx] = updated;
          return next;
        }
        return [...prev, updated];
      });

      return { error: null, data: updated };
    },
    [userId],
  );

  const isLessonCompleted = useCallback(
    (lessonId: string) =>
      progress.some((p) => p.lessonId === lessonId && p.isCompleted),
    [progress],
  );

  return { progress, loading, error, completeLesson, isLessonCompleted };
}
