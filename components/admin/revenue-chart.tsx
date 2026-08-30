type RevenueDay = {
  dateKey: string;
  label: string;
  fullLabel: string;
  revenue: number;
  bookings: number;
  cancelled: number;
};

type RevenueChartProps = {
  days: RevenueDay[];
};

function formatPrice(value: number) {
  return new Intl.NumberFormat(
    "fa-IR",
  ).format(value);
}

export function RevenueChart({
  days,
}: RevenueChartProps) {
  const maxRevenue = Math.max(
    ...days.map(
      (day) => day.revenue,
    ),
    1,
  );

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
            LAST 7 DAYS
          </span>

          <h2 className="mt-1 truncate text-lg font-bold tracking-[-0.03em] sm:text-xl">
            درآمد ۷ روز اخیر
          </h2>

          <p className="mt-1.5 max-w-[280px] text-[9px] leading-5 text-black/30 sm:text-[10px]">
            عملکرد روزانه درآمد و تعداد نوبت‌ها
          </p>
        </div>

        <div className="hidden shrink-0 rounded-full bg-[#f3f0ea] px-3 py-1.5 text-[8px] text-black/30 sm:block">
          درآمد
        </div>
      </div>

      <div className="mt-7 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <div
          className="
            flex h-[220px]
            min-w-[520px]
            items-end
            gap-2
            sm:h-[250px]
            sm:min-w-0
            sm:gap-3
          "
        >
          {days.map((day) => {
            const height =
              day.revenue === 0
                ? 2
                : Math.max(
                    5,
                    Math.round(
                      (day.revenue /
                        maxRevenue) *
                        100,
                    ),
                  );

            return (
              <div
                key={day.dateKey}
                className="group flex h-full min-w-0 flex-1 flex-col items-center justify-end"
              >
                <div className="relative flex h-[175px] w-full max-w-[42px] items-end sm:h-[200px] sm:max-w-[48px]">
                  <div className="absolute inset-x-0 bottom-0 h-full rounded-t-[12px] bg-[#f3f0ea]" />

                  <div
                    className="
                      relative z-10 w-full
                      rounded-t-[12px]
                      bg-[#0a0a0c]
                      transition-all
                      duration-500
                      ease-out
                      group-hover:bg-[#c7a56b]
                    "
                    style={{
                      height: `${height}%`,
                    }}
                  />

                  {day.revenue > 0 && (
                    <div
                      className="
                        pointer-events-none
                        absolute bottom-full left-1/2 z-20
                        mb-2
                        -translate-x-1/2
                        whitespace-nowrap
                        rounded-lg
                        bg-black
                        px-2.5 py-1.5
                        text-[7px]
                        text-white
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

                <span className="mt-0.5 text-[7px] font-medium text-black/25 sm:text-[8px]">
                  {day.bookings} نوبت
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between gap-4 border-t border-black/[0.06] pt-4">
        <span className="truncate text-[8px] text-black/25">
          ستون بلندتر = درآمد بیشتر
        </span>

        <span className="shrink-0 text-[8px] text-black/25">
          تعداد نوبت زیر هر روز
        </span>
      </div>
    </section>
  );
}