import type { HTMLAttributes, PropsWithChildren } from "react";
import { cn } from "@/lib/utils";

type GlassCardProps = PropsWithChildren<HTMLAttributes<HTMLDivElement>> & {
  strong?: boolean;
  dark?: boolean;
};

export function GlassCard({
  children,
  className,
  strong = false,
  dark = false,
  ...props
}: GlassCardProps) {
  return (
    <div
      className={cn(
        dark
          ? strong
            ? "glass-dark-strong"
            : "glass-dark"
          : strong
            ? "glass"
            : "glass-soft",
        "rounded-[1.5rem]",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}