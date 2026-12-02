import { cn } from "@/lib/utils";

type BadgeProps = {
  children: React.ReactNode;
  variant?: "accent" | "outline" | "soft";
  className?: string;
};

export function Badge({ children, variant = "accent", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium tracking-wide",
        variant === "accent" && "bg-accent text-background",
        variant === "outline" && "border border-border text-foreground-muted",
        variant === "soft" && "bg-accent-soft text-accent",
        className,
      )}
    >
      {children}
    </span>
  );
}
