"use client";

import { useState, useEffect, useCallback } from "react";
import { createClient } from "@/lib/supabase/client";
import type { Badge, UserBadge } from "@/types";

export function useBadges(userId?: string) {
  const [userBadges, setUserBadges] = useState<UserBadge[]>([]);
  const [allBadges, setAllBadges] = useState<Badge[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const supabase = createClient();

    async function fetchBadges() {
      setLoading(true);
      setError(null);

      const { data: badgesData, error: badgesErr } = await supabase
        .from("badges")
        .select("*");

      if (badgesErr) {
        setError(badgesErr.message);
        setLoading(false);
        return;
      }

      setAllBadges((badgesData ?? []) as Badge[]);

      if (userId) {
        const { data: userBadgeData, error: ubErr } = await supabase
          .from("user_badges")
          .select("*, badge:badges(*)")
          .eq("user_id", userId)
          .order("earned_at", { ascending: false });

        if (ubErr) {
          setError(ubErr.message);
        } else {
          setUserBadges((userBadgeData ?? []) as UserBadge[]);
        }
      }

      setLoading(false);
    }

    fetchBadges();
  }, [userId]);

  const checkNewBadge = useCallback(
    async (params: {
      lessonsCompleted: number;
      streak: number;
      totalXp: number;
    }): Promise<Badge | null> => {
      if (!userId) return null;

      const supabase = createClient();
      const earnedSlugs = new Set(userBadges.map((ub) => ub.badge.slug));

      for (const badge of allBadges) {
        if (earnedSlugs.has(badge.slug)) continue;

        let earned = false;
        const cond = badge.condition;

        if (cond.startsWith("lessons_completed:")) {
          const required = parseInt(cond.split(":")[1], 10);
          earned = params.lessonsCompleted >= required;
        } else if (cond.startsWith("streak:")) {
          const required = parseInt(cond.split(":")[1], 10);
          earned = params.streak >= required;
        } else if (cond.startsWith("xp:")) {
          const required = parseInt(cond.split(":")[1], 10);
          earned = params.totalXp >= required;
        }

        if (earned) {
          const { error: insertErr } = await supabase
            .from("user_badges")
            .insert({ user_id: userId, badge_id: badge.id });

          if (!insertErr) {
            const newUserBadge: UserBadge = {
              id: crypto.randomUUID(),
              userId,
              badgeId: badge.id,
              badge,
              earnedAt: new Date().toISOString(),
            };
            setUserBadges((prev) => [...prev, newUserBadge]);
            return badge;
          }
        }
      }
      return null;
    },
    [userId, allBadges, userBadges],
  );

  return { userBadges, allBadges, loading, error, checkNewBadge };
}
