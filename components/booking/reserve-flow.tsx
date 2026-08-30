"use client";

import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Copy,
  LoaderCircle,
  ShieldCheck,
} from "lucide-react";
import {
  useMemo,
  useState,
  useTransition,
} from "react";

import {
  createBooking,
  getSlots,
} from "@/app/reserve/actions";
import type { BookingSlot } from "@/lib/booking/availability";
import {
  formatJalaliDate,
} from "@/lib/dates/jalali";

type BookingDay = {
  dateKey: string;
  weekday: string;
};

type PaymentCard = {
  id: number;
  title: string;
  cardNumber: string;
  holderName: string | null;
  bankName: string | null;
};

type Props = {
  days: BookingDay[];
  cards: PaymentCard[];
  initialSlots: BookingSlot[];
  priceTomans: number;
};

type Step =
  | "slot"
  | "customer"
  | "payment"
  | "success";

const weekdayLabels: Record<string, string> = {
  SATURDAY: "شنبه",
  SUNDAY: "یکشنبه",
  MONDAY: "دوشنبه",
  TUESDAY: "سه‌شنبه",
  WEDNESDAY: "چهارشنبه",
  THURSDAY: "پنجشنبه",
  FRIDAY: "جمعه",
};

function formatPrice(value: number) {
  return new Intl.NumberFormat(
    "fa-IR",
  ).format(value);
}

function maskCard(value: string) {
  const digits = value.replace(/\D/g, "");

  if (digits.length !== 16) {
    return value;
  }

  return `${digits.slice(0, 4)} ${digits.slice(
    4,
    8,
  )} ${digits.slice(8, 12)} ${digits.slice(12)}`;
}

