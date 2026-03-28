"use client";

import { useState, useEffect, useCallback } from "react";
import { createClient } from "@/lib/supabase/client";
import type { DailyChallenge, ChallengeSubmission } from "@/types";

export function useChallenges(userId?: string) {
  const [dailyChallenge, setDailyChallenge] = useState<DailyChallenge | null>(
    null,
  );
  const [submission, setSubmission] = useState<ChallengeSubmission | null>(
    null,
  );
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const supabase = createClient();
    const today = new Date().toISOString().split("T")[0];

    async function fetchDailyChallenge() {
      setLoading(true);
      setError(null);

      const { data, error: err } = await supabase
        .from("daily_challenges")
        .select("*")
        .eq("date", today)
        .maybeSingle();

      if (err) {
        setError(err.message);
        setLoading(false);
        return;
      }

      setDailyChallenge(data as DailyChallenge | null);

      if (userId && data) {
        const { data: subData } = await supabase
          .from("challenge_submissions")
          .select("*")
          .eq("user_id", userId)
          .eq("challenge_id", data.id)
          .order("submitted_at", { ascending: false })
          .limit(1)
          .maybeSingle();

        if (subData) {
          setSubmission(subData as ChallengeSubmission);
        }
      }

      setLoading(false);
    }

    fetchDailyChallenge();
  }, [userId]);

  const submitSolution = useCallback(
    async (code: string, language: string) => {
      if (!userId || !dailyChallenge)
        return { error: "Not ready", data: null, isCorrect: false };

      setSubmitting(true);
      setError(null);

      try {
        const res = await fetch("/api/execute", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            code,
            language,
            testCases: dailyChallenge.testCases,
          }),
        });
        const result = await res.json();
        const isCorrect = result.allPassed ?? false;

        const supabase = createClient();
        const { data, error: err } = await supabase
          .from("challenge_submissions")
          .insert({
            user_id: userId,
            challenge_id: dailyChallenge.id,
            code,
            language,
            is_correct: isCorrect,
            execution_time_ms: result.executionTimeMs ?? 0,
          })
          .select()
          .single();

        if (err) {
          setError(err.message);
          return { error: err.message, data: null, isCorrect: false };
        }

        const sub = data as ChallengeSubmission;
        setSubmission(sub);
        return { error: null, data: sub, isCorrect };
      } catch (e) {
        const msg =
          e instanceof Error ? e.message : "Failed to submit solution";
        setError(msg);
        return { error: msg, data: null, isCorrect: false };
      } finally {
        setSubmitting(false);
      }
    },
    [userId, dailyChallenge],
  );

  return {
    dailyChallenge,
    submission,
    loading,
    submitting,
    error,
    submitSolution,
  };
}
