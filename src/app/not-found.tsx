import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#0F0F23] text-white">
      {/* Stars background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {Array.from({ length: 50 }).map((_, i) => (
          <div
            key={i}
            className="absolute h-1 w-1 rounded-full bg-white"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              opacity: Math.random() * 0.5 + 0.2,
              animation: `pulse ${2 + Math.random() * 3}s ease-in-out infinite`,
            }}
          />
        ))}
      </div>

      <div className="relative text-center">
        <p className="text-8xl font-bold text-violet-500">404</p>
        <h1 className="mt-4 text-2xl font-bold">우주 미아 발생!</h1>
        <p className="mt-2 text-gray-400">
          요청하신 페이지를 찾을 수 없습니다.
        </p>
        <p className="text-gray-500">이 우주 어딘가에는 있을지도 모르지만...</p>
        <Link
          href="/"
          className="mt-8 inline-block rounded-xl bg-violet-600 px-6 py-3 font-medium transition-colors hover:bg-violet-700"
        >
          홈으로 돌아가기
        </Link>
      </div>
    </div>
  );
}
