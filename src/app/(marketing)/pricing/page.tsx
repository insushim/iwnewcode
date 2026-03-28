"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Check, Sparkles, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";

const plans = [
  {
    name: "Free",
    nameKo: "무료",
    description: "코딩 여행을 시작하세요",
    monthlyPrice: 0,
    yearlyPrice: 0,
    features: [
      "Track 1 전체",
      "각 트랙 모듈 1 무료",
      "일일 챌린지 1문제/일",
      "AI 튜터 5회/일",
      "플레이그라운드",
    ],
    cta: "무료로 시작하기",
    highlight: false,
  },
  {
    name: "Pro",
    nameKo: "프로",
    description: "본격적인 성장을 위한 플랜",
    monthlyPrice: 9900,
    yearlyPrice: 7900,
    features: [
      "전체 트랙 무제한",
      "AI 튜터 무제한",
      "일일 챌린지 무제한",
      "코딩 RPG",
      "인증서 발급",
      "프로젝트 갤러리",
      "우선 지원",
    ],
    cta: "Pro 시작하기",
    highlight: true,
  },
  {
    name: "Team",
    nameKo: "팀",
    description: "팀과 함께 성장하세요",
    monthlyPrice: 29900,
    yearlyPrice: 23900,
    features: [
      "Pro 모든 기능",
      "팀 대시보드",
      "진도 관리",
      "맞춤 학습 경로",
      "API 접근",
    ],
    cta: "팀 플랜 시작",
    highlight: false,
    seats: "5인",
  },
];

const faqs = [
  {
    q: "무료 플랜으로 뭘 할 수 있나요?",
    a: "무료 플랜에서는 첫 번째 트랙 전체와 각 트랙의 첫 모듈을 학습할 수 있습니다. 일일 챌린지 1문제, AI 튜터 5회 사용, 그리고 플레이그라운드를 이용할 수 있습니다.",
  },
  {
    q: "Pro 플랜은 언제든 취소할 수 있나요?",
    a: "네, Pro 플랜은 언제든 취소할 수 있습니다. 취소 후에도 결제 기간이 끝날 때까지 Pro 기능을 이용할 수 있습니다.",
  },
  {
    q: "팀 플랜에 인원을 추가할 수 있나요?",
    a: "네, 팀 플랜은 기본 5인이며, 추가 인원당 월 ₩5,900에 추가할 수 있습니다. 팀 대시보드에서 간편하게 관리할 수 있습니다.",
  },
  {
    q: "환불 정책은 어떻게 되나요?",
    a: "결제 후 7일 이내에 요청하시면 전액 환불해드립니다. 연간 플랜은 30일 이내 환불 가능합니다.",
  },
];

function formatPrice(price: number) {
  return price === 0 ? "₩0" : `₩${price.toLocaleString("ko-KR")}`;
}

export default function PricingPage() {
  const [isYearly, setIsYearly] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-space-dark">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet/30 bg-violet/10 px-4 py-1.5 text-sm text-violet">
            <Sparkles className="size-4" />
            요금제
          </div>
          <h1 className="text-3xl font-bold text-white sm:text-5xl">
            당신에게 맞는 플랜을 선택하세요
          </h1>
          <p className="mt-4 text-gray-400">
            숨겨진 비용 없이, 필요한 만큼만 사용하세요
          </p>
        </div>

        {/* Toggle */}
        <div className="mt-10 flex items-center justify-center gap-3">
          <span
            className={cn(
              "text-sm",
              !isYearly ? "text-white" : "text-gray-500",
            )}
          >
            월간
          </span>
          <button
            onClick={() => setIsYearly(!isYearly)}
            className={cn(
              "relative h-7 w-12 rounded-full transition-colors",
              isYearly ? "bg-violet" : "bg-space-light",
            )}
          >
            <div
              className={cn(
                "absolute top-0.5 size-6 rounded-full bg-white transition-transform",
                isYearly ? "translate-x-5.5" : "translate-x-0.5",
              )}
            />
          </button>
          <span
            className={cn("text-sm", isYearly ? "text-white" : "text-gray-500")}
          >
            연간{" "}
            <span className="rounded-full bg-emerald/10 px-2 py-0.5 text-xs text-emerald">
              2개월 무료
            </span>
          </span>
        </div>

        {/* Plans */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {plans.map((plan) => {
            const price = isYearly ? plan.yearlyPrice : plan.monthlyPrice;
            return (
              <div
                key={plan.name}
                className={cn(
                  "relative rounded-2xl border p-8",
                  plan.highlight
                    ? "border-violet bg-gradient-to-b from-violet/10 to-transparent shadow-[0_0_40px_rgba(124,58,237,0.15)]"
                    : "border-violet/20 bg-space-light/50",
                )}
              >
                {plan.highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-violet px-4 py-1 text-xs font-medium text-white">
                    가장 인기 있는
                  </div>
                )}
                <h3 className="text-lg font-semibold text-white">
                  {plan.name}{" "}
                  <span className="text-sm font-normal text-gray-400">
                    ({plan.nameKo})
                  </span>
                </h3>
                <p className="mt-1 text-sm text-gray-400">{plan.description}</p>
                <div className="mt-4">
                  <span className="text-4xl font-bold text-white">
                    {formatPrice(price)}
                  </span>
                  {price > 0 && (
                    <span className="text-gray-400">
                      /월{plan.seats ? ` (${plan.seats})` : ""}
                    </span>
                  )}
                </div>
                {isYearly && price > 0 && (
                  <p className="mt-1 text-xs text-gray-500">
                    연 {formatPrice(price * 12)} 결제
                  </p>
                )}
                {isYearly && plan.monthlyPrice > 0 && (
                  <p className="mt-0.5 text-xs text-emerald">
                    월 ₩
                    {(plan.monthlyPrice - plan.yearlyPrice).toLocaleString()}{" "}
                    절약
                  </p>
                )}
                <ul className="mt-6 space-y-3">
                  {plan.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-center gap-2 text-sm text-gray-300"
                    >
                      <Check className="size-4 shrink-0 text-cyan" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link href="/signup" className="mt-8 block">
                  <Button
                    className={cn(
                      "w-full",
                      plan.highlight
                        ? "bg-violet hover:bg-violet/80"
                        : "bg-space-dark hover:bg-space-light",
                    )}
                  >
                    {plan.cta}
                  </Button>
                </Link>
              </div>
            );
          })}
        </div>

        {/* FAQ */}
        <div className="mt-20">
          <h2 className="mb-8 text-center text-2xl font-bold text-white">
            자주 묻는 질문
          </h2>
          <div className="mx-auto max-w-2xl space-y-3">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-violet/20 bg-space-light/50"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="flex w-full items-center justify-between p-4 text-left text-sm font-medium text-white"
                >
                  {faq.q}
                  <ChevronDown
                    className={cn(
                      "size-4 shrink-0 text-gray-400 transition-transform",
                      openFaq === idx && "rotate-180",
                    )}
                  />
                </button>
                {openFaq === idx && (
                  <div className="border-t border-violet/10 px-4 pb-4 pt-2 text-sm leading-relaxed text-gray-400">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
