import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type EyebrowProps = {
  children: ReactNode;
  className?: string;
  centered?: boolean;
  withDot?: boolean;
};

export function Eyebrow({
  children,
  className,
  centered = false,
  withDot = false,
}: EyebrowProps) {
  return (
    <div
      className={cn(
        "flex items-center gap-3 text-eyebrow uppercase text-text-tertiary",
        centered && "justify-center",
        className,
      )}
    >
      {centered && !withDot && <span className="h-px w-8 bg-border-default" />}
      {withDot && (
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-pulse-dot rounded-full bg-accent-primary opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-primary" />
        </span>
      )}
      <span className="font-medium">{children}</span>
      {centered && <span className="h-px w-8 bg-border-default" />}
    </div>
  );
}
