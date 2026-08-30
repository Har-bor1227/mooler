type RevenueDay = {
  dateKey: string;
  label: string;
  fullLabel: string;
  revenue: number;
  bookings: number;
  cancelled: number;
};

type FinancialChartProps = {
  days: RevenueDay[];
  maxRevenue: number;
};

function formatPrice(value: number) {
  return new Intl.NumberFormat(
    "fa-IR",
  ).format(value);
}

export function FinancialChart({
  days,
  maxRevenue,
}: FinancialChartProps) {
  const safeMax =
    maxRevenue > 0
      ? maxRevenue
      : 1;

  return (
    <section
      className="
        min-w-0 overflow-hidden
        rounded-[1.6rem]
        bg-white
        p-4
        shadow-[0_8px_30px_rgba(0,0,0,0.035)]
        sm:rounded-[1.75rem]
        sm:p-6
      "
    >
      <div className="flex min-w-0 items-start justify-between gap-4">
        <div className="min-w-0">
          <span className="block text-[8px] font-semibold tracking-[0.1em] text-black/25">
            REVENUE TREND
          </span>

          <h2 className="mt-1 truncate text-lg font-bold tracking-[-0.03em] sm:text-xl">
            روند درآمد
          </h2>

          <p className="mt-1.5 text-[9px] leading-5 text-black/30 sm:text-[10px]">
            نمودار درآمد روزانه در بازه انتخاب‌شده
          </p>
        </div>

        <span className="hidden shrink-0 rounded-full bg-[#f3f0ea] px-3 py-1.5 text-[8px] text-black/30 sm:block">
          درآمد / روز
        </span>
      </div>

      <div className="mt-7 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <div className="flex h-[245px] min-w-[560px] items-end gap-2 sm:min-w-0 sm:gap-3">
          {days.map((day) => {
            const percentage =
              day.revenue === 0
                ? 2
                : Math.max(
                    4,
                    Math.round(
                      (day.revenue /
                        safeMax) *
                        100,
                    ),
                  );

            return (
              <div
                key={day.dateKey}
                className="group flex h-full min-w-0 flex-1 flex-col items-center justify-end"
              >
                <div className="relative flex h-[185px] w-full max-w-[48px] items-end sm:h-[205px] sm:max-w-[54px]">
                  <div className="absolute inset-0 rounded-t-[12px] bg-[#f3f0ea]" />

                  <div
                    className="
                      relative z-10
                      w-full
                      rounded-t-[12px]
                      bg-black
                      transition-[height,background-color]
                      duration-500
                      ease-out
                      group-hover:bg-[#c7a56b]
                    "
                    style={{
                      height: `${percentage}%`,
                    }}
                  />

                  {day.revenue > 0 && (
                    <div
                      className="
                        pointer-events-none
                        absolute bottom-full left-1/2
                        z-20 mb-2
                        -translate-x-1/2
                        whitespace-nowrap
                        rounded-lg
                        bg-black
                        px-2.5 py-1.5
                        text-[7px] text-white
                        opacity-0
                        transition-opacity duration-200
                        group-hover:opacity-100
                      "
                    >
                      {formatPrice(
                        day.revenue,
                      )}{" "}
                      تومان
                    </div>
                  )}
                </div>

                <span className="mt-2 max-w-full truncate text-[7px] text-black/30 sm:text-[8px]">
                  {day.label}
                </span>

                <span className="mt-0.5 text-[7px] text-black/25">
                  {day.bookings} نوبت
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-black/[0.06] pt-4">
        <span className="text-[8px] text-black/25">
          برای دیدن جزئیات، روی ستون برو
        </span>

        <span className="text-[8px] text-black/25">
          بازه انتخاب‌شده
        </span>
      </div>
    </section>
  );
}