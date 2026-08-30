"use client";

import {
  useState,
  useTransition,
} from "react";

import {
  ArrowRight,
  Check,
  LoaderCircle,
  Plus,
} from "lucide-react";

import {
  createManualBooking,
} from "@/app/admin/bookings/actions";

type BookingSlot = {
  date: string;
  startTime: string;
  endTime: string;
  slotKey: string;
};

type Props = {
  defaultDate: string;
  defaultPrice: number;
  slots: BookingSlot[];
  onClose: () => void;
};

function formatPrice(
  value: number,
) {
  return new Intl.NumberFormat(
    "fa-IR",
  ).format(value);
}

export function ManualBookingForm({
  defaultDate,
  defaultPrice,
  slots,
  onClose,
}: Props) {
  const [date, setDate] =
    useState(defaultDate);

  const [selectedTime, setSelectedTime] =
    useState(
      slots[0]?.startTime ?? "",
    );

  const [firstName, setFirstName] =
    useState("");

  const [lastName, setLastName] =
    useState("");

  const [phone, setPhone] =
    useState("");

  const [price, setPrice] =
    useState(String(defaultPrice));

  const [notes, setNotes] =
    useState("");

  const [
    pending,
    startTransition,
  ] = useTransition();

  const [error, setError] =
    useState("");

  const [success, setSuccess] =
    useState(false);

  function submit() {
    setError("");

    startTransition(async () => {
      const result =
        await createManualBooking({
          date,
          startTime: selectedTime,
          firstName,
          lastName,
          phone,
          priceTomans: Number(price),
          status: "CONFIRMED",
          notes,
        });

      if (!result.ok) {
        setError(
          result.message ??
            "ثبت نوبت انجام نشد.",
        );
        return;
      }

      setSuccess(true);

      setTimeout(
        onClose,
        650,
      );
    });
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center bg-black/55 p-0 backdrop-blur-sm sm:items-center sm:p-4">
      <div
        className="
          max-h-[94svh]
          w-full
          overflow-y-auto
          rounded-t-[2rem]
          bg-[#f3f0ea]
          p-5
          shadow-[0_-20px_80px_rgba(0,0,0,0.2)]
          sm:max-w-[620px]
          sm:rounded-[2rem]
          sm:p-7
        "
      >
        <div className="flex items-center justify-between">
          <div>
            <span className="text-[9px] tracking-[0.1em] text-black/25">
              MANUAL BOOKING
            </span>

            <h2 className="mt-1 text-xl font-bold">
              ثبت نوبت دستی
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-black/[0.05]"
          >
            <ArrowRight size={16} />
          </button>
        </div>

        <div className="mt-6">
          <label className="mb-2 block text-[9px] text-black/35">
            تاریخ
          </label>

          <input
            type="date"
            value={date}
            onChange={(event) => {
              setDate(
                event.target.value,
              );
            }}
            className="h-[52px] w-full rounded-[1rem] border border-black/[0.08] bg-white px-4 text-xs outline-none"
          />
        </div>

        <div className="mt-6">
          <div className="flex items-center justify-between">
            <label className="text-[9px] text-black/35">
              ساعت آزاد
            </label>

            <span className="text-[8px] text-black/25">
              یک زمان را انتخاب کن
            </span>
          </div>

          {slots.length === 0 ? (
            <div className="mt-2 rounded-[1.2rem] bg-white p-5 text-center">
              <p className="text-xs text-black/35">
                برای این روز Slot آزادی وجود ندارد.
              </p>
            </div>
          ) : (
            <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-4">
              {slots.map(
                (slot) => {
                  const selected =
                    slot.startTime ===
                    selectedTime;

                  return (
                    <button
                      key={
                        slot.slotKey
                      }
                      type="button"
                      onClick={() =>
                        setSelectedTime(
                          slot.startTime,
                        )
                      }
                      className={`
                        min-h-11
                        rounded-[0.9rem]
                        border
                        text-[11px]
                        font-medium
                        transition
                        ${
                          selected
                            ? "border-black bg-black text-white"
                            : "border-black/[0.07] bg-white text-black/55"
                        }
                      `}
                    >
                      {slot.startTime}
                    </button>
                  );
                },
              )}
            </div>
          )}
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3">
          <div>
            <label className="mb-2 block text-[9px] text-black/35">
              نام
            </label>

            <input
              value={firstName}
              onChange={(event) =>
                setFirstName(
                  event.target.value,
                )
              }
              className="h-[52px] w-full rounded-[1rem] border border-black/[0.08] bg-white px-4 text-xs outline-none"
            />
          </div>

          <div>
            <label className="mb-2 block text-[9px] text-black/35">
              نام خانوادگی
            </label>

            <input
              value={lastName}
              onChange={(event) =>
                setLastName(
                  event.target.value,
                )
              }
              className="h-[52px] w-full rounded-[1rem] border border-black/[0.08] bg-white px-4 text-xs outline-none"
            />
          </div>
        </div>

        <div className="mt-4">
          <label className="mb-2 block text-[9px] text-black/35">
            شماره موبایل
          </label>

          <input
            value={phone}
            onChange={(event) =>
              setPhone(
                event.target.value
                  .replace(
                    /\D/g,
                    "",
                  )
                  .slice(
                    0,
                    11,
                  ),
              )
            }
            inputMode="numeric"
            dir="ltr"
            placeholder="09123456789"
            className="h-[52px] w-full rounded-[1rem] border border-black/[0.08] bg-white px-4 text-left text-xs outline-none"
          />
        </div>

        <div className="mt-4">
          <label className="mb-2 block text-[9px] text-black/35">
            مبلغ
          </label>

          <div className="relative">
            <input
              type="number"
              min={0}
              value={price}
              onChange={(event) =>
                setPrice(
                  event.target.value,
                )
              }
              className="h-[52px] w-full rounded-[1rem] border border-black/[0.08] bg-white px-4 pl-16 text-xs outline-none"
            />

            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[9px] text-black/25">
              تومان
            </span>
          </div>

          <span className="mt-1 block text-[8px] text-black/25">
            {formatPrice(
              Number(price) || 0,
            )}{" "}
            تومان
          </span>
        </div>

        <div className="mt-4">
          <label className="mb-2 block text-[9px] text-black/35">
            یادداشت
          </label>

          <textarea
            value={notes}
            onChange={(event) =>
              setNotes(
                event.target.value,
              )
            }
            rows={3}
            className="w-full resize-none rounded-[1rem] border border-black/[0.08] bg-white px-4 py-3 text-xs leading-6 outline-none"
            placeholder="اختیاری..."
          />
        </div>

        {error && (
          <div className="mt-4 rounded-[1rem] bg-red-50 px-4 py-3 text-[10px] leading-6 text-red-700">
            {error}
          </div>
        )}

        {success && (
          <div className="mt-4 flex items-center gap-2 rounded-[1rem] bg-emerald-50 px-4 py-3 text-[10px] leading-6 text-emerald-700">
            <Check size={13} />
            نوبت با موفقیت ثبت شد.
          </div>
        )}

        <div className="mt-6 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={onClose}
            disabled={pending}
            className="flex min-h-12 items-center justify-center gap-2 rounded-full border border-black/10 text-xs"
          >
            <ArrowRight size={15} />
            انصراف
          </button>

          <button
            type="button"
            disabled={
              pending ||
              !selectedTime
            }
            onClick={submit}
            className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-black text-xs font-bold text-white disabled:opacity-35"
          >
            {pending ? (
              <>
                <LoaderCircle
                  size={15}
                  className="animate-spin"
                />
                ثبت...
              </>
            ) : (
              <>
                <Plus size={15} />
                ثبت نوبت
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}