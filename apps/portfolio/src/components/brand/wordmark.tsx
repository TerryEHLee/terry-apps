import { cn } from "@/lib/utils";

const sizeClasses = {
  sm: "text-lg",
  md: "text-2xl",
  lg: "text-4xl",
  xl: "text-6xl",
} as const;

export function Wordmark({
  size = "md",
  className,
}: {
  size?: keyof typeof sizeClasses;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-baseline font-sans font-bold tracking-tight select-none",
        sizeClasses[size],
        className,
      )}
      aria-label="terry."
    >
      terry
      <span className="text-brand">.</span>
    </span>
  );
}
