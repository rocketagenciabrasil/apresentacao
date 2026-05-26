import { cn } from "@/lib/utils";

type GridBackgroundProps = {
  className?: string;
  fade?: "radial" | "top" | "none";
};

export function GridBackground({ className, fade = "radial" }: GridBackgroundProps) {
  const maskStyles: Record<string, string> = {
    radial:
      "radial-gradient(ellipse 80% 60% at 50% 40%, black 30%, transparent 100%)",
    top: "linear-gradient(180deg, black 0%, black 60%, transparent 100%)",
    none: "",
  };

  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
      style={{
        maskImage: fade !== "none" ? maskStyles[fade] : undefined,
        WebkitMaskImage: fade !== "none" ? maskStyles[fade] : undefined,
      }}
    >
      <svg
        className="absolute inset-0 h-full w-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="grid-pattern"
            width="80"
            height="80"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 80 0 L 0 0 0 80"
              fill="none"
              stroke="rgba(255,255,255,0.04)"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid-pattern)" />
      </svg>
    </div>
  );
}
