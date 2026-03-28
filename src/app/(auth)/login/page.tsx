"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod/v4";
import { zodResolver } from "@hookform/resolvers/zod";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { LogIn, Eye, EyeOff, GitFork } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const loginSchema = z.object({
  email: z.email("올바른 이메일을 입력하세요"),
  password: z.string().min(6, "비밀번호는 6자 이상이어야 합니다"),
});

type LoginForm = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginForm) => {
    setLoading(true);
    setError(null);
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword({
      email: data.email,
      password: data.password,
    });
    if (error) {
      setError("이메일 또는 비밀번호가 올바르지 않습니다.");
      setLoading(false);
      return;
    }
    router.push("/dashboard");
  };

  const handleSocialLogin = async (provider: "google" | "github") => {
    const supabase = createClient();
    await supabase.auth.signInWithOAuth({
      provider,
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    });
  };

  return (
    <div className="w-full rounded-2xl border border-violet/30 bg-space-light/80 p-8 shadow-[0_0_40px_rgba(124,58,237,0.1)] backdrop-blur-xl">
      <h1 className="text-center text-2xl font-bold text-white">로그인</h1>
      <p className="mt-2 text-center text-sm text-gray-400">
        코딩 우주에 다시 오신 것을 환영합니다
      </p>

      {/* Social Login */}
      <div className="mt-6 grid grid-cols-2 gap-3">
        <Button
          type="button"
          variant="outline"
          className="gap-2 border-violet/20 bg-space-dark hover:bg-space-light"
          onClick={() => handleSocialLogin("google")}
        >
          <svg className="size-4" viewBox="0 0 24 24">
            <path
              fill="currentColor"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
            />
            <path
              fill="currentColor"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="currentColor"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
            />
            <path
              fill="currentColor"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
            />
          </svg>
          Google로 로그인
        </Button>
        <Button
          type="button"
          variant="outline"
          className="gap-2 border-violet/20 bg-space-dark hover:bg-space-light"
          onClick={() => handleSocialLogin("github")}
        >
          <GitFork className="size-4" />
          GitHub로 로그인
        </Button>
      </div>

      <div className="my-6 flex items-center gap-3">
        <div className="h-px flex-1 bg-violet/20" />
        <span className="text-xs text-gray-500">또는</span>
        <div className="h-px flex-1 bg-violet/20" />
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-gray-300">
            이메일
          </label>
          <input
            type="email"
            {...register("email")}
            className="w-full rounded-lg border border-violet/20 bg-space-dark px-4 py-2.5 text-sm text-white placeholder-gray-500 outline-none transition focus:border-violet focus:ring-1 focus:ring-violet"
            placeholder="you@example.com"
          />
          {errors.email && (
            <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>
          )}
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label className="block text-sm font-medium text-gray-300">
              비밀번호
            </label>
            <Link
              href="/forgot-password"
              className="text-xs text-violet hover:underline"
            >
              비밀번호를 잊으셨나요?
            </Link>
          </div>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              {...register("password")}
              className="w-full rounded-lg border border-violet/20 bg-space-dark px-4 py-2.5 pr-10 text-sm text-white placeholder-gray-500 outline-none transition focus:border-violet focus:ring-1 focus:ring-violet"
              placeholder="비밀번호를 입력하세요"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300"
            >
              {showPassword ? (
                <EyeOff className="size-4" />
              ) : (
                <Eye className="size-4" />
              )}
            </button>
          </div>
          {errors.password && (
            <p className="mt-1 text-xs text-red-400">
              {errors.password.message}
            </p>
          )}
        </div>

        {error && (
          <p className="rounded-lg bg-red-500/10 p-3 text-center text-sm text-red-400">
            {error}
          </p>
        )}

        <Button
          type="submit"
          className="w-full gap-2 bg-violet hover:bg-violet/80"
          disabled={loading}
        >
          <LogIn className="size-4" />
          {loading ? "로그인 중..." : "로그인"}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-gray-400">
        계정이 없으신가요?{" "}
        <Link href="/signup" className="text-cyan hover:underline">
          회원가입
        </Link>
      </p>
    </div>
  );
}
