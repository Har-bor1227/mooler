"use client";

import {
  useState,
  useTransition,
} from "react";

import {
  ArrowRight,
  LoaderCircle,
  Save,
} from "lucide-react";

import {
  updateBooking,
} from "@/app/admin/bookings/actions";

type BookingStatus =
  | "PENDING_PAYMENT"
  | "PAYMENT_REVIEW"
  | "CONFIRMED"
  | "REJECTED"
  | "CANCELLED"
  | "COMPLETED";

type Props = {
  id: number;
  date: string;
  startTime: string;
  firstName: string;
  lastName: string;
  phone: string;
  status: BookingStatus;
  notes: string | null;
  onClose: () => void;
};

const statusOptions = [
  {
    value: "PAYMENT_REVIEW",
    label: "در انتظار بررسی",
  },
  {
    value: "CONFIRMED",
    label: "تأیید شده",
  },
  {
    value: "COMPLETED",
    label: "تکمیل شده",
  },
  {
    value: "CANCELLED",
    label: "لغو شده",
  },
  {
    value: "REJECTED",
    label: "رد شده",
  },
] as const;

export function BookingEditForm({
  id,
  date: initialDate,
  startTime: initialTime,
  firstName: initialFirstName,
  lastName: initialLastName,
  phone: initialPhone,
  status: initialStatus,
  notes: initialNotes,
  onClose,
}: Props) {
  const [date, setDate] =
    useState(initialDate);

  const [startTime, setStartTime] =
    useState(initialTime);

  const [firstName, setFirstName] =
    useState(initialFirstName);

  const [lastName, setLastName] =
    useState(initialLastName);

  const [phone, setPhone] =
    useState(initialPhone);

  const [status, setStatus] =
    useState<BookingStatus>(
      initialStatus,
    );

  const [notes, setNotes] =
    useState(initialNotes ?? "");

  const [
    pending,
    startTransition,
  ] = useTransition();

  const [error, setError] =
    useState("");

  const [success, setSuccess] =
    useState("");

  function submit() {
    setError("");
    setSuccess("");

    startTransition(async () => {
      const result =
        await updateBooking({
          id,
          date,
          startTime,
          firstName,
          lastName,
          phone,
          status,
          notes,
        });

      if (!result.ok) {
        setError(
          result.message ??
            "ویرایش انجام نشد.",
        );
        return;
      }

      setSuccess(
        "نوبت با موفقیت ویرایش شد.",
      );

      setTimeout(
        onClose,
        450,
      );
    });
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center bg-black/55 p-0 backdrop-blur-sm sm:items-center sm:p-4">
      <div
        className="
          max-h-[92svh]
          w-full
          overflow-y-auto
          rounded-t-[2rem]
          bg-[#f3f0ea]
          p-5
          shadow-[0_-20px_80px_rgba(0,0,0,0.2)]
          sm:max-w-[560px]
          sm:rounded-[2rem]
          sm:p-7
        "
      >
        <div className="flex items-center justify-between">
          <div>
            <span className="text-[9px] tracking-[0.1em] text-black/25">
              EDIT BOOKING
            </span>

            <h2 className="mt-1 text-xl font-bold">
              ویرایش نوبت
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

        <div className="mt-6 grid gap-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-2 block text-[9px] text-black/35">
                تاریخ
              </label>

              <input
                type="date"
                value={date}
                onChange={(event) =>
                  setDate(
                    event.target.value,
                  )
                }
                className="h-[52px] w-full rounded-[1rem] border border-black/[0.08] bg-white px-3 text-xs outline-none"
              />
            </div>

            <div>
              <label className="mb-2 block text-[9px] text-black/35">
                ساعت
              </label>

              <input
                type="time"
                value={startTime}
                onChange={(event) =>
                  setStartTime(
                    event.target.value,
                  )
                }
                className="h-[52px] w-full rounded-[1rem] border border-black/[0.08] bg-white px-3 text-xs outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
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

          <div>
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
              className="h-[52px] w-full rounded-[1rem] border border-black/[0.08] bg-white px-4 text-left text-xs outline-none"
            />
          </div>

          <div>
            <label className="mb-2 block text-[9px] text-black/35">
              وضعیت
            </label>

            <select
              value={status}
              onChange={(event) =>
                setStatus(
                  event.target.value as BookingStatus,
                )
              }
              className="h-[52px] w-full rounded-[1rem] border border-black/[0.08] bg-white px-4 text-xs outline-none"
            >
              {statusOptions.map(
                (item) => (
                  <option
                    key={item.value}
                    value={
                      item.value
                    }
                  >
                    {item.label}
                  </option>
                ),
              )}
            </select>
          </div>

          <div>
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
              placeholder="یادداشت اختیاری..."
            />
          </div>
        </div>

        {error && (
          <div className="mt-4 rounded-[1rem] bg-red-50 px-4 py-3 text-[10px] leading-6 text-red-700">
            {error}
          </div>
        )}

        {success && (
          <div className="mt-4 rounded-[1rem] bg-emerald-50 px-4 py-3 text-[10px] leading-6 text-emerald-700">
            {success}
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
            onClick={submit}
            disabled={pending}
            className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-black text-xs font-bold text-white disabled:opacity-40"
          >
            {pending ? (
              <>
                <LoaderCircle
                  size={15}
                  className="animate-spin"
                />
                در حال ذخیره
              </>
            ) : (
              <>
                <Save size={15} />
                ذخیره
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}