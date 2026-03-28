"use client";

import { useState, useEffect, useCallback } from "react";
import { createClient } from "@/lib/supabase/client";
import type { Lesson } from "@/types";

export function useLessons(moduleId?: string) {
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!moduleId) {
      setLoading(false);
      return;
    }

    const supabase = createClient();

    async function fetchLessons() {
      setLoading(true);
      setError(null);

      const { data, error: err } = await supabase
        .from("lessons")
        .select("*")
        .eq("module_id", moduleId!)
        .order("sort_order");

      if (err) {
        setError(err.message);
      } else {
        setLessons((data ?? []) as Lesson[]);
      }
      setLoading(false);
    }

    fetchLessons();
  }, [moduleId]);

  return { lessons, loading, error };
}

export function useLesson(lessonId?: string) {
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchLesson = useCallback(async () => {
    if (!lessonId) {
      setLoading(false);
      return;
    }

    const supabase = createClient();
    setLoading(true);
    setError(null);

    const { data, error: err } = await supabase
      .from("lessons")
      .select("*")
      .eq("id", lessonId)
      .single();

    if (err) {
      setError(err.message);
      setLesson(null);
    } else {
      setLesson(data as Lesson);
    }
    setLoading(false);
  }, [lessonId]);

  useEffect(() => {
    fetchLesson();
  }, [fetchLesson]);

  return { lesson, loading, error, refetch: fetchLesson };
}
