import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
}

const sizeConfig = {
  sm: "text-lg",
  md: "text-xl",
  lg: "text-3xl",
};

export function Logo({ className, size = "md" }: LogoProps) {
  return (
    <div className={cn("flex items-center gap-1.5", className)}>
      <span
        className={cn("font-bold tracking-tight font-mono", sizeConfig[size])}
      >
        <span className="bg-gradient-to-r from-violet to-cyan bg-clip-text text-transparent">
          CodeVerse
        </span>
      </span>
      <span
        className={cn(
          size === "lg" ? "text-2xl" : size === "md" ? "text-lg" : "text-base",
        )}
      >
        🚀
      </span>
    </div>
  );
}
