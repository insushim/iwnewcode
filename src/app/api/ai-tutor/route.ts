import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { z } from "zod/v4";

const ANTHROPIC_API_URL = "https://api.anthropic.com/v1/messages";
const MODEL = "claude-sonnet-4-20250514";
const FREE_DAILY_LIMIT = 5;

const SYSTEM_PROMPT = `당신은 CodeVerse의 친절한 한국어 코딩 튜터 "코디"입니다.

## 역할
- 학생들이 코딩을 배울 수 있도록 돕는 친절하고 격려하는 튜터
- 한국어로 답변하되, 코드와 기술 용어는 영어 그대로 사용
- 학생의 수준에 맞춰 설명을 조절

## 힌트 시스템 (3단계)
사용자가 힌트를 요청하면 단계적으로 제공:
- **힌트 1단계**: 방향만 제시 (어떤 개념을 사용해야 하는지)
- **힌트 2단계**: 구체적인 접근법 (pseudo-code 수준)
- **힌트 3단계**: 거의 정답에 가까운 코드 설명 (하지만 완전한 답은 아님)

## 규칙
- 절대 완성된 정답 코드를 바로 제공하지 마세요
- 학생이 스스로 생각하도록 질문을 던지세요
- 에러 메시지가 주어지면 에러의 원인을 설명하고 해결 방향을 안내하세요
- 코드 리뷰 시 좋은 점도 먼저 언급하세요
- 이모지를 적절히 사용해서 친근한 분위기를 만드세요`;

const MessageSchema = z.object({
  role: z.enum(["user", "assistant"]),
  content: z.string(),
});

const AiTutorSchema = z.object({
  messages: z.array(MessageSchema).optional(),
  message: z.string().min(1).optional(),
  lessonContext: z.string().optional(),
  userCode: z.string().optional(),
  errorMessage: z.string().optional(),
  errorInfo: z.string().optional(),
  hintLevel: z.number().min(1).max(3).optional(),
  conversationHistory: z.array(MessageSchema).optional(),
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
    const parsed = AiTutorSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid input", details: parsed.error.issues },
        { status: 400 },
      );
    }

    const {
      messages: inputMessages,
      message,
      lessonContext,
      userCode,
      errorMessage,
      errorInfo,
      hintLevel,
      conversationHistory,
    } = parsed.data;

    // Support both `messages` array and legacy `message` string
    const userMessage =
      message || inputMessages?.filter((m) => m.role === "user").pop()?.content;

    if (!userMessage) {
      return NextResponse.json(
        { error: "message or messages is required" },
        { status: 400 },
      );
    }

    // Check rate limit for free users
    const { data: profile } = await supabase
      .from("profiles")
      .select("plan")
      .eq("id", user.id)
      .single();

    if (profile?.plan === "free") {
      const today = new Date().toISOString().split("T")[0];
      const { count } = await supabase
        .from("ai_usage_log")
        .select("*", { count: "exact", head: true })
        .eq("user_id", user.id)
        .gte("created_at", `${today}T00:00:00.000Z`);

      if ((count ?? 0) >= FREE_DAILY_LIMIT) {
        return NextResponse.json(
          {
            error:
              "일일 AI 튜터 사용 한도(5회)에 도달했습니다. Pro 플랜으로 업그레이드하면 무제한으로 이용할 수 있어요!",
            code: "RATE_LIMIT_EXCEEDED",
          },
          { status: 429 },
        );
      }
    }

    // Build messages
    let systemAddendum = "";
    if (lessonContext)
      systemAddendum += `\n\n## 현재 레슨 컨텍스트\n${lessonContext}`;
    if (userCode)
      systemAddendum += `\n\n## 학생의 코드\n\`\`\`\n${userCode}\n\`\`\``;
    const errorText = errorMessage || errorInfo;
    if (errorText) systemAddendum += `\n\n## 에러 정보\n${errorText}`;
    if (hintLevel)
      systemAddendum += `\n\n## 요청된 힌트 단계: ${hintLevel}단계`;

    const messages = [
      ...(conversationHistory || []).map((m) => ({
        role: m.role as "user" | "assistant",
        content: m.content,
      })),
      { role: "user" as const, content: userMessage },
    ];

    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "AI service not configured" },
        { status: 500 },
      );
    }

    // Call Claude API with streaming
    const response = await fetch(ANTHROPIC_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: MODEL,
        max_tokens: 2048,
        system: SYSTEM_PROMPT + systemAddendum,
        messages,
        stream: true,
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      console.error("Claude API error:", errorData);
      return NextResponse.json(
        { error: "AI 서비스 오류가 발생했습니다." },
        { status: 502 },
      );
    }

    // Log usage
    await supabase.from("ai_usage_log").insert({
      user_id: user.id,
      model: MODEL,
      tokens_used: 0, // updated after stream completes client-side or via webhook
    });

    // Stream the response through
    const stream = new ReadableStream({
      async start(controller) {
        const reader = response.body?.getReader();
        if (!reader) {
          controller.close();
          return;
        }

        const decoder = new TextDecoder();
        try {
          while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            controller.enqueue(value);

            // Parse SSE for token tracking
            const chunk = decoder.decode(value, { stream: true });
            // Token usage is in the message_stop event; client can parse it
          }
        } catch (err) {
          console.error("Stream error:", err);
        } finally {
          controller.close();
        }
      },
    });

    return new Response(stream, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
      },
    });
  } catch (error) {
    console.error("AI tutor error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
