import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { z } from "zod/v4";
import { ActivityType } from "@/types";

const ProgressSchema = z.object({
  lessonId: z.string().uuid(),
  status: z.enum(["started", "in_progress", "completed"]),
  score: z.number().min(0).max(100).optional(),
  userCode: z.string().optional(),
  timeSpentSeconds: z.number().min(0).optional(),
});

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
    const parsed = ProgressSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid input", details: parsed.error.issues },
        { status: 400 },
      );
    }

    const { lessonId, status, score, userCode, timeSpentSeconds } = parsed.data;

    // Get lesson info to find trackId and moduleId
    const { data: lesson, error: lessonError } = await supabase
      .from("lessons")
      .select("id, module_id, xp_reward, modules(id, track_id)")
      .eq("id", lessonId)
      .single();

    if (lessonError || !lesson) {
      return NextResponse.json({ error: "Lesson not found" }, { status: 404 });
    }

    const moduleData = lesson.modules as unknown as {
      id: string;
      track_id: string;
    };
    const isCompleted = status === "completed";

    // Upsert progress
    const upsertData: Record<string, unknown> = {
      user_id: user.id,
      lesson_id: lessonId,
      track_id: moduleData.track_id,
      module_id: moduleData.id,
      is_completed: isCompleted,
      updated_at: new Date().toISOString(),
    };

    if (isCompleted) {
      upsertData.completed_at = new Date().toISOString();
      upsertData.xp_earned = lesson.xp_reward || 0;
    }
    if (score !== undefined) upsertData.quiz_score = score;
    if (userCode !== undefined) upsertData.user_code = userCode;
    if (timeSpentSeconds !== undefined) {
      // Accumulate time spent
      const { data: existing } = await supabase
        .from("user_progress")
        .select("time_spent_seconds")
        .eq("user_id", user.id)
        .eq("lesson_id", lessonId)
        .single();

      upsertData.time_spent_seconds =
        (existing?.time_spent_seconds || 0) + timeSpentSeconds;
    }

    const { data: progress, error: upsertError } = await supabase
      .from("user_progress")
      .upsert(upsertData, {
        onConflict: "user_id,lesson_id",
      })
      .select()
      .single();

    if (upsertError) {
      console.error("Progress upsert error:", upsertError);
      return NextResponse.json(
        { error: "Failed to update progress" },
        { status: 500 },
      );
    }

    // Log to activity_log
    await supabase.from("activity_log").insert({
      user_id: user.id,
      type:
        status === "completed"
          ? ActivityType.LessonComplete
          : ActivityType.LessonComplete,
      description: `레슨 ${status}: ${lessonId}`,
      xp_earned: isCompleted ? lesson.xp_reward || 0 : 0,
      metadata: {
        lessonId,
        status,
        score,
        timeSpentSeconds,
        trackId: moduleData.track_id,
      },
    });

    return NextResponse.json({ progress });
  } catch (error) {
    console.error("Progress error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
