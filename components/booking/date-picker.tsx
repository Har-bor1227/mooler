"use client";

import { format } from "date-fns-jalali";
import { CalendarDays } from "lucide-react";

type BookingDay = {
  dateKey: string;
  weekday: string;
};

type DatePickerProps = {
  days: BookingDay[];
  selectedDate: string;
  onSelect: (date: string) => void;
};

const weekdayLabels: Record<
  string,
  string
> = {
  SATURDAY: "شنبه",
  SUNDAY: "یکشنبه",
  MONDAY: "دوشنبه",
  TUESDAY: "سه‌شنبه",
  WEDNESDAY: "چهارشنبه",
  THURSDAY: "پنجشنبه",
  FRIDAY: "جمعه",
};

function getDayNumber(dateKey: string) {
  const [year, month, day] = dateKey
    .split("-")
    .map(Number);

  return format(
    new Date(
      Date.UTC(
        year,
        month - 1,
        day,
        12,
        0,
        0,
      ),
    ),
    "d",
  );
}

function getMonthName(dateKey: string) {
  const [year, month, day] = dateKey
    .split("-")
    .map(Number);

  return format(
    new Date(
      Date.UTC(
        year,
        month - 1,
        day,
        12,
        0,
        0,
      ),
    ),
    "MMMM",
  );
}

export function DatePicker({
  days,
  selectedDate,
  onSelect,
}: DatePickerProps) {
  return (
    <section className="overflow-hidden rounded-[1.75rem] bg-white shadow-[0_15px_60px_rgba(0,0,0,0.045)]">
      <div className="px-4 pt-5 sm:px-6 sm:pt-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="flex items-center gap-1.5 text-[9px] font-medium tracking-[0.06em] text-black/30">
              <CalendarDays size={12} />
              NEXT 7 DAYS
            </span>

            <h2 className="mt-1 text-xl font-bold tracking-[-0.03em]">
              روز موردنظر
            </h2>
          </div>

          <span className="mt-1 text-[9px] text-black/25">
            انتخاب روز
          </span>
        </div>
      </div>

      {/* Mobile / tablet horizontal rail */}
      <div
        className="
          mt-5
          flex snap-x snap-mandatory
          gap-2 overflow-x-auto
          px-4 pb-5
          [scrollbar-width:none]
          [&::-webkit-scrollbar]:hidden
          sm:px-6
        "
      >
        {days.map((day) => {
          const selected =
            day.dateKey === selectedDate;

          return (
            <button
              key={day.dateKey}
              type="button"
              onClick={() =>
                onSelect(day.dateKey)
              }
              className={`
                group relative
                min-w-[78px]
                snap-start
                rounded-[1.25rem]
                border px-3 py-4
                text-center
                transition-all duration-300
                active:scale-[0.97]
                sm:min-w-[88px]
                ${
                  selected
                    ? "border-black bg-black text-white shadow-[0_12px_30px_rgba(0,0,0,0.15)]"
                    : "border-black/[0.07] bg-[#faf9f6] text-black"
                }
              `}
            >
              <span
                className={`
                  block text-[9px]
                  ${
                    selected
                      ? "text-white/45"
                      : "text-black/30"
                  }
                `}
              >
                {weekdayLabels[
                  day.weekday
                ] ?? day.weekday}
              </span>

              <span className="mt-1 block text-2xl font-bold leading-none tracking-[-0.05em]">
                {getDayNumber(
                  day.dateKey,
                )}
              </span>

              <span
                className={`
                  mt-2 block text-[8px]
                  ${
                    selected
                      ? "text-white/30"
                      : "text-black/25"
                  }
                `}
              >
                {getMonthName(
                  day.dateKey,
                )}
              </span>

              {selected && (
                <span className="absolute bottom-1.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[#dec79f]" />
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
}