"use client";

import { useState, useEffect, useCallback } from "react";
import { createClient } from "@/lib/supabase/client";
import type { Profile } from "@/types";

export function useProfile(userId?: string) {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!userId) {
      setLoading(false);
      return;
    }

    const supabase = createClient();

    async function fetchProfile() {
      setLoading(true);
      setError(null);
      const { data, error: err } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", userId!)
        .single();

      if (err) {
        setError(err.message);
        setProfile(null);
      } else {
        setProfile(data as Profile);
      }
      setLoading(false);
    }

    fetchProfile();
  }, [userId]);

  const updateProfile = useCallback(
    async (updates: Partial<Profile>) => {
      if (!userId) return { error: "No user ID" };
      const supabase = createClient();
      const { data, error: err } = await supabase
        .from("profiles")
        .update(updates)
        .eq("id", userId)
        .select()
        .single();

      if (err) return { error: err.message };
      setProfile(data as Profile);
      return { error: null };
    },
    [userId],
  );

  return { profile, loading, error, updateProfile };
}
