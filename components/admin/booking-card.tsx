"use client";

import {
  useState,
  useTransition,
} from "react";

import {
  CalendarDays,
  Check,
  Clock3,
  Edit3,
  Phone,
  ReceiptText,
  X,
} from "lucide-react";

import {
  cancelBooking,
  confirmPayment,
  markBookingCompleted,
  rejectPayment,
} from "@/app/admin/bookings/actions";

import {
  BookingStatusBadge,
} from "@/components/admin/booking-status-badge";

type BookingCardProps = {
  id: number;
  firstName: string;
  lastName: string;
  phone: string;
  dateLabel: string;
  startTime: string;
  endTime: string;
  priceTomans: number;
  status: string;
  trackingCode?: string | null;
  paymentStatus?: string | null;
  notes?: string | null;
  onEdit?: () => void;
};

function formatPrice(
  value: number,
) {
  return new Intl.NumberFormat(
    "fa-IR",
  ).format(value);
}

export function BookingCard({
  id,
  firstName,
  lastName,
  phone,
  dateLabel,
  startTime,
  endTime,
  priceTomans,
  status,
  trackingCode,
  paymentStatus,
  notes,
  onEdit,
}: BookingCardProps) {
  const [
    pending,
    startTransition,
  ] = useTransition();

  const [error, setError] =
    useState("");

  function runAction(
    action: (
      id: number,
    ) => Promise<{
      ok: boolean;
      message?: string;
    }>,
  ) {
    setError("");

    startTransition(async () => {
      const result =
        await action(id);

      if (!result.ok) {
        setError(
          result.message ??
            "عملیات انجام نشد.",
        );
      }
    });
  }

  return (
    <article
      className="
        rounded-[1.5rem]
        border border-black/[0.06]
        bg-white
        p-4
        shadow-[0_8px_30px_rgba(0,0,0,0.025)]
      "
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h3 className="truncate text-sm font-bold">
              {firstName} {lastName}
            </h3>

            <BookingStatusBadge
              status={status}
            />
          </div>

          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[10px] text-black/35">
            <span className="flex items-center gap-1.5">
              <Phone size={11} />
              {phone}
            </span>

            <span className="flex items-center gap-1.5">
              <Clock3 size={11} />
              {startTime} - {endTime}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={onEdit}
          className="
            flex h-9 w-9 shrink-0
            items-center justify-center
            rounded-full
            bg-black/[0.045]
            text-black/45
            transition
            hover:bg-black
            hover:text-white
          "
          aria-label="ویرایش نوبت"
        >
          <Edit3 size={14} />
        </button>
      </div>

      {/* Date */}
      <div className="mt-4 flex items-center gap-2 rounded-[1rem] bg-[#f3f0ea] px-3 py-2.5">
        <CalendarDays
          size={13}
          className="text-black/35"
        />

        <span className="text-[10px] text-black/55">
          {dateLabel}
        </span>
      </div>

      {/* Payment */}
      <div className="mt-3 grid grid-cols-2 gap-2">
        <div className="rounded-[1rem] border border-black/[0.06] p-3">
          <span className="block text-[8px] text-black/25">
            مبلغ
          </span>

          <strong className="mt-1 block text-xs">
            {formatPrice(
              priceTomans,
            )}{" "}
            تومان
          </strong>
        </div>

        <div className="rounded-[1rem] border border-black/[0.06] p-3">
          <span className="block text-[8px] text-black/25">
            کد پیگیری
          </span>

          <strong
            dir="ltr"
            className="mt-1 block truncate text-xs tracking-wide"
          >
            {trackingCode ||
              "بدون تراکنش"}
          </strong>
        </div>
      </div>

      {notes && (
        <div className="mt-3 rounded-[1rem] bg-black/[0.025] p-3">
          <span className="block text-[8px] text-black/25">
            یادداشت
          </span>

          <p className="mt-1 text-[10px] leading-6 text-black/50">
            {notes}
          </p>
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="mt-3 rounded-[1rem] border border-red-200 bg-red-50 px-3 py-2 text-[10px] leading-5 text-red-700"
        >
          {error}
        </div>
      )}

      {/* Actions */}
      <div className="mt-4 flex flex-wrap gap-2 border-t border-black/[0.06] pt-4">
        {status ===
          "PAYMENT_REVIEW" && (
          <>
            <button
              type="button"
              disabled={pending}
              onClick={() =>
                runAction(
                  confirmPayment,
                )
              }
              className="
                flex min-h-10
                flex-1 items-center
                justify-center gap-1.5
                rounded-full
                bg-black
                px-4
                text-[10px]
                font-bold
                text-white
                disabled:opacity-40
              "
            >
              <Check size={13} />
              تأیید تراکنش
            </button>

            <button
              type="button"
              disabled={pending}
              onClick={() =>
                runAction(
                  rejectPayment,
                )
              }
              className="
                flex min-h-10
                flex-1 items-center
                justify-center gap-1.5
                rounded-full
                border border-red-200
                bg-red-50
                px-4
                text-[10px]
                font-medium
                text-red-700
                disabled:opacity-40
              "
            >
              <X size={13} />
              رد تراکنش
            </button>
          </>
        )}

        {status === "CONFIRMED" && (
          <button
            type="button"
            disabled={pending}
            onClick={() =>
              runAction(
                markBookingCompleted,
              )
            }
            className="
              flex min-h-10
              flex-1 items-center
              justify-center gap-1.5
              rounded-full
              bg-emerald-700
              px-4
              text-[10px]
              font-bold text-white
              disabled:opacity-40
            "
          >
            <Check size={13} />
            تکمیل شد
          </button>
        )}

        {status !== "CANCELLED" &&
          status !== "COMPLETED" &&
          status !== "REJECTED" && (
            <button
              type="button"
              disabled={pending}
              onClick={() =>
                runAction(
                  cancelBooking,
                )
              }
              className="
                flex min-h-10
                items-center justify-center
                gap-1.5
                rounded-full
                border border-black/[0.08]
                px-4
                text-[10px]
                text-black/45
                disabled:opacity-40
              "
            >
              <X size={13} />
              لغو
            </button>
          )}
      </div>
    </article>
  );
}