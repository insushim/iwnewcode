import Link from "next/link";
import { Logo } from "@/components/shared/logo";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative flex min-h-screen items-center justify-center bg-space-dark p-4">
      {/* CSS-only starfield */}
      <style>{`
        .auth-stars, .auth-stars2 {
          position: absolute;
          inset: 0;
          pointer-events: none;
        }
        .auth-stars {
          background-image:
            radial-gradient(1px 1px at 20px 30px, white, transparent),
            radial-gradient(1px 1px at 40px 70px, white, transparent),
            radial-gradient(1px 1px at 50px 160px, white, transparent),
            radial-gradient(1px 1px at 90px 40px, white, transparent),
            radial-gradient(1px 1px at 130px 80px, white, transparent),
            radial-gradient(1px 1px at 160px 120px, white, transparent),
            radial-gradient(1px 1px at 200px 50px, white, transparent),
            radial-gradient(1px 1px at 250px 180px, white, transparent),
            radial-gradient(1px 1px at 300px 20px, white, transparent),
            radial-gradient(1px 1px at 350px 100px, white, transparent),
            radial-gradient(1px 1px at 400px 60px, white, transparent),
            radial-gradient(1px 1px at 450px 150px, white, transparent);
          background-size: 500px 200px;
          animation: auth-stars-move 80s linear infinite;
          opacity: 0.6;
        }
        .auth-stars2 {
          background-image:
            radial-gradient(1.5px 1.5px at 100px 50px, rgba(124,58,237,0.8), transparent),
            radial-gradient(1.5px 1.5px at 200px 150px, rgba(6,182,212,0.8), transparent),
            radial-gradient(1.5px 1.5px at 350px 80px, rgba(124,58,237,0.6), transparent),
            radial-gradient(1.5px 1.5px at 450px 200px, rgba(6,182,212,0.6), transparent);
          background-size: 500px 250px;
          animation: auth-stars-move 120s linear infinite;
          opacity: 0.5;
        }
        @keyframes auth-stars-move {
          from { transform: translateY(0); }
          to { transform: translateY(-200px); }
        }
      `}</style>
      <div className="auth-stars" />
      <div className="auth-stars2" />

      {/* Glow background */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 size-[500px] rounded-full bg-violet/5 blur-[120px]" />

      <div className="relative z-10 flex w-full max-w-md flex-col items-center gap-8">
        <Link href="/">
          <Logo size="lg" />
        </Link>
        {children}
      </div>
    </div>
  );
}
