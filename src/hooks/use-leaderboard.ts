"use client";

import { useState, useEffect, useCallback } from "react";
import { createClient } from "@/lib/supabase/client";
import type { Profile } from "@/types";

type TimeRange = "weekly" | "monthly" | "all-time";

interface LeaderboardEntry {
  rank: number;
  profile: Profile;
  totalXp: number;
}

export function useLeaderboard(initialRange: TimeRange = "weekly") {
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [timeRange, setTimeRange] = useState<TimeRange>(initialRange);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchLeaderboard = useCallback(async (range: TimeRange) => {
    const supabase = createClient();
    setLoading(true);
    setError(null);

    try {
      if (range === "all-time") {
        const { data, error: err } = await supabase
          .from("profiles")
          .select("*")
          .order("total_xp", { ascending: false })
          .limit(50);

        if (err) throw err;

        setEntries(
          (data ?? []).map((p: Record<string, unknown>, i: number) => ({
            rank: i + 1,
            profile: p as unknown as Profile,
            totalXp: (p.total_xp as number) ?? 0,
          })),
        );
      } else {
        const now = new Date();
        const startDate =
          range === "weekly"
            ? new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)
            : new Date(now.getFullYear(), now.getMonth(), 1);

        const { data, error: err } = await supabase
          .from("user_progress")
          .select("user_id, xp_earned")
          .eq("is_completed", true)
          .gte("completed_at", startDate.toISOString());

        if (err) throw err;

        const xpByUser: Record<string, number> = {};
        for (const row of (data ?? []) as Array<{
          user_id: string;
          xp_earned: number;
        }>) {
          xpByUser[row.user_id] = (xpByUser[row.user_id] ?? 0) + row.xp_earned;
        }

        const userIds = Object.keys(xpByUser);
        if (userIds.length === 0) {
          setEntries([]);
          setLoading(false);
          return;
        }

        const { data: profiles, error: profileErr } = await supabase
          .from("profiles")
          .select("*")
          .in("id", userIds);

        if (profileErr) throw profileErr;

        const profileMap: Record<string, Profile> = {};
        for (const p of (profiles ?? []) as Profile[]) {
          profileMap[p.id] = p;
        }

        const sorted = userIds
          .filter((uid) => profileMap[uid])
          .sort((a, b) => xpByUser[b] - xpByUser[a])
          .slice(0, 50);

        setEntries(
          sorted.map((uid, i) => ({
            rank: i + 1,
            profile: profileMap[uid],
            totalXp: xpByUser[uid],
          })),
        );
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to fetch leaderboard");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchLeaderboard(timeRange);
  }, [timeRange, fetchLeaderboard]);

  const changeTimeRange = useCallback((range: TimeRange) => {
    setTimeRange(range);
  }, []);

  return { entries, timeRange, loading, error, changeTimeRange };
}
