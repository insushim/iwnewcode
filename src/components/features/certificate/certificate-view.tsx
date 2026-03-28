"use client";

interface CertificateViewProps {
  userName: string;
  trackName: string;
  date: string;
  certificateNumber: string;
}

export function CertificateView({
  userName,
  trackName,
  date,
  certificateNumber,
}: CertificateViewProps) {
  return (
    <svg
      id="certificate-svg"
      viewBox="0 0 800 560"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full"
    >
      <defs>
        <linearGradient id="bg-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0F0F23" />
          <stop offset="50%" stopColor="#1a1a3e" />
          <stop offset="100%" stopColor="#0F0F23" />
        </linearGradient>
        <linearGradient id="border-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#7C3AED" />
          <stop offset="50%" stopColor="#06B6D4" />
          <stop offset="100%" stopColor="#7C3AED" />
        </linearGradient>
        <linearGradient id="title-grad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#7C3AED" />
          <stop offset="100%" stopColor="#06B6D4" />
        </linearGradient>
      </defs>

      {/* Background */}
      <rect width="800" height="560" fill="url(#bg-grad)" rx="16" />

      {/* Border */}
      <rect
        x="12"
        y="12"
        width="776"
        height="536"
        rx="12"
        fill="none"
        stroke="url(#border-grad)"
        strokeWidth="2"
      />
      <rect
        x="24"
        y="24"
        width="752"
        height="512"
        rx="8"
        fill="none"
        stroke="url(#border-grad)"
        strokeWidth="0.5"
        opacity="0.5"
      />

      {/* Stars decoration */}
      {Array.from({ length: 20 }).map((_, i) => (
        <circle
          key={i}
          cx={40 + ((i * 37) % 720)}
          cy={40 + ((i * 23) % 480)}
          r={1 + (i % 3)}
          fill="white"
          opacity={0.1 + (i % 5) * 0.05}
        />
      ))}

      {/* Logo area */}
      <text
        x="400"
        y="80"
        textAnchor="middle"
        fill="url(#title-grad)"
        fontSize="16"
        fontWeight="bold"
        fontFamily="monospace"
      >
        CODEVERSE
      </text>
      <text
        x="400"
        y="100"
        textAnchor="middle"
        fill="#6b7280"
        fontSize="10"
        fontFamily="sans-serif"
      >
        코드의 세계를 여행하다
      </text>

      {/* Certificate title */}
      <text
        x="400"
        y="155"
        textAnchor="middle"
        fill="url(#title-grad)"
        fontSize="32"
        fontWeight="bold"
        fontFamily="sans-serif"
      >
        수료증
      </text>
      <text
        x="400"
        y="180"
        textAnchor="middle"
        fill="#9ca3af"
        fontSize="12"
        fontFamily="sans-serif"
      >
        CERTIFICATE OF COMPLETION
      </text>

      {/* Decorative line */}
      <line
        x1="200"
        y1="200"
        x2="600"
        y2="200"
        stroke="url(#border-grad)"
        strokeWidth="1"
        opacity="0.5"
      />

      {/* User name */}
      <text
        x="400"
        y="250"
        textAnchor="middle"
        fill="white"
        fontSize="28"
        fontWeight="bold"
        fontFamily="sans-serif"
      >
        {userName}
      </text>

      {/* Description */}
      <text
        x="400"
        y="290"
        textAnchor="middle"
        fill="#9ca3af"
        fontSize="14"
        fontFamily="sans-serif"
      >
        위 수료자는 CodeVerse 학습 플랫폼에서
      </text>

      {/* Track name */}
      <text
        x="400"
        y="330"
        textAnchor="middle"
        fill="#06B6D4"
        fontSize="22"
        fontWeight="bold"
        fontFamily="sans-serif"
      >
        {trackName}
      </text>

      {/* Completion text */}
      <text
        x="400"
        y="365"
        textAnchor="middle"
        fill="#9ca3af"
        fontSize="14"
        fontFamily="sans-serif"
      >
        과정을 성공적으로 수료하였음을 증명합니다.
      </text>

      {/* Decorative line */}
      <line
        x1="200"
        y1="395"
        x2="600"
        y2="395"
        stroke="url(#border-grad)"
        strokeWidth="1"
        opacity="0.5"
      />

      {/* Date */}
      <text
        x="250"
        y="440"
        textAnchor="middle"
        fill="#6b7280"
        fontSize="11"
        fontFamily="sans-serif"
      >
        발급일
      </text>
      <text
        x="250"
        y="460"
        textAnchor="middle"
        fill="white"
        fontSize="14"
        fontFamily="sans-serif"
      >
        {date}
      </text>

      {/* Certificate number */}
      <text
        x="550"
        y="440"
        textAnchor="middle"
        fill="#6b7280"
        fontSize="11"
        fontFamily="sans-serif"
      >
        인증번호
      </text>
      <text
        x="550"
        y="460"
        textAnchor="middle"
        fill="white"
        fontSize="12"
        fontFamily="monospace"
      >
        {certificateNumber}
      </text>

      {/* Signature area */}
      <text
        x="400"
        y="510"
        textAnchor="middle"
        fill="#7C3AED"
        fontSize="18"
        fontFamily="cursive"
      >
        CodeVerse
      </text>
      <line
        x1="320"
        y1="520"
        x2="480"
        y2="520"
        stroke="#7C3AED"
        strokeWidth="0.5"
        opacity="0.5"
      />
      <text
        x="400"
        y="540"
        textAnchor="middle"
        fill="#6b7280"
        fontSize="10"
        fontFamily="sans-serif"
      >
        CodeVerse Education Platform
      </text>
    </svg>
  );
}
