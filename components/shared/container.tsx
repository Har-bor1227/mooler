import type { HTMLAttributes, PropsWithChildren } from "react";
import { cn } from "@/lib/utils";

type ContainerProps = PropsWithChildren<HTMLAttributes<HTMLDivElement>>;

export function Container({
  children,
  className,
  ...props
}: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-[calc(100%-2rem)] max-w-[1280px]",
        "sm:w-[calc(100%-3rem)]",
        "lg:w-[calc(100%-4rem)]",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}