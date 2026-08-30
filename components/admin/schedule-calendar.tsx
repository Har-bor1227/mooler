"use client";

import {
  useMemo,
  useState,
  useTransition,
} from "react";

import {
  addBlockedDate,
  removeBlockedDate,
} from "@/app/admin/schedule/actions";

import { format } from "date-fns-jalali";

import {
  CalendarDays,
  Check,
  LoaderCircle,
  LockKeyhole,
  Trash2,
} from "lucide-react";

type BlockedDate = {
  id: number;
  date: string;
  reason: string | null;
};

type Props = {
  blockedDates: BlockedDate[];
  calendarDays: string[];
};

function formatDate(dateKey: string) {
  const [year, month, day] =
    dateKey.split("-").map(Number);

  return format(
    new Date(
      Date.UTC(
        year,
        month - 1,
        day,
        12,
      ),
    ),
    "d MMMM",
  );
}

function formatWeekday(
  dateKey: string,
) {
  const [year, month, day] =
    dateKey.split("-").map(Number);

  return format(
    new Date(
      Date.UTC(
        year,
        month - 1,
        day,
        12,
      ),
    ),
    "EEEE",
  );
}

export function ScheduleCalendar({
  blockedDates: initialBlocked,
  calendarDays,
}: Props) {
  const [
    blockedDates,
    setBlockedDates,
  ] = useState(initialBlocked);

  const [
    selectedDate,
    setSelectedDate,
  ] = useState<string | null>(
    null,
  );

  const [
    reason,
    setReason,
  ] = useState("");

  const [
    pending,
    startTransition,
  ] = useTransition();

  const blockedMap = useMemo(
    () =>
      new Map(
        blockedDates.map(
          (item) => [
            item.date,
            item,
          ],
        ),
      ),
    [blockedDates],
  );

  function toggleDate(
    dateKey: string,
  ) {
    const existing =
      blockedMap.get(dateKey);

    if (existing) {
      startTransition(async () => {
        const result =
          await removeBlockedDate(
            existing.id,
          );

        if (!result.ok) return;

        setBlockedDates(
          (current) =>
            current.filter(
              (item) =>
                item.id !==
                existing.id,
            ),
        );
      });

      return;
    }

    setSelectedDate(dateKey);
    setReason("");
  }

  function blockSelectedDate() {
    if (!selectedDate) {
      return;
    }

    startTransition(async () => {
      const result =
        await addBlockedDate({
          date: selectedDate,
          reason,
        });

      if (!result.ok) return;

      const optimisticId =
        Date.now();

      setBlockedDates(
        (current) => [
          ...current,
          {
            id: optimisticId,
            date: selectedDate,
            reason:
              reason.trim() || null,
          },
        ],
      );

      setSelectedDate(null);
      setReason("");
    });
  }

  return (
    <section className="rounded-[1.75rem] bg-white p-5 shadow-[0_12px_40px_rgba(0,0,0,0.035)] sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <span className="flex items-center gap-1.5 text-[9px] tracking-[0.08em] text-black/25">
            <CalendarDays size={12} />
            BLOCKED DAYS
          </span>

          <h2 className="mt-1 text-xl font-bold">
            روزهای بسته
          </h2>

          <p className="mt-2 text-xs leading-6 text-black/35">
            روزهایی که آرایشگاه کار نمی‌کند از اینجا ببند.
          </p>
        </div>

        <span className="rounded-full bg-black/[0.04] px-3 py-1.5 text-[9px] text-black/35">
          {blockedDates.length} روز
        </span>
      </div>

      <div className="mt-6 flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {calendarDays.map(
          (dateKey) => {
            const blocked =
              blockedMap.has(
                dateKey,
              );

            const selected =
              selectedDate ===
              dateKey;

            return (
              <button
                key={dateKey}
                type="button"
                disabled={pending}
                onClick={() =>
                  toggleDate(
                    dateKey,
                  )
                }
                className={`
                  relative min-w-[78px]
                  rounded-[1.15rem]
                  border px-3 py-3.5
                  text-center
                  transition-all duration-300
                  active:scale-[0.97]
                  ${
                    blocked
                      ? "border-black bg-black text-white"
                      : selected
                        ? "border-[#c7a56b] bg-[#c7a56b]/10"
                        : "border-black/[0.07] bg-[#faf9f6]"
                  }
                `}
              >
                <span
                  className={`
                    block text-[8px]
                    ${
                      blocked
                        ? "text-white/45"
                        : "text-black/30"
                    }
                  `}
                >
                  {formatWeekday(
                    dateKey,
                  )}
                </span>

                <span className="mt-1 block text-xl font-bold">
                  {formatDate(
                    dateKey,
                  ).split(" ")[0]}
                </span>

                <span
                  className={`
                    mt-1 block text-[8px]
                    ${
                      blocked
                        ? "text-white/30"
                        : "text-black/25"
                    }
                  `}
                >
                  {
                    formatDate(
                      dateKey,
                    ).split(" ")[1]
                  }
                </span>

                {blocked && (
                  <span className="absolute bottom-1.5 left-1/2 -translate-x-1/2">
                    <Check size={10} />
                  </span>
                )}
              </button>
            );
          },
        )}
      </div>

      {selectedDate && (
        <div className="mt-5 rounded-[1.35rem] border border-black/[0.07] bg-[#f8f6f1] p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-black text-white">
              <LockKeyhole size={14} />
            </div>

            <div>
              <span className="block text-[8px] text-black/25">
                روز انتخاب‌شده
              </span>

              <strong className="mt-1 block text-sm">
                {formatDate(
                  selectedDate,
                )}
              </strong>
            </div>
          </div>

          <input
            value={reason}
            onChange={(event) =>
              setReason(
                event.target.value,
              )
            }
            placeholder="دلیل تعطیلی (اختیاری)"
            maxLength={120}
            className="
              mt-4
              h-[50px] w-full
              rounded-[1rem]
              border border-black/[0.07]
              bg-white
              px-4
              text-xs
              outline-none
              focus:border-black/25
            "
          />

          <div className="mt-3 flex gap-2">
            <button
              type="button"
              onClick={() => {
                setSelectedDate(null);
                setReason("");
              }}
              className="flex min-h-10 flex-1 items-center justify-center rounded-full border border-black/8 text-[10px]"
            >
              انصراف
            </button>

            <button
              type="button"
              disabled={pending}
              onClick={
                blockSelectedDate
              }
              className="flex min-h-10 flex-1 items-center justify-center gap-2 rounded-full bg-black text-[10px] font-bold text-white disabled:opacity-40"
            >
              {pending ? (
                <LoaderCircle
                  size={13}
                  className="animate-spin"
                />
              ) : (
                <LockKeyhole size={13} />
              )}
              بستن این روز
            </button>
          </div>
        </div>
      )}

      <div className="mt-6 border-t border-black/[0.06] pt-5">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-[9px] font-bold text-black/30">
            روزهای بسته آینده
          </span>

          <span className="text-[8px] text-black/20">
            برای باز کردن، روی روز کلیک کن
          </span>
        </div>

        {blockedDates.length === 0 ? (
          <div className="rounded-[1.2rem] bg-[#f3f0ea] p-5 text-center">
            <p className="text-xs text-black/35">
              هنوز روز بسته‌ای ثبت نشده.
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            {blockedDates.map(
              (item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-4 rounded-[1.2rem] bg-[#f3f0ea] px-4 py-3"
                >
                  <div>
                    <strong className="block text-xs">
                      {formatDate(
                        item.date,
                      )}
                    </strong>

                    {item.reason && (
                      <span className="mt-1 block text-[9px] text-black/30">
                        {item.reason}
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    disabled={pending}
                    onClick={() =>
                      removeBlockedDate(
                        item.id,
                      ).then(
                        (result) => {
                          if (
                            result.ok
                          ) {
                            setBlockedDates(
                              (
                                current,
                              ) =>
                                current.filter(
                                  (
                                    value,
                                  ) =>
                                    value.id !==
                                    item.id,
                                ),
                            );
                          }
                        },
                      )
                    }
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-black/35 transition hover:bg-red-50 hover:text-red-600"
                    aria-label={`حذف ${formatDate(item.date)}`}
                  >
                    <Trash2
                      size={14}
                    />
                  </button>
                </div>
              ),
            )}
          </div>
        )}
      </div>
    </section>
  );
}