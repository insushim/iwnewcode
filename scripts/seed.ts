/**
 * CodeVerse Seed Script
 * Usage: npx tsx scripts/seed.ts
 *
 * Seeds the database with:
 * - 6 tracks, 24 modules, 120+ lessons
 * - 50 badges
 * - 30 daily challenges
 */

import "dotenv/config";
import { createClient } from "@supabase/supabase-js";
import { tracks1to3, modules1to3, lessons1to3 } from "./seed-tracks-1-3";
import { tracks4to6, modules4to6, lessons4to6 } from "./seed-tracks-4-6";
import { badges } from "./seed-badges";
import { dailyChallenges } from "./seed-challenges";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

if (!supabaseUrl || !supabaseServiceKey) {
  console.error(
    "Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY",
  );
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseServiceKey);

async function seedTracks() {
  const allTracks = [...tracks1to3, ...tracks4to6];
  console.log(`Seeding ${allTracks.length} tracks...`);

  for (const track of allTracks) {
    const { error } = await supabase
      .from("tracks")
      .upsert(track, { onConflict: "slug" });
    if (error) console.error(`Track ${track.slug}:`, error.message);
  }

  // Get track IDs
  const { data: trackRows } = await supabase.from("tracks").select("id, slug");
  const trackMap = new Map(trackRows?.map((t) => [t.slug, t.id]) || []);
  return trackMap;
}

async function seedModules(trackMap: Map<string, string>) {
  const allModules = [...modules1to3, ...modules4to6];
  console.log(`Seeding ${allModules.length} modules...`);

  for (const mod of allModules) {
    const trackId = trackMap.get((mod as any).track_slug);
    if (!trackId) {
      console.error(`Track not found for module: ${mod.slug}`);
      continue;
    }
    const { track_slug, ...moduleData } = mod as any;
    const { error } = await supabase
      .from("modules")
      .upsert(
        { ...moduleData, track_id: trackId },
        { onConflict: "track_id,slug" },
      );
    if (error) console.error(`Module ${mod.slug}:`, error.message);
  }

  // Get module IDs
  const { data: moduleRows } = await supabase
    .from("modules")
    .select("id, slug, track_id");
  const moduleMap = new Map(
    moduleRows?.map((m) => [`${m.track_id}:${m.slug}`, m.id]) || [],
  );
  return { moduleMap, moduleRows };
}

async function seedLessons(
  trackMap: Map<string, string>,
  moduleMap: Map<string, string>,
  moduleRows: any[],
) {
  const allLessons = [...lessons1to3, ...lessons4to6];
  console.log(`Seeding ${allLessons.length} lessons...`);

  let count = 0;
  for (const lesson of allLessons) {
    const { track_slug, module_slug, ...lessonData } = lesson as any;
    const trackId = trackMap.get(track_slug);
    if (!trackId) continue;

    const moduleId = moduleMap.get(`${trackId}:${module_slug}`);
    if (!moduleId) {
      console.error(`Module not found: ${track_slug}/${module_slug}`);
      continue;
    }

    const { error } = await supabase
      .from("lessons")
      .upsert(
        { ...lessonData, module_id: moduleId },
        { onConflict: "module_id,slug" },
      );
    if (error) console.error(`Lesson ${lessonData.slug}:`, error.message);
    else count++;
  }
  console.log(`  ${count} lessons seeded`);
}

async function seedBadges() {
  console.log(`Seeding ${badges.length} badges...`);
  for (const badge of badges) {
    const { error } = await supabase
      .from("badges")
      .upsert(badge, { onConflict: "slug" });
    if (error) console.error(`Badge ${badge.slug}:`, error.message);
  }
}

async function seedChallenges() {
  console.log(`Seeding ${dailyChallenges.length} daily challenges...`);
  for (const challenge of dailyChallenges) {
    const { error } = await supabase
      .from("daily_challenges")
      .upsert(challenge, { onConflict: "challenge_date" });
    if (error)
      console.error(`Challenge ${challenge.challenge_date}:`, error.message);
  }
}

async function main() {
  console.log("=== CodeVerse Seed Script ===\n");

  const trackMap = await seedTracks();
  const { moduleMap, moduleRows } = await seedModules(trackMap);
  await seedLessons(trackMap, moduleMap, moduleRows || []);
  await seedBadges();
  await seedChallenges();

  console.log("\n=== Seed Complete ===");

  // Summary
  const { count: trackCount } = await supabase
    .from("tracks")
    .select("*", { count: "exact", head: true });
  const { count: moduleCount } = await supabase
    .from("modules")
    .select("*", { count: "exact", head: true });
  const { count: lessonCount } = await supabase
    .from("lessons")
    .select("*", { count: "exact", head: true });
  const { count: badgeCount } = await supabase
    .from("badges")
    .select("*", { count: "exact", head: true });
  const { count: challengeCount } = await supabase
    .from("daily_challenges")
    .select("*", { count: "exact", head: true });

  console.log(`Tracks: ${trackCount}`);
  console.log(`Modules: ${moduleCount}`);
  console.log(`Lessons: ${lessonCount}`);
  console.log(`Badges: ${badgeCount}`);
  console.log(`Challenges: ${challengeCount}`);
}

main().catch(console.error);
