import type { ReactNode } from "react";

type FinanceMetricProps = {
  title: string;
  value: string;
  caption?: string;
  icon: ReactNode;
  dark?: boolean;
  growth?: number;
};

export function FinanceMetric({
  title,
  value,
  caption,
  icon,
  dark = false,
  growth,
}: FinanceMetricProps) {
  const hasGrowth =
    typeof growth === "number" &&
    growth !== 0;

  const positive =
    typeof growth === "number" &&
    growth > 0;

  return (
    <article
      className={[
        "min-w-0 overflow-hidden rounded-[1.4rem] p-4",
        "sm:rounded-[1.5rem] sm:p-5",
        "transition-transform duration-300 hover:-translate-y-0.5",
        dark
          ? "bg-[#0a0a0c] text-white"
          : "bg-white text-[#0a0a0c] shadow-[0_8px_30px_rgba(0,0,0,0.035)]",
      ].join(" ")}
    >
      <div className="flex min-w-0 items-start justify-between gap-3">
        <div
          className={[
            "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl",
            "sm:h-10 sm:w-10",
            dark
              ? "bg-white/[0.06] text-[#dec79f]"
              : "bg-black/[0.045] text-black",
          ].join(" ")}
        >
          {icon}
        </div>

        {caption && (
          <span
            className={[
              "min-w-0 truncate text-[7px] font-medium tracking-[0.08em]",
              dark
                ? "text-white/25"
                : "text-black/25",
            ].join(" ")}
          >
            {caption}
          </span>
        )}
      </div>

      <div className="mt-6 min-w-0 sm:mt-7">
        <span
          className={[
            "block truncate text-[9px]",
            dark
              ? "text-white/35"
              : "text-black/30",
          ].join(" ")}
        >
          {title}
        </span>

        <div className="mt-1 flex min-w-0 flex-wrap items-baseline gap-x-1.5 gap-y-1">
          <strong
            className="
              min-w-0
              break-words
              text-[clamp(1.35rem,7vw,2.15rem)]
              font-bold
              leading-[1.05]
              tracking-[-0.055em]
            "
          >
            {value}
          </strong>

          {hasGrowth && (
            <span
              className={[
                "shrink-0 rounded-full px-2 py-1 text-[7px] font-medium",
                positive
                  ? "bg-emerald-50 text-emerald-700"
                  : "bg-red-50 text-red-700",
                dark &&
                  (positive
                    ? "bg-emerald-400/10 text-emerald-300"
                    : "bg-red-400/10 text-red-300"),
              ].join(" ")}
            >
              {positive ? "+" : ""}
              {growth}٪
            </span>
          )}
        </div>
      </div>
    </article>
  );
}