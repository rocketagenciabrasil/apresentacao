import Image from "next/image";
import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  showWordmark?: boolean;
  iconSize?: number;
};

export function Logo({ className, showWordmark = true, iconSize = 28 }: LogoProps) {
  const wordmarkHeight = Math.round(iconSize * 0.62);

  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <Image
        src="/logo-icon.png"
        alt="Rocket"
        width={iconSize}
        height={Math.round(iconSize * 1.35)}
        priority
        className="h-auto w-auto select-none"
        style={{ width: "auto", height: `${Math.round(iconSize * 1.05)}px` }}
      />
      {showWordmark && (
        <Image
          src="/logo-wordmark.png"
          alt="Rocket Agência"
          width={500}
          height={108}
          priority
          className="select-none invert brightness-[1.15]"
          style={{ width: "auto", height: `${wordmarkHeight}px` }}
        />
      )}
    </div>
  );
}
