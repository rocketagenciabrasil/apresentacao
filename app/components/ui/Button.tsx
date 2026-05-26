"use client";

import { ArrowRight } from "lucide-react";
import type { AnchorHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg";

type ButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  withArrow?: boolean;
};

const baseStyles =
  "group relative inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] whitespace-nowrap";

const sizeStyles: Record<Size, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-6 text-sm",
  lg: "h-14 px-8 text-base",
};

const variantStyles: Record<Variant, string> = {
  primary:
    "bg-gradient-to-br from-accent-primary to-accent-deep text-white shadow-[0_0_0_1px_rgba(139,92,246,0.4),0_0_40px_-12px_rgba(139,92,246,0.5)] hover:shadow-[0_0_0_1px_rgba(139,92,246,0.6),0_0_60px_-8px_rgba(139,92,246,0.7)] hover:brightness-110",
  secondary:
    "border border-border-default bg-white/[0.02] text-text-primary backdrop-blur-sm hover:bg-white/[0.05] hover:border-border-strong",
  ghost:
    "text-text-secondary hover:text-text-primary px-2",
};

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  withArrow = false,
  ...props
}: ButtonProps) {
  return (
    <a
      className={cn(baseStyles, sizeStyles[size], variantStyles[variant], className)}
      {...props}
    >
      <span className="relative z-10">{children}</span>
      {withArrow && (
        <ArrowRight
          aria-hidden
          className="relative z-10 h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5"
        />
      )}
    </a>
  );
}
