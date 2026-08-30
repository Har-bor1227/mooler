import type { ReactNode } from "react";

type StatCardProps = {
  title: string;
  value: string;
  description?: string;
  icon: ReactNode;
  dark?: boolean;
};

export function StatCard({
  title,
  value,
  description,
  icon,
  dark = false,
}: StatCardProps) {
  return (
    <article
      className={`
        rounded-[1.5rem]
        p-5
        ${
          dark
            ? "bg-[#0a0a0c] text-white"
            : "bg-white text-black shadow-[0_12px_40px_rgba(0,0,0,0.035)]"
        }
      `}
    >
      <div className="flex items-start justify-between gap-4">
        <div
          className={`
            flex h-10 w-10 items-center justify-center
            rounded-xl
            ${
              dark
                ? "bg-white/[0.07] text-[#dec79f]"
                : "bg-black/[0.05] text-black"
            }
          `}
        >
          {icon}
        </div>

        {description && (
          <span
            className={`
              text-[9px]
              ${
                dark
                  ? "text-white/25"
                  : "text-black/25"
              }
            `}
          >
            {description}
          </span>
        )}
      </div>

      <span
        className={`
          mt-7 block text-[10px]
          ${
            dark
              ? "text-white/35"
              : "text-black/35"
          }
        `}
      >
        {title}
      </span>

      <strong className="mt-1 block text-[clamp(1.65rem,5vw,2.4rem)] font-bold tracking-[-0.05em]">
        {value}
      </strong>
    </article>
  );
}