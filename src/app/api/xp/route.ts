import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { z } from "zod/v4";
import { ActivityType } from "@/types";

const XPSchema = z.object({
  amount: z.number().min(1).max(10000),
  activityType: z.nativeEnum(ActivityType),
  metadata: z.record(z.string(), z.unknown()).optional(),
});

function calculateLevel(totalXP: number): number {
  return Math.floor(Math.sqrt(totalXP / 100)) + 1;
}

export async function POST(request: Request) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const parsed = XPSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid input", details: parsed.error.issues },
        { status: 400 },
      );
    }

    const { amount, activityType, metadata } = parsed.data;

    // Get current profile
    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .select(
        "total_xp, level, current_streak, longest_streak, last_active_date",
      )
      .eq("id", user.id)
      .single();

    if (profileError || !profile) {
      return NextResponse.json({ error: "Profile not found" }, { status: 404 });
    }

    const oldLevel = profile.level;
    const newXP = (profile.total_xp || 0) + amount;
    const newLevel = calculateLevel(newXP);
    const leveledUp = newLevel > oldLevel;

    // Calculate streak
    const today = new Date().toISOString().split("T")[0];
    const lastActive = profile.last_active_date;
    let newStreak = profile.current_streak || 1;

    if (lastActive) {
      const lastDate = new Date(lastActive);
      const todayDate = new Date(today);
      const diffDays = Math.floor(
        (todayDate.getTime() - lastDate.getTime()) / (1000 * 60 * 60 * 24),
      );

      if (diffDays === 1) {
        newStreak = (profile.current_streak || 0) + 1;
      } else if (diffDays === 0) {
        // Same day, no change
        newStreak = profile.current_streak || 1;
      } else {
        // Gap > 1 day, reset
        newStreak = 1;
      }
    }

    const newLongestStreak = Math.max(profile.longest_streak || 0, newStreak);

    // Update profile
    const { error: updateError } = await supabase
      .from("profiles")
      .update({
        total_xp: newXP,
        level: newLevel,
        current_streak: newStreak,
        longest_streak: newLongestStreak,
        last_active_date: today,
        updated_at: new Date().toISOString(),
      })
      .eq("id", user.id);

    if (updateError) {
      console.error("Profile update error:", updateError);
      return NextResponse.json(
        { error: "Failed to update XP" },
        { status: 500 },
      );
    }

    // Log activity
    await supabase.from("activity_log").insert({
      user_id: user.id,
      type: activityType,
      description: `${activityType}: +${amount} XP`,
      xp_earned: amount,
      metadata: metadata || {},
    });

    // Log level up activity if applicable
    if (leveledUp) {
      await supabase.from("activity_log").insert({
        user_id: user.id,
        type: ActivityType.LevelUp,
        description: `레벨 ${newLevel} 달성!`,
        xp_earned: 0,
        metadata: { oldLevel, newLevel },
      });
    }

    return NextResponse.json({
      newXP,
      newLevel,
      leveledUp,
      streak: newStreak,
      longestStreak: newLongestStreak,
    });
  } catch (error) {
    console.error("XP error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
