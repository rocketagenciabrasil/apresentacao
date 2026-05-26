import { cn } from "@/lib/utils";

type GlowOrbProps = {
  className?: string;
  size?: number;
  opacity?: number;
  blur?: number;
  color?: string;
};

export function GlowOrb({
  className,
  size = 600,
  opacity = 0.4,
  blur = 120,
  color = "var(--accent-primary)",
}: GlowOrbProps) {
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute rounded-full", className)}
      style={{
        width: `${size}px`,
        height: `${size}px`,
        background: `radial-gradient(circle, ${color} 0%, transparent 70%)`,
        filter: `blur(${blur}px)`,
        opacity,
      }}
    />
  );
}