export function ReserveFlow({
  days,
  cards,
  initialSlots,
  priceTomans,
}: Props) {
  const [step, setStep] =
    useState<Step>("slot");

  const [selectedDate, setSelectedDate] =
    useState(days[0]?.dateKey ?? "");

  const [slots, setSlots] =
    useState<BookingSlot[]>(initialSlots);

  const [selectedSlot, setSelectedSlot] =
    useState<BookingSlot | null>(null);

  const [firstName, setFirstName] =
    useState("");

  const [lastName, setLastName] =
    useState("");

  const [phone, setPhone] =
    useState("");

  const [trackingCode, setTrackingCode] =
    useState("");

  const [cardId, setCardId] = useState(
    cards[0]?.id ?? 0,
  );

  const [error, setError] =
    useState("");

  const [isPending, startTransition] =
    useTransition();

  const selectedCard = useMemo(
    () =>
      cards.find(
        (card) => card.id === cardId,
      ) ?? cards[0],
    [cards, cardId],
  );

  const selectedDay =
    days.find(
      (day) => day.dateKey === selectedDate,
    ) ?? days[0];

  function handleDateChange(
    dateKey: string,
  ) {
    setSelectedDate(dateKey);
    setSelectedSlot(null);
    setError("");

    startTransition(async () => {
      try {
        const nextSlots =
          await getSlots(dateKey);

        setSlots(nextSlots);
      } catch {
        setSlots([]);
        setError(
          "دریافت زمان‌های آزاد انجام نشد.",
        );
      }
    });
  }

  function continueToCustomer() {
    if (!selectedSlot) {
      setError("لطفاً یک ساعت انتخاب کنید.");
      return;
    }

    setError("");
    setStep("customer");
  }

  function continueToPayment() {
    if (
      firstName.trim().length < 2 ||
      lastName.trim().length < 2
    ) {
      setError(
        "نام و نام خانوادگی را کامل وارد کنید.",
      );
      return;
    }

    if (!/^09\d{9}$/.test(phone)) {
      setError(
        "شماره موبایل معتبر وارد کنید.",
      );
      return;
    }

    setError("");
    setStep("payment");
  }

  function submitBooking() {
    setError("");

    startTransition(async () => {
      const result = await createBooking({
        date: selectedDate,
        startTime:
          selectedSlot?.startTime ?? "",
        firstName,
        lastName,
        phone,
        trackingCode,
        paymentCardId: cardId,
      });

      if (!result.ok) {
        setError(result.message);
        return;
      }

      setStep("success");
    });
  }

  async function copyCard() {
    if (!selectedCard) return;

    try {
      await navigator.clipboard.writeText(
        selectedCard.cardNumber.replace(
          /\s/g,
          "",
        ),
      );
    } catch {
      // Clipboard is optional enhancement.
    }
  }

  return (
    <div className="min-h-screen bg-[#f3f0ea]">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-black/6 bg-[#f3f0ea]/85 backdrop-blur-xl">
        <div className="molr-container">
          <div className="flex min-h-16 items-center justify-between">
            <Link
              href="/"
              className="flex items-center gap-3"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-black text-xs font-bold text-white">
                M
              </span>

              <div>
                <span className="block text-sm font-bold">
                  مولر
                </span>

                <span className="block text-[7px] tracking-[0.18em] text-black/35">
                  BOOKING
                </span>
              </div>
            </Link>

            <div className="flex items-center gap-2 text-xs text-black/35">
              <ShieldCheck size={14} />
              رزرو امن
            </div>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="pb-28 pt-6 sm:pt-10">
        <div className="molr-container">
          {/* Intro */}
          {step !== "success" && (
            <div className="mb-8 max-w-2xl">
              <span className="molr-eyebrow text-black/35">
                MOLR BOOKING
              </span>

              <h1 className="mt-3 text-[clamp(2.25rem,9vw,5rem)] font-bold leading-[0.95] tracking-[-0.055em]">
                نوبتت رو
                <br />
                <span className="text-black/32">
                  انتخاب کن.
                </span>
              </h1>
            </div>
          )}

          {/* Progress */}
          {step !== "success" && (
            <div className="mb-8 flex items-center gap-2">
              {[
                ["slot", "زمان"],
                ["customer", "اطلاعات"],
                ["payment", "پرداخت"],
              ].map(([key, label], index) => {
                const isCurrent =
                  key === step;

                return (
                  <div
                    key={key}
                    className="flex items-center gap-2"
                  >
                    <span
                      className={`
                        flex h-7 w-7 items-center justify-center
                        rounded-full text-[10px] font-bold
                        ${
                          isCurrent
                            ? "bg-black text-white"
                            : "bg-black/7 text-black/35"
                        }
                      `}
                    >
                      0{index + 1}
                    </span>

                    <span
                      className={`
                        hidden text-[10px] sm:inline
                        ${
                          isCurrent
                            ? "font-bold text-black"
                            : "text-black/30"
                        }
                      `}
                    >
                      {label}
                    </span>

                    {index < 2 && (
                      <span className="mx-1 h-px w-5 bg-black/10" />
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* STEP: SLOT */}
          {step === "slot" && (
            <div className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
              {/* Dates */}
              <section className="rounded-[1.7rem] bg-white p-4 shadow-[0_20px_70px_rgba(0,0,0,0.05)] sm:p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[9px] text-black/30">
                      ۷ روز آینده
                    </span>

                    <h2 className="mt-1 text-lg font-bold">
                      انتخاب روز
                    </h2>
                  </div>

                  <div className="flex gap-1">
                    <button
                      type="button"
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-black/5"
                    >
                      <ChevronRight size={14} />
                    </button>

                    <button
                      type="button"
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-black/5"
                    >
                      <ChevronLeft size={14} />
                    </button>
                  </div>
                </div>

                <div className="mt-6 flex gap-2 overflow-x-auto pb-2">
                  {days.map((day) => {
                    const selected =
                      day.dateKey ===
                      selectedDate;

                    return (
                      <button
                        type="button"
                        key={day.dateKey}
                        onClick={() =>
                          handleDateChange(
                            day.dateKey,
                          )
                        }
                        className={`
                          min-w-[80px]
                          rounded-[1.2rem]
                          border
                          px-3 py-3.5
                          text-center
                          transition-all duration-300
                          ${
                            selected
                              ? "border-black bg-black text-white shadow-lg"
                              : "border-black/8 bg-white text-black/70"
                          }
                        `}
                      >
                        <span
                          className={`
                            block text-[9px]
                            ${
                              selected
                                ? "text-white/48"
                                : "text-black/30"
                            }
                          `}
                        >
                          {
                            weekdayLabels[
                              day.weekday
                            ]
                          }
                        </span>

                        <span className="mt-1 block text-lg font-bold">
                          {formatJalaliDate(
                            day.dateKey,
                          ).split(" ")[0]}
                        </span>

                        <span
                          className={`
                            mt-0.5 block text-[8px]
                            ${
                              selected
                                ? "text-white/30"
                                : "text-black/25"
                            }
                          `}
                        >
                          {formatJalaliDate(
                            day.dateKey,
                          ).split(" ")[1]}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* Times */}
              <section className="rounded-[1.7rem] bg-[#0a0a0c] p-4 text-white shadow-[0_24px_80px_rgba(0,0,0,0.12)] sm:p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[9px] text-white/28">
                      {selectedDay
                        ? weekdayLabels[
                            selectedDay.weekday
                          ]
                        : ""}
                    </span>

                    <h2 className="mt-1 text-lg font-bold">
                      زمان آزاد
                    </h2>
                  </div>

                  <Clock3
                    size={17}
                    className="text-[#dec79f]"
                  />
                </div>

                {isPending ? (
                  <div className="flex min-h-56 items-center justify-center">
                    <LoaderCircle
                      size={22}
                      className="animate-spin text-white/40"
                    />
                  </div>
                ) : slots.length === 0 ? (
                  <div className="flex min-h-56 items-center justify-center text-center">
                    <div>
                      <p className="text-sm font-medium text-white/70">
                        برای این روز ساعتی آزاد نیست.
                      </p>

                      <p className="mt-2 text-xs leading-6 text-white/30">
                        یک روز دیگر را انتخاب کن.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-3">
                    {slots.map((slot) => {
                      const selected =
                        selectedSlot?.slotKey ===
                        slot.slotKey;

                      return (
                        <button
                          type="button"
                          key={slot.slotKey}
                          onClick={() =>
                            setSelectedSlot(slot)
                          }
                          className={`
                            min-h-12 rounded-xl
                            border px-4
                            text-xs font-medium
                            transition-all duration-300
                            ${
                              selected
                                ? "border-white bg-white text-black"
                                : "border-white/10 bg-white/[0.045] text-white/65 hover:bg-white/[0.09]"
                            }
                          `}
                        >
                          {slot.startTime}
                        </button>
                      );
                    })}
                  </div>
                )}

                {error && (
                  <div className="mt-5 rounded-2xl border border-red-300/15 bg-red-500/10 px-4 py-3 text-xs leading-6 text-red-200">
                    {error}
                  </div>
                )}
              </section>
            </div>
          )}

          {/* STEP: CUSTOMER */}
          {step === "customer" && (
            <div className="mx-auto max-w-2xl">
              <div className="rounded-[1.8rem] bg-white p-5 shadow-[0_20px_70px_rgba(0,0,0,0.06)] sm:p-8">
                <div className="flex items-center justify-between border-b border-black/7 pb-5">
                  <div>
                    <span className="text-[9px] text-black/30">
                      SELECTED TIME
                    </span>

                    <h2 className="mt-1 text-xl font-bold">
                      {selectedSlot?.startTime}
                    </h2>
                  </div>

                  <button
                    type="button"
                    onClick={() => setStep("slot")}
                    className="text-xs text-black/35"
                  >
                    تغییر
                  </button>
                </div>

                <div className="mt-7 space-y-4">
                  <div>
                    <label
                      htmlFor="firstName"
                      className="mb-2 block text-xs font-medium text-black/55"
                    >
                      نام
                    </label>

                    <input
                      id="firstName"
                      value={firstName}
                      onChange={(event) =>
                        setFirstName(
                          event.target.value,
                        )
                      }
                      placeholder="مثلاً علی"
                      className="h-13 w-full rounded-2xl border border-black/8 bg-[#f8f6f1] px-4 text-sm outline-none transition focus:border-black/30"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="lastName"
                      className="mb-2 block text-xs font-medium text-black/55"
                    >
                      نام خانوادگی
                    </label>

                    <input
                      id="lastName"
                      value={lastName}
                      onChange={(event) =>
                        setLastName(
                          event.target.value,
                        )
                      }
                      placeholder="مثلاً رضایی"
                      className="h-13 w-full rounded-2xl border border-black/8 bg-[#f8f6f1] px-4 text-sm outline-none transition focus:border-black/30"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="mb-2 block text-xs font-medium text-black/55"
                    >
                      شماره موبایل
                    </label>

                    <input
                      id="phone"
                      inputMode="numeric"
                      dir="ltr"
                      value={phone}
                      onChange={(event) =>
                        setPhone(
                          event.target.value.replace(
                            /\D/g,
                            "",
                          ),
                        )
                      }
                      placeholder="09xxxxxxxxx"
                      className="h-13 w-full rounded-2xl border border-black/8 bg-[#f8f6f1] px-4 text-left text-sm outline-none transition focus:border-black/30"
                    />
                  </div>
                </div>

                {error && (
                  <div className="mt-5 rounded-2xl bg-red-50 px-4 py-3 text-xs leading-6 text-red-700">
                    {error}
                  </div>
                )}

                <button
                  type="button"
                  onClick={continueToPayment}
                  className="mt-7 flex min-h-13 w-full items-center justify-center gap-2 rounded-full bg-black text-sm font-bold text-white transition hover:-translate-y-0.5"
                >
                  ادامه
                  <ArrowLeft size={16} />
                </button>
              </div>
            </div>
          )}

          {/* STEP: PAYMENT */}
          {step === "payment" && (
            <div className="mx-auto max-w-2xl">
              <div className="rounded-[1.8rem] bg-white p-5 shadow-[0_20px_70px_rgba(0,0,0,0.06)] sm:p-8">
                <div>
                  <span className="text-[9px] text-black/30">
                    PAYMENT
                  </span>

                  <h2 className="mt-1 text-2xl font-bold">
                    پرداخت و ثبت نوبت
                  </h2>

                  <p className="mt-3 text-sm leading-7 text-black/45">
                    لطفاً مبلغ زیر را به یکی از کارت‌های مولر
                    واریز کنید و کد پیگیری تراکنش را وارد کنید.
                  </p>
                </div>

                <div className="mt-6 rounded-[1.5rem] bg-[#f3f0ea] p-5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-black/40">
                      مبلغ نوبت
                    </span>

                    <strong className="text-lg">
                      {formatPrice(
                        priceTomans,
                      )}{" "}
                      تومان
                    </strong>
                  </div>
                </div>

                <div className="mt-5 space-y-3">
                  {cards.map((card) => {
                    const selected =
                      card.id === cardId;

                    return (
                      <button
                        type="button"
                        key={card.id}
                        onClick={() =>
                          setCardId(card.id)
                        }
                        className={`
                          w-full rounded-[1.4rem]
                          border p-4 text-right
                          transition-all duration-300
                          ${
                            selected
                              ? "border-black bg-black text-white"
                              : "border-black/8 bg-white"
                          }
                        `}
                      >
                        <div className="flex items-center justify-between gap-4">
                          <div>
                            <span
                              className={`
                                block text-[9px]
                                ${
                                  selected
                                    ? "text-white/40"
                                    : "text-black/30"
                                }
                              `}
                            >
                              {card.bankName ||
                                "کارت بانکی"}
                            </span>

                            <span
                              dir="ltr"
                              className="mt-2 block text-base font-bold tracking-[0.08em]"
                            >
                              {maskCard(
                                card.cardNumber,
                              )}
                            </span>

                            {card.holderName && (
                              <span
                                className={`
                                  mt-2 block text-[9px]
                                  ${
                                    selected
                                      ? "text-white/35"
                                      : "text-black/30"
                                  }
                                `}
                              >
                                {card.holderName}
                              </span>
                            )}
                          </div>

                          <span
                            className={`
                              flex h-7 w-7 shrink-0
                              items-center justify-center
                              rounded-full
                              ${
                                selected
                                  ? "bg-white text-black"
                                  : "bg-black/5 text-black/20"
                              }
                            `}
                          >
                            {selected && (
                              <Check size={13} />
                            )}
                          </span>
                        </div>

                        {selected && (
                          <span
                            className="mt-4 flex items-center gap-2 text-[9px] text-white/45"
                            onClick={(event) => {
                              event.stopPropagation();
                              void copyCard();
                            }}
                          >
                            <Copy size={12} />
                            برای کپی شماره کارت لمس کن
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-6">
                  <label
                    htmlFor="trackingCode"
                    className="mb-2 block text-xs font-medium text-black/55"
                  >
                    کد پیگیری تراکنش
                  </label>

                  <input
                    id="trackingCode"
                    inputMode="numeric"
                    value={trackingCode}
                    onChange={(event) =>
                      setTrackingCode(
                        event.target.value,
                      )
                    }
                    placeholder="کد پیگیری را وارد کنید"
                    className="h-13 w-full rounded-2xl border border-black/8 bg-[#f8f6f1] px-4 text-sm outline-none transition focus:border-black/30"
                  />
                </div>

                <div className="mt-5 rounded-[1.25rem] border border-[#c7a56b]/25 bg-[#c7a56b]/8 p-4">
                  <p className="text-xs leading-7 text-black/60">
                    لطفاً ابتدا مبلغ نوبت را به کارت انتخاب‌شده
                    واریز کنید، سپس کد پیگیری تراکنش را در این
                    قسمت وارد کرده و ارسال کنید.
                  </p>
                </div>

                {error && (
                  <div className="mt-5 rounded-2xl bg-red-50 px-4 py-3 text-xs leading-6 text-red-700">
                    {error}
                  </div>
                )}

                <div className="mt-7 grid gap-2 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() =>
                      setStep("customer")
                    }
                    className="flex min-h-13 items-center justify-center gap-2 rounded-full border border-black/10 text-sm font-medium"
                  >
                    <ArrowRight size={16} />
                    بازگشت
                  </button>

                  <button
                    type="button"
                    disabled={
                      isPending ||
                      !trackingCode.trim() ||
                      !selectedCard
                    }
                    onClick={submitBooking}
                    className="flex min-h-13 items-center justify-center gap-2 rounded-full bg-black text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    {isPending ? (
                      <>
                        <LoaderCircle
                          size={17}
                          className="animate-spin"
                        />
                        در حال ثبت...
                      </>
                    ) : (
                      <>
                        ارسال درخواست
                        <ArrowLeft size={16} />
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* SUCCESS */}
          {step === "success" && (
            <div className="mx-auto max-w-xl py-10">
              <div className="overflow-hidden rounded-[2rem] bg-[#0a0a0c] p-6 text-center text-white shadow-[0_30px_100px_rgba(0,0,0,0.18)] sm:p-10">
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-white/10 bg-white/6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-black">
                    <Check size={22} />
                  </div>
                </div>

                <span className="mt-7 block text-[9px] tracking-[0.2em] text-[#dec79f]">
                  REQUEST RECEIVED
                </span>

                <h1 className="mt-4 text-3xl font-bold leading-tight">
                  درخواستت ثبت شد.
                </h1>

                <p className="mt-5 text-sm leading-8 text-white/45">
                  تراکنش و نوبت شما در حال بررسی است.
                  بعد از تأیید، نوبت شما قطعی خواهد شد.
                </p>

                <div className="mt-7 rounded-[1.5rem] border border-white/8 bg-white/[0.045] p-5 text-right">
                  <div className="flex items-center justify-between border-b border-white/8 pb-4">
                    <span className="text-xs text-white/30">
                      تاریخ
                    </span>

                    <span className="text-sm font-medium">
                      {formatJalaliDate(
                        selectedDate,
                      )}
                    </span>
                  </div>

                  <div className="flex items-center justify-between pt-4">
                    <span className="text-xs text-white/30">
                      ساعت
                    </span>

                    <span className="text-sm font-medium">
                      {selectedSlot?.startTime}
                    </span>
                  </div>
                </div>

                <Link
                  href="/"
                  className="mt-6 flex min-h-13 items-center justify-center gap-2 rounded-full bg-white text-sm font-bold text-black"
                >
                  بازگشت به سایت
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Mobile continue bar */}
      {step === "slot" && (
        <div className="safe-bottom fixed inset-x-0 bottom-0 z-40 border-t border-black/8 bg-[#f3f0ea]/92 p-2.5 backdrop-blur-xl lg:hidden">
          <button
            type="button"
            disabled={!selectedSlot}
            onClick={continueToCustomer}
            className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-black text-sm font-bold text-white disabled:opacity-35"
          >
            {selectedSlot
              ? `ادامه با ساعت ${selectedSlot.startTime}`
              : "ابتدا یک ساعت انتخاب کن"}
            <ArrowLeft size={15} />
          </button>
        </div>
      )}
    </div>
  );
}