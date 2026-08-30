import Link from "next/link";

type Props = {
  current: "7d" | "30d" | "month";
};

const periods = [
  {
    value: "7d",
    label: "۷ روز اخیر",
  },
  {
    value: "30d",
    label: "۳۰ روز اخیر",
  },
  {
    value: "month",
    label: "این ماه",
  },
] as const;

export function FinancePeriodTabs({
  current,
}: Props) {
  return (
    <div
      className="
        flex
        overflow-x-auto
        rounded-full
        border border-black/[0.07]
        bg-white
        p-1
        [scrollbar-width:none]
        [&::-webkit-scrollbar]:hidden
      "
    >
      {periods.map((period) => {
        const active =
          period.value === current;

        return (
          <Link
            key={period.value}
            href={`/admin/financial?period=${period.value}`}
            className={`
              flex
              min-h-10
              shrink-0
              items-center
              justify-center
              rounded-full
              px-4
              text-[10px]
              font-medium
              transition-all
              duration-300
              ${
                active
                  ? "bg-black text-white shadow-sm"
                  : "text-black/40 hover:bg-black/[0.04] hover:text-black"
              }
            `}
          >
            {period.label}
          </Link>
        );
      })}
    </div>
  );
}