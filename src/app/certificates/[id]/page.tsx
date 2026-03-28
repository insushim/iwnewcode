"use client";

import { use } from "react";
import { Download, Share2, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const MOCK_CERTS: Record<
  string,
  {
    userName: string;
    trackName: string;
    date: string;
    certificateNumber: string;
  }
> = {
  "CV-2026-0315-001": {
    userName: "코드 여행자",
    trackName: "웹 기초",
    date: "2026년 3월 15일",
    certificateNumber: "CV-2026-0315-001",
  },
  "CV-2026-0228-002": {
    userName: "코드 여행자",
    trackName: "파이썬 기초",
    date: "2026년 2월 28일",
    certificateNumber: "CV-2026-0228-002",
  },
};

const DEFAULT_CERT = {
  userName: "코드 여행자",
  trackName: "JavaScript 기초 마스터",
  date: "2026년 3월 15일",
  certificateNumber: "CV-2026-JS-001234",
};

export default function CertificatePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const cert = MOCK_CERTS[id] || DEFAULT_CERT;

  const handleDownload = () => {
    const svg = document.querySelector("#certificate-svg");
    if (!svg) return;
    const svgData = new XMLSerializer().serializeToString(svg);
    const blob = new Blob([svgData], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `codeverse-certificate-${cert.certificateNumber}.svg`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-space-dark p-4 text-white md:p-8">
      <div className="mx-auto max-w-3xl">
        <div className="mb-6 text-center">
          <Link
            href="/"
            className="mb-4 inline-flex items-center gap-2 text-violet"
          >
            <Rocket className="size-5" />
            <span className="text-lg font-bold">CodeVerse</span>
          </Link>
          <h1 className="mt-2 text-2xl font-bold">수료 인증서</h1>
        </div>

        {/* Certificate */}
        <div className="overflow-hidden rounded-2xl border-2 border-violet/30 shadow-[0_0_60px_rgba(124,58,237,0.15)]">
          <svg
            id="certificate-svg"
            viewBox="0 0 800 560"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full"
          >
            {/* Background */}
            <rect width="800" height="560" fill="#0F0F23" />

            {/* Gradient border effect */}
            <rect
              x="16"
              y="16"
              width="768"
              height="528"
              rx="16"
              fill="none"
              stroke="url(#borderGrad)"
              strokeWidth="2"
            />
            <rect
              x="24"
              y="24"
              width="752"
              height="512"
              rx="12"
              fill="none"
              stroke="url(#borderGrad2)"
              strokeWidth="1"
              opacity="0.5"
            />

            {/* Corner decorations */}
            <circle cx="40" cy="40" r="4" fill="#7C3AED" opacity="0.6" />
            <circle cx="760" cy="40" r="4" fill="#06B6D4" opacity="0.6" />
            <circle cx="40" cy="520" r="4" fill="#06B6D4" opacity="0.6" />
            <circle cx="760" cy="520" r="4" fill="#7C3AED" opacity="0.6" />

            {/* Logo area */}
            <text
              x="400"
              y="80"
              textAnchor="middle"
              fill="#7C3AED"
              fontSize="14"
              fontFamily="sans-serif"
              fontWeight="bold"
            >
              🚀 CODEVERSE
            </text>

            {/* Title */}
            <text
              x="400"
              y="140"
              textAnchor="middle"
              fill="white"
              fontSize="28"
              fontFamily="sans-serif"
              fontWeight="bold"
            >
              수료 인증서
            </text>
            <text
              x="400"
              y="165"
              textAnchor="middle"
              fill="white"
              fontSize="14"
              fontFamily="sans-serif"
              opacity="0.5"
            >
              Certificate of Completion
            </text>

            {/* Divider */}
            <line
              x1="200"
              y1="190"
              x2="600"
              y2="190"
              stroke="url(#borderGrad)"
              strokeWidth="1"
            />

            {/* Main text */}
            <text
              x="400"
              y="240"
              textAnchor="middle"
              fill="#9CA3AF"
              fontSize="14"
              fontFamily="sans-serif"
            >
              본 인증서는
            </text>
            <text
              x="400"
              y="285"
              textAnchor="middle"
              fill="white"
              fontSize="32"
              fontFamily="sans-serif"
              fontWeight="bold"
            >
              {cert.userName}
            </text>
            <text
              x="400"
              y="325"
              textAnchor="middle"
              fill="#9CA3AF"
              fontSize="14"
              fontFamily="sans-serif"
            >
              님이 CodeVerse
            </text>
            <text
              x="400"
              y="365"
              textAnchor="middle"
              fill="#06B6D4"
              fontSize="24"
              fontFamily="sans-serif"
              fontWeight="bold"
            >
              {cert.trackName}
            </text>
            <text
              x="400"
              y="405"
              textAnchor="middle"
              fill="#9CA3AF"
              fontSize="14"
              fontFamily="sans-serif"
            >
              과정을 성공적으로 완료하였음을 인증합니다.
            </text>

            {/* Date & Certificate Number */}
            <text
              x="400"
              y="460"
              textAnchor="middle"
              fill="#6B7280"
              fontSize="12"
              fontFamily="sans-serif"
            >
              발급일: {cert.date}
            </text>
            <text
              x="400"
              y="485"
              textAnchor="middle"
              fill="#6B7280"
              fontSize="11"
              fontFamily="sans-serif"
            >
              인증번호: {cert.certificateNumber}
            </text>

            {/* Bottom decoration */}
            <line
              x1="200"
              y1="510"
              x2="600"
              y2="510"
              stroke="url(#borderGrad)"
              strokeWidth="1"
              opacity="0.3"
            />
            <text
              x="400"
              y="535"
              textAnchor="middle"
              fill="#4B5563"
              fontSize="10"
              fontFamily="sans-serif"
            >
              verify.codeverse.kr/{cert.certificateNumber}
            </text>

            {/* Gradients */}
            <defs>
              <linearGradient id="borderGrad" x1="0" y1="0" x2="800" y2="560">
                <stop offset="0%" stopColor="#7C3AED" />
                <stop offset="50%" stopColor="#06B6D4" />
                <stop offset="100%" stopColor="#7C3AED" />
              </linearGradient>
              <linearGradient id="borderGrad2" x1="0" y1="0" x2="800" y2="0">
                <stop offset="0%" stopColor="#7C3AED" stopOpacity="0.3" />
                <stop offset="50%" stopColor="#06B6D4" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#7C3AED" stopOpacity="0.3" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Actions */}
        <div className="mt-6 flex justify-center gap-3">
          <Button
            onClick={() => navigator.clipboard.writeText(window.location.href)}
            variant="outline"
          >
            <Share2 className="mr-1 size-4" /> 공유하기
          </Button>
          <Button
            onClick={handleDownload}
            className="bg-violet hover:bg-violet/80"
          >
            <Download className="mr-1 size-4" /> PDF 다운로드
          </Button>
        </div>
      </div>
    </div>
  );
}
