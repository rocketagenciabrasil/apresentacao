import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type CardProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
  hover?: boolean;
  glow?: boolean;
  gradient?: boolean;
};

export function Card({
  children,
  className,
  hover = true,
  glow = false,
  gradient = false,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        "relative rounded-2xl border border-border-subtle bg-bg-card transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
        hover && "hover:border-border-default hover:-translate-y-1",
        glow && "glow-purple",
        gradient && "gradient-border",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
