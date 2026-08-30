"use client";

import {
  useMemo,
  useState,
  useTransition,
} from "react";

import {
  createBooking,
  getSlots,
} from "@/app/reserve/actions";

import {
  getBookingDays,
} from "@/lib/booking/availability";

import type {
  BookingSlot,
} from "@/lib/booking/availability";

import {
  formatJalaliDate,
} from "@/lib/dates/jalali";

import {
  BookingHeader,
} from "@/components/booking/booking-header";

import {
  BookingProgress,
} from "@/components/booking/booking-progress";

import {
  DatePicker,
} from "@/components/booking/date-picker";

import {
  TimePicker,
} from "@/components/booking/time-picker";

import {
  CustomerStep,
} from "@/components/booking/customer-step";

import {
  PaymentStep,
} from "@/components/booking/payment-step";

import {
  BookingSuccess,
} from "@/components/booking/booking-success";

type BookingDay = Awaited<
  ReturnType<typeof getBookingDays>
>[number];

type PaymentCard = {
  id: number;
  title: string;
  cardNumber: string;
  holderName: string | null;
  bankName: string | null;
};

type BookingStep =
  | "slot"
  | "customer"
  | "payment"
  | "success";

type ReservePageProps = {
  days: BookingDay[];
  cards: PaymentCard[];
  initialSlots: BookingSlot[];
  priceTomans: number;
  durationMinutes: number;
};

const STEP_LABELS: Record<
  BookingStep,
  string
> = {
  slot: "انتخاب زمان",
  customer: "اطلاعات",
  payment: "پرداخت",
  success: "ثبت شد",
};

function normalizeDigits(value: string) {
  return value
    .replace(/[۰-۹]/g, (digit) =>
      String(
        "۰۱۲۳۴۵۶۷۸۹".indexOf(
          digit,
        ),
      ),
    )
    .replace(/[٠-٩]/g, (digit) =>
      String(
        "٠١٢٣٤٥٦٧٨٩".indexOf(
          digit,
        ),
      ),
    );
}

function normalizePhone(value: string) {
  return normalizeDigits(value)
    .replace(/\D/g, "")
    .slice(0, 11);
}

