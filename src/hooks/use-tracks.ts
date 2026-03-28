"use client";

import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import type { Track } from "@/types";

interface TrackWithProgress extends Track {
  moduleCount: number;
  completedLessons: number;
  totalLessons: number;
}

export function useTracks(userId?: string) {
  const [tracks, setTracks] = useState<TrackWithProgress[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const supabase = createClient();

    async function fetchTracks() {
      setLoading(true);
      setError(null);

      const { data: trackData, error: trackErr } = await supabase
        .from("tracks")
        .select(
          `
          *,
          modules:modules(
            id,
            lessons:lessons(id)
          )
        `,
        )
        .eq("is_published", true)
        .order("sort_order");

      if (trackErr) {
        setError(trackErr.message);
        setLoading(false);
        return;
      }

      let progressMap: Record<string, Set<string>> = {};

      if (userId) {
        const { data: progressData } = await supabase
          .from("user_progress")
          .select("lesson_id, track_id")
          .eq("user_id", userId)
          .eq("is_completed", true);

        if (progressData) {
          for (const p of progressData) {
            const trackId = (p as Record<string, string>).track_id;
            const lessonId = (p as Record<string, string>).lesson_id;
            if (!progressMap[trackId]) progressMap[trackId] = new Set();
            progressMap[trackId].add(lessonId);
          }
        }
      }

      const tracksWithProgress: TrackWithProgress[] = (trackData ?? []).map(
        (t: Record<string, unknown>) => {
          const modules = (t.modules ?? []) as Array<{
            id: string;
            lessons: Array<{ id: string }>;
          }>;
          const totalLessons = modules.reduce(
            (sum, m) => sum + (m.lessons?.length ?? 0),
            0,
          );
          const completedLessons = progressMap[t.id as string]?.size ?? 0;

          return {
            ...t,
            modules,
            moduleCount: modules.length,
            totalLessons,
            completedLessons,
          } as TrackWithProgress;
        },
      );

      setTracks(tracksWithProgress);
      setLoading(false);
    }

    fetchTracks();
  }, [userId]);

  return { tracks, loading, error };
}
