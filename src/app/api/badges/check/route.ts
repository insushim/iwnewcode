import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { ActivityType } from "@/types";

interface BadgeConditionCheck {
  slug: string;
  check: (stats: UserStats) => boolean;
}

interface UserStats {
  completedLessons: number;
  currentStreak: number;
  longestStreak: number;
  totalXP: number;
  level: number;
  completedChallenges: number;
  completedTracks: number;
  perfectScores: number;
  battlesWon: number;
  commentsPosted: number;
}

const BADGE_CONDITIONS: BadgeConditionCheck[] = [
  { slug: "first-step", check: (s) => s.completedLessons >= 1 },
  { slug: "getting-started", check: (s) => s.completedLessons >= 5 },
  { slug: "dedicated-learner", check: (s) => s.completedLessons >= 25 },
  { slug: "lesson-master", check: (s) => s.completedLessons >= 100 },
  { slug: "streak-3", check: (s) => s.currentStreak >= 3 },
  { slug: "streak-7", check: (s) => s.currentStreak >= 7 },
  { slug: "streak-30", check: (s) => s.longestStreak >= 30 },
  { slug: "streak-100", check: (s) => s.longestStreak >= 100 },
  { slug: "xp-1000", check: (s) => s.totalXP >= 1000 },
  { slug: "xp-5000", check: (s) => s.totalXP >= 5000 },
  { slug: "xp-10000", check: (s) => s.totalXP >= 10000 },
  { slug: "level-5", check: (s) => s.level >= 5 },
  { slug: "level-10", check: (s) => s.level >= 10 },
  { slug: "level-25", check: (s) => s.level >= 25 },
  { slug: "challenge-1", check: (s) => s.completedChallenges >= 1 },
  { slug: "challenge-10", check: (s) => s.completedChallenges >= 10 },
  { slug: "challenge-50", check: (s) => s.completedChallenges >= 50 },
  { slug: "track-complete", check: (s) => s.completedTracks >= 1 },
  { slug: "multi-track", check: (s) => s.completedTracks >= 3 },
  { slug: "perfectionist", check: (s) => s.perfectScores >= 10 },
  { slug: "battle-winner", check: (s) => s.battlesWon >= 1 },
  { slug: "battle-veteran", check: (s) => s.battlesWon >= 10 },
  { slug: "social-butterfly", check: (s) => s.commentsPosted >= 10 },
];

export async function POST() {
  try {
    const supabase = await createClient();
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Gather user stats in parallel
    const [
      profileResult,
      lessonsResult,
      challengesResult,
      tracksResult,
      perfectResult,
      battlesResult,
      commentsResult,
      existingBadgesResult,
    ] = await Promise.all([
      supabase
        .from("profiles")
        .select("total_xp, level, current_streak, longest_streak")
        .eq("id", user.id)
        .single(),
      supabase
        .from("user_progress")
        .select("*", { count: "exact", head: true })
        .eq("user_id", user.id)
        .eq("is_completed", true),
      supabase
        .from("activity_log")
        .select("*", { count: "exact", head: true })
        .eq("user_id", user.id)
        .in("type", [
          ActivityType.ChallengeComplete,
          ActivityType.DailyChallengeComplete,
        ]),
      supabase
        .from("certificates")
        .select("*", { count: "exact", head: true })
        .eq("user_id", user.id),
      supabase
        .from("user_progress")
        .select("*", { count: "exact", head: true })
        .eq("user_id", user.id)
        .eq("is_completed", true)
        .eq("quiz_score", 100),
      supabase
        .from("activity_log")
        .select("*", { count: "exact", head: true })
        .eq("user_id", user.id)
        .eq("type", ActivityType.BattleWon),
      supabase
        .from("activity_log")
        .select("*", { count: "exact", head: true })
        .eq("user_id", user.id)
        .eq("type", ActivityType.CommentPosted),
      supabase
        .from("user_badges")
        .select("badge_id, badges(slug)")
        .eq("user_id", user.id),
    ]);

    const profile = profileResult.data;
    if (!profile) {
      return NextResponse.json({ error: "Profile not found" }, { status: 404 });
    }

    const stats: UserStats = {
      completedLessons: lessonsResult.count ?? 0,
      currentStreak: profile.current_streak ?? 0,
      longestStreak: profile.longest_streak ?? 0,
      totalXP: profile.total_xp ?? 0,
      level: profile.level ?? 1,
      completedChallenges: challengesResult.count ?? 0,
      completedTracks: tracksResult.count ?? 0,
      perfectScores: perfectResult.count ?? 0,
      battlesWon: battlesResult.count ?? 0,
      commentsPosted: commentsResult.count ?? 0,
    };

    // Get already earned badge slugs
    const earnedSlugs = new Set(
      (existingBadgesResult.data ?? []).map(
        (ub: { badge_id: any; badges: { slug: any }[] }) =>
          ub.badges?.[0]?.slug as string | undefined,
      ),
    );

    // Check which new badges are earned
    const newBadgeSlugs = BADGE_CONDITIONS.filter(
      (bc) => !earnedSlugs.has(bc.slug) && bc.check(stats),
    ).map((bc) => bc.slug);

    if (newBadgeSlugs.length === 0) {
      return NextResponse.json({ newBadges: [] });
    }

    // Get badge records from DB
    const { data: badgeRecords } = await supabase
      .from("badges")
      .select("*")
      .in("slug", newBadgeSlugs);

    if (!badgeRecords || badgeRecords.length === 0) {
      return NextResponse.json({ newBadges: [] });
    }

    // Insert user_badges
    const insertData = badgeRecords.map((badge) => ({
      user_id: user.id,
      badge_id: badge.id,
    }));

    await supabase.from("user_badges").insert(insertData);

    // Log activity for each badge and award XP bonus
    for (const badge of badgeRecords) {
      await supabase.from("activity_log").insert({
        user_id: user.id,
        type: ActivityType.BadgeEarned,
        description: `배지 획득: ${badge.title}`,
        xp_earned: badge.xp_bonus || 0,
        metadata: { badgeSlug: badge.slug, badgeId: badge.id },
      });

      // Award XP bonus if any
      if (badge.xp_bonus > 0) {
        await supabase.rpc("increment_xp", {
          user_id_input: user.id,
          amount_input: badge.xp_bonus,
        });
      }
    }

    return NextResponse.json({
      newBadges: badgeRecords.map((b) => ({
        id: b.id,
        slug: b.slug,
        title: b.title,
        description: b.description,
        icon: b.icon,
        category: b.category,
        rarity: b.rarity,
        xpBonus: b.xp_bonus,
      })),
    });
  } catch (error) {
    console.error("Badge check error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
