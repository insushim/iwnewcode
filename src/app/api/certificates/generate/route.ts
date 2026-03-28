import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { z } from "zod/v4";
import { ActivityType } from "@/types";

const CertificateSchema = z.object({
  trackId: z.string().uuid(),
});

function generateCertificateNumber(): string {
  const year = new Date().getFullYear();
  const random = Math.random().toString(36).substring(2, 8).toUpperCase();
  return `CV-${year}-${random}`;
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
    const parsed = CertificateSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid input", details: parsed.error.issues },
        { status: 400 },
      );
    }

    const { trackId } = parsed.data;

    // Check if certificate already exists
    const { data: existing } = await supabase
      .from("certificates")
      .select("*")
      .eq("user_id", user.id)
      .eq("track_id", trackId)
      .single();

    if (existing) {
      return NextResponse.json({ certificate: existing });
    }

    // Get track info and all its lessons
    const { data: track, error: trackError } = await supabase
      .from("tracks")
      .select("id, title, slug, modules(id, lessons(id))")
      .eq("id", trackId)
      .single();

    if (trackError || !track) {
      return NextResponse.json({ error: "Track not found" }, { status: 404 });
    }

    // Flatten all lesson IDs in the track
    const allLessonIds: string[] = [];
    const modules = track.modules as Array<{
      id: string;
      lessons: Array<{ id: string }>;
    }>;
    for (const mod of modules) {
      for (const lesson of mod.lessons) {
        allLessonIds.push(lesson.id);
      }
    }

    if (allLessonIds.length === 0) {
      return NextResponse.json(
        { error: "Track has no lessons" },
        { status: 400 },
      );
    }

    // Check user completed all lessons
    const { count: completedCount } = await supabase
      .from("user_progress")
      .select("*", { count: "exact", head: true })
      .eq("user_id", user.id)
      .eq("is_completed", true)
      .in("lesson_id", allLessonIds);

    if ((completedCount ?? 0) < allLessonIds.length) {
      return NextResponse.json(
        {
          error: "트랙의 모든 레슨을 완료해야 수료증을 발급받을 수 있습니다.",
          completed: completedCount ?? 0,
          total: allLessonIds.length,
        },
        { status: 400 },
      );
    }

    // Get user profile for name
    const { data: profile } = await supabase
      .from("profiles")
      .select("display_name, username")
      .eq("id", user.id)
      .single();

    const certificateNumber = generateCertificateNumber();

    // Insert certificate
    const { data: certificate, error: insertError } = await supabase
      .from("certificates")
      .insert({
        user_id: user.id,
        track_id: trackId,
        certificate_number: certificateNumber,
        user_name: profile?.display_name || profile?.username || "학습자",
        track_title: track.title,
        issued_at: new Date().toISOString(),
      })
      .select()
      .single();

    if (insertError) {
      console.error("Certificate insert error:", insertError);
      return NextResponse.json(
        { error: "Failed to generate certificate" },
        { status: 500 },
      );
    }

    // Log activity
    await supabase.from("activity_log").insert({
      user_id: user.id,
      type: ActivityType.CertificateEarned,
      description: `수료증 발급: ${track.title}`,
      xp_earned: 0,
      metadata: {
        trackId,
        certificateNumber,
        trackTitle: track.title,
      },
    });

    return NextResponse.json({ certificate });
  } catch (error) {
    console.error("Certificate generation error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
