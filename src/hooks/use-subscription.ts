"use client";

import { useState, useEffect, useMemo } from "react";
import { createClient } from "@/lib/supabase/client";
import type { Subscription, SubscriptionPlan } from "@/types";

interface PlanLimits {
  aiChatsPerDay: number;
  canAccessPremium: boolean;
  canExportCertificates: boolean;
  canAccessProjects: boolean;
}

const PLAN_LIMITS: Record<SubscriptionPlan, PlanLimits> = {
  free: {
    aiChatsPerDay: 5,
    canAccessPremium: false,
    canExportCertificates: false,
    canAccessProjects: false,
  },
  pro: {
    aiChatsPerDay: 50,
    canAccessPremium: true,
    canExportCertificates: true,
    canAccessProjects: true,
  },
  team: {
    aiChatsPerDay: 200,
    canAccessPremium: true,
    canExportCertificates: true,
    canAccessProjects: true,
  },
};

export function useSubscription(userId?: string) {
  const [subscription, setSubscription] = useState<Subscription | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!userId) {
      setLoading(false);
      return;
    }

    const supabase = createClient();

    async function fetchSubscription() {
      setLoading(true);
      setError(null);

      const { data, error: err } = await supabase
        .from("subscriptions")
        .select("*")
        .eq("user_id", userId!)
        .eq("status", "active")
        .order("created_at", { ascending: false })
        .limit(1)
        .maybeSingle();

      if (err) {
        setError(err.message);
      } else {
        setSubscription(data as Subscription | null);
      }
      setLoading(false);
    }

    fetchSubscription();
  }, [userId]);

  const currentPlan: SubscriptionPlan =
    subscription?.plan ?? ("free" as SubscriptionPlan);
  const limits = useMemo(() => PLAN_LIMITS[currentPlan], [currentPlan]);
  const isActive = subscription?.status === "active";

  return { subscription, currentPlan, limits, isActive, loading, error };
}
