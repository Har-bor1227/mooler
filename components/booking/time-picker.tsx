"use client";

import {
  Clock3,
  LoaderCircle,
} from "lucide-react";

import type { BookingSlot } from "@/lib/booking/availability";

type TimePickerProps = {
  slots: BookingSlot[];
  selectedSlot: BookingSlot | null;
  loading: boolean;
  onSelect: (slot: BookingSlot) => void;
};

export function TimePicker({
  slots,
  selectedSlot,
  loading,
  onSelect,
}: TimePickerProps) {
  return (
    <section className="overflow-hidden rounded-[1.75rem] bg-[#0a0a0c] text-white shadow-[0_20px_70px_rgba(0,0,0,0.13)]">
      <div className="px-4 pt-5 sm:px-6 sm:pt-6">
        <div className="flex items-start justify-between">
          <div>
            <span className="text-[9px] font-medium tracking-[0.08em] text-white/30">
              AVAILABLE TIMES
            </span>

            <h2 className="mt-1 text-xl font-bold tracking-[-0.03em]">
              ساعت نوبت
            </h2>
          </div>

          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/[0.07] text-[#dec79f]">
            <Clock3 size={15} />
          </div>
        </div>
      </div>

      <div className="px-4 pb-5 pt-5 sm:px-6 sm:pb-6">
        {loading ? (
          <div className="flex min-h-[210px] items-center justify-center">
            <div className="text-center">
              <LoaderCircle
                size={23}
                className="mx-auto animate-spin text-white/35"
              />

              <p className="mt-3 text-xs text-white/35">
                در حال دریافت زمان‌های آزاد...
              </p>
            </div>
          </div>
        ) : slots.length === 0 ? (
          <div className="flex min-h-[210px] items-center justify-center rounded-[1.4rem] border border-white/[0.07] bg-white/[0.025] px-5 text-center">
            <div>
              <p className="text-sm font-medium text-white/65">
                برای این روز زمانی آزاد نیست.
              </p>

              <p className="mt-2 text-xs leading-6 text-white/30">
                روز دیگری را انتخاب کن.
              </p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {slots.map((slot) => {
              const selected =
                selectedSlot?.slotKey ===
                slot.slotKey;

              return (
                <button
                  key={slot.slotKey}
                  type="button"
                  onClick={() =>
                    onSelect(slot)
                  }
                  className={`
                    min-h-[52px]
                    rounded-[0.95rem]
                    border
                    text-sm font-medium
                    transition-all duration-300
                    active:scale-[0.97]
                    ${
                      selected
                        ? "border-white bg-white text-black shadow-[0_8px_25px_rgba(255,255,255,0.08)]"
                        : "border-white/[0.08] bg-white/[0.035] text-white/65 hover:bg-white/[0.075]"
                    }
                  `}
                >
                  {slot.startTime}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}