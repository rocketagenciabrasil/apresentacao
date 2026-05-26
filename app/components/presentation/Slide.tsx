import { type ReactNode } from "react";
import { cn } from "@/lib/utils";

type SlideProps = {
  id: string;
  index: number;
  children: ReactNode;
  className?: string;
  innerClassName?: string;
};

export function Slide({ id, index, children, className, innerClassName }: SlideProps) {
  return (
    <section
      id={id}
      data-slide-index={index}
      className={cn(
        "relative flex h-screen w-full items-center justify-center overflow-hidden",
        className,
      )}
    >
      <div
        className={cn(
          "relative z-10 mx-auto flex w-full max-w-7xl flex-col px-6 py-16 lg:px-12 lg:py-20 xl:px-20",
          innerClassName,
        )}
      >
        {children}
      </div>
    </section>
  );
}