export function ReservePage({
  days,
  cards,
  initialSlots,
  priceTomans,
  durationMinutes,
}: ReservePageProps) {
  const [step, setStep] =
    useState<BookingStep>("slot");

  const [selectedDate, setSelectedDate] =
    useState(days[0]?.dateKey ?? "");

  const [slots, setSlots] =
    useState<BookingSlot[]>(
      initialSlots,
    );

  const [selectedSlot, setSelectedSlot] =
    useState<BookingSlot | null>(null);

  const [firstName, setFirstName] =
    useState("");

  const [lastName, setLastName] =
    useState("");

  const [loadingSlots, setLoadingSlots] =
    useState(false);

  const [phone, setPhone] =
    useState("");

  const [trackingCode, setTrackingCode] =
    useState("");

  const [selectedCardId, setSelectedCardId] =
    useState(cards[0]?.id ?? 0);

  const [error, setError] =
    useState("");

  const [isPending, startTransition] =
    useTransition();

  const selectedDay = useMemo(
    () =>
      days.find(
        (day) =>
          day.dateKey ===
          selectedDate,
      ),
    [days, selectedDate],
  );

  const selectedDateLabel = selectedDate
    ? formatJalaliDate(
        selectedDate,
      )
    : "";

  const canContinueFromSlot =
    Boolean(selectedSlot);

function handleDateChange(
  dateKey: string,
) {
  setSelectedDate(dateKey);
  setSelectedSlot(null);
  setError("");
  setLoadingSlots(true);

  startTransition(async () => {
    try {
      const nextSlots =
        await getSlots(dateKey);

      setSlots(nextSlots);
    } catch {
      setSlots([]);

      setError(
        "دریافت زمان‌های آزاد با مشکل مواجه شد.",
      );
    } finally {
      setLoadingSlots(false);
    }
  });
}

  function continueFromSlot() {
    if (!selectedSlot) {
      setError(
        "اول یک ساعت برای نوبت انتخاب کن.",
      );
      return;
    }

    setError("");
    setStep("customer");
  }

  function continueFromCustomer() {
    const cleanFirstName =
      firstName.trim();

    const cleanLastName =
      lastName.trim();

    const cleanPhone =
      normalizePhone(phone);

    if (cleanFirstName.length < 2) {
      setError("نام را وارد کن.");
      return;
    }

    if (cleanLastName.length < 2) {
      setError(
        "نام خانوادگی را وارد کن.",
      );
      return;
    }

    if (!/^09\d{9}$/.test(cleanPhone)) {
      setError(
        "شماره موبایل معتبر وارد کن.",
      );
      return;
    }

    setFirstName(cleanFirstName);
    setLastName(cleanLastName);
    setPhone(cleanPhone);
    setError("");
    setStep("payment");
  }

  function submitBooking() {
    setError("");

    if (!selectedSlot) {
      setError(
        "زمان نوبت انتخاب نشده است.",
      );
      setStep("slot");
      return;
    }

    startTransition(async () => {
      const result =
        await createBooking({
          date: selectedDate,
          startTime:
            selectedSlot.startTime,
          firstName,
          lastName,
          phone,
          trackingCode,
          paymentCardId:
            selectedCardId,
        });

      if (!result.ok) {
        setError(result.message);

        if (
          result.message.includes(
            "ساعت",
          )
        ) {
          const refreshed =
            await getSlots(
              selectedDate,
            );

          setSlots(refreshed);

          if (
            !refreshed.some(
              (slot) =>
                slot.slotKey ===
                selectedSlot.slotKey,
            )
          ) {
            setSelectedSlot(null);
          }
        }

        return;
      }

      setStep("success");
    });
  }

  const title =
    step === "slot"
      ? "نوبتت رو انتخاب کن."
      : step === "customer"
        ? "چند قدم تا ثبت نوبت."
        : step === "payment"
          ? "پرداخت و ثبت نهایی."
          : "همه‌چیز ثبت شد.";

  return (
    <div
      dir="rtl"
      className="
        min-h-svh
        overflow-x-clip
        bg-[#f3f0ea]
        text-[#0a0a0c]
      "
    >
      <BookingHeader
        stepLabel={STEP_LABELS[step]}
      />

      <main className="mx-auto w-full max-w-[1180px] px-4 pb-32 pt-6 sm:px-6 sm:pb-12 sm:pt-9 lg:px-8">
        <div className="mx-auto max-w-[980px]">
          <div className="mb-6 sm:mb-8">
            <BookingProgress step={step} />

            {step !== "success" && (
              <div className="mt-7 sm:mt-9">
                <span className="text-[9px] font-semibold tracking-[0.1em] text-black/28">
                  MOLR BOOKING
                </span>

                <h1 className="mt-3 max-w-[700px] text-[clamp(2.5rem,11vw,5.8rem)] font-bold leading-[0.93] tracking-[-0.065em]">
                  {title}
                </h1>

                <p className="mt-4 max-w-[620px] text-xs leading-7 text-black/38 sm:text-sm">
                  {step === "slot"
                    ? "روز و ساعت مناسب خودت را برای رزرو انتخاب کن."
                    : step === "customer"
                      ? "اطلاعاتت را وارد کن تا نوبت برایت ثبت شود."
                      : "مبلغ را واریز کن و کد پیگیری تراکنش را وارد کن."}
                </p>
              </div>
            )}
          </div>

          {step === "slot" && (
            <>
              <div className="grid gap-4 lg:grid-cols-[0.95fr_1.05fr] lg:gap-5">
                <DatePicker
                  days={days}
                  selectedDate={
                    selectedDate
                  }
                  onSelect={
                    handleDateChange
                  }
                />

                <TimePicker
                  slots={slots}
                  selectedSlot={
                    selectedSlot
                  }
                  loading={
                    isPending &&
                    selectedSlot ===
                      null
                  }
                  onSelect={(slot) => {
                    setSelectedSlot(
                      slot,
                    );
                    setError("");
                  }}
                />
              </div>

              {selectedSlot && (
                <div className="mt-4 hidden items-center justify-between rounded-[1.5rem] bg-white px-5 py-4 shadow-[0_12px_40px_rgba(0,0,0,0.04)] sm:flex">
                  <div>
                    <span className="block text-[9px] text-black/28">
                      نوبت انتخاب‌شده
                    </span>

                    <strong className="mt-1 block text-sm">
                      {selectedDateLabel} —{" "}
                      {selectedSlot.startTime}
                    </strong>
                  </div>

                  <button
                    type="button"
                    onClick={
                      continueFromSlot
                    }
                    className="flex min-h-11 items-center gap-2 rounded-full bg-black px-6 text-xs font-bold text-white transition hover:-translate-y-0.5"
                  >
                    ادامه
                    <span aria-hidden>
                      ←
                    </span>
                  </button>
                </div>
              )}

              {error && (
                <div
                  role="alert"
                  className="mt-4 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-xs leading-6 text-red-700"
                >
                  {error}
                </div>
              )}

              {/* Mobile sticky CTA */}
              <div className="fixed inset-x-0 bottom-0 z-40 border-t border-black/[0.06] bg-[#f3f0ea]/94 p-2.5 backdrop-blur-xl sm:hidden">
                <button
                  type="button"
                  disabled={
                    !canContinueFromSlot
                  }
                  onClick={
                    continueFromSlot
                  }
                  className="
                    flex min-h-[52px] w-full
                    items-center justify-center gap-2
                    rounded-full
                    bg-black
                    text-xs font-bold text-white
                    shadow-[0_10px_35px_rgba(0,0,0,0.18)]
                    transition
                    active:scale-[0.99]
                    disabled:cursor-not-allowed
                    disabled:opacity-30
                  "
                >
                  {selectedSlot
                    ? `ادامه با ساعت ${selectedSlot.startTime}`
                    : "ابتدا یک ساعت انتخاب کن"}
                  <span aria-hidden>←</span>
                </button>
              </div>
            </>
          )}

          {step === "customer" &&
            selectedSlot && (
              <CustomerStep
                firstName={firstName}
                lastName={lastName}
                phone={phone}
                dateLabel={
                  selectedDateLabel
                }
                time={
                  selectedSlot.startTime
                }
                priceTomans={
                  priceTomans
                }
                error={error}
                onFirstNameChange={
                  (value) => {
                    setFirstName(
                      value,
                    );
                    setError("");
                  }
                }
                onLastNameChange={
                  (value) => {
                    setLastName(
                      value,
                    );
                    setError("");
                  }
                }
                onPhoneChange={
                  (value) => {
                    setPhone(
                      normalizePhone(
                        value,
                      ),
                    );
                    setError("");
                  }
                }
                onBack={() => {
                  setError("");
                  setStep("slot");
                }}
                onContinue={
                  continueFromCustomer
                }
              />
            )}

          {step === "payment" &&
            selectedSlot && (
              <PaymentStep
                cards={cards}
                selectedCardId={
                  selectedCardId
                }
                trackingCode={
                  trackingCode
                }
                dateLabel={
                  selectedDateLabel
                }
                time={
                  selectedSlot.startTime
                }
                priceTomans={
                  priceTomans
                }
                error={error}
                submitting={isPending}
                onSelectCard={(id) => {
                  setSelectedCardId(id);
                  setError("");
                }}
                onTrackingCodeChange={(
                  value,
                ) => {
                  setTrackingCode(
                    normalizeDigits(
                      value,
                    ).replace(
                      /\s/g,
                      "",
                    ),
                  );
                  setError("");
                }}
                onBack={() => {
                  setError("");
                  setStep("customer");
                }}
                onSubmit={
                  submitBooking
                }
              />
            )}

          {step === "success" &&
            selectedSlot && (
              <BookingSuccess
                dateLabel={
                  selectedDateLabel
                }
                time={
                  selectedSlot.startTime
                }
              />
            )}
        </div>
      </main>
    </div>
  );
}