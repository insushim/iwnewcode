import { cn } from "@/lib/utils";

interface LoadingSpinnerProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  label?: string;
}

export function LoadingSpinner({
  className,
  size = "md",
  label,
}: LoadingSpinnerProps) {
  const sizes = { sm: "h-5 w-5", md: "h-8 w-8", lg: "h-12 w-12" };

  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-3",
        className,
      )}
    >
      <div className="relative">
        <div
          className={cn(
            "animate-spin rounded-full border-2 border-violet-500/20 border-t-violet-500",
            sizes[size],
          )}
        />
        <div
          className={cn(
            "absolute inset-0 animate-spin rounded-full border-2 border-transparent border-b-cyan-400",
            sizes[size],
          )}
          style={{ animationDirection: "reverse", animationDuration: "1.5s" }}
        />
      </div>
      {label && (
        <p className="text-sm text-muted-foreground animate-pulse">{label}</p>
      )}
    </div>
  );
}
