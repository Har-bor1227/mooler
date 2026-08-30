"use client";

import {
  ArrowRight,
  Check,
  Clipboard,
  CreditCard,
  LoaderCircle,
} from "lucide-react";

import { BookingSummary } from "@/components/booking/booking-summary";

type PaymentCard = {
  id: number;
  title: string;
  cardNumber: string;
  holderName: string | null;
  bankName: string | null;
};

type PaymentStepProps = {
  cards: PaymentCard[];
  selectedCardId: number;
  trackingCode: string;

  dateLabel: string;
  time: string;
  priceTomans: number;

  error: string;
  submitting: boolean;

  onSelectCard: (id: number) => void;
  onTrackingCodeChange: (
    value: string,
  ) => void;

  onBack: () => void;
  onSubmit: () => void;
};

function formatPrice(value: number) {
  return new Intl.NumberFormat(
    "fa-IR",
  ).format(value);
}

function normalizeCardNumber(value: string) {
  return value.replace(/\D/g, "");
}

function formatCardNumber(value: string) {
  const digits =
    normalizeCardNumber(value);

  if (digits.length !== 16) {
    return value;
  }

  return `${digits.slice(0, 4)} ${digits.slice(
    4,
    8,
  )} ${digits.slice(8, 12)} ${digits.slice(
    12,
    16,
  )}`;
}

async function copyCardNumber(
  cardNumber: string,
) {
  try {
    await navigator.clipboard.writeText(
      normalizeCardNumber(cardNumber),
    );
  } catch {
    // Optional enhancement.
  }
}

export function PaymentStep({
  cards,
  selectedCardId,
  trackingCode,
  dateLabel,
  time,
  priceTomans,
  error,
  submitting,
  onSelectCard,
  onTrackingCodeChange,
  onBack,
  onSubmit,
}: PaymentStepProps) {
  const hasCard =
    cards.length > 0 && selectedCardId > 0;

  return (
    <div className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
      <div className="order-2 lg:order-1">
        <BookingSummary
          dateLabel={dateLabel}
          time={time}
          priceTomans={priceTomans}
        />

        <div className="mt-3 hidden rounded-[1.5rem] bg-black p-5 text-white lg:block">
          <div className="flex items-center gap-2 text-[#dec79f]">
            <CreditCard size={15} />

            <span className="text-[9px] font-medium">
              PAYMENT REVIEW
            </span>
          </div>

          <p className="mt-3 text-sm leading-7 text-white/50">
            بعد از ثبت کد پیگیری، تراکنش شما توسط مولر بررسی
            و نوبت تأیید می‌شود.
          </p>
        </div>
      </div>

      <div className="order-1 rounded-[1.75rem] bg-white p-5 shadow-[0_15px_60px_rgba(0,0,0,0.045)] sm:p-7 lg:order-2">
        <div className="flex items-start gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-black text-white">
            <CreditCard size={17} />
          </div>

          <div>
            <span className="text-[9px] tracking-[0.08em] text-black/30">
              STEP 03
            </span>

            <h2 className="mt-1 text-xl font-bold tracking-[-0.03em]">
              پرداخت
            </h2>

            <p className="mt-1 text-xs leading-6 text-black/35">
              مبلغ را واریز کن و کد پیگیری را ثبت کن.
            </p>
          </div>
        </div>

        <div className="mt-6 rounded-[1.35rem] bg-[#f3f0ea] p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs text-black/40">
              مبلغ قابل پرداخت
            </span>

            <strong className="text-lg">
              {formatPrice(priceTomans)}
              <span className="mr-1 text-[9px] font-normal text-black/35">
                تومان
              </span>
            </strong>
          </div>

          <div className="mt-3 border-t border-black/[0.06] pt-3 text-[10px] leading-6 text-black/40">
            لطفاً مبلغ را به کارت زیر واریز کنید و
            سپس کد پیگیری را وارد کنید.
          </div>
        </div>

        <div className="mt-6">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs font-bold">
              کارت پرداخت
            </span>

            <span className="text-[9px] text-black/25">
              یکی را انتخاب کن
            </span>
          </div>

          {cards.length === 0 ? (
            <div className="rounded-[1.3rem] border border-red-200 bg-red-50 p-4 text-xs leading-6 text-red-700">
              هنوز کارت بانکی برای پرداخت تنظیم نشده است.
            </div>
          ) : (
            <div className="space-y-2">
              {cards.map((card) => {
                const selected =
                  card.id === selectedCardId;

                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() =>
                      onSelectCard(card.id)
                    }
                    className={`
                      w-full
                      rounded-[1.35rem]
                      border
                      p-4
                      text-right
                      transition-all duration-300
                      ${
                        selected
                          ? "border-black bg-black text-white shadow-[0_12px_30px_rgba(0,0,0,0.12)]"
                          : "border-black/[0.07] bg-[#faf9f6]"
                      }
                    `}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span
                            className={`
                              text-[9px]
                              ${
                                selected
                                  ? "text-white/35"
                                  : "text-black/30"
                              }
                            `}
                          >
                            {card.bankName ||
                              "کارت بانکی"}
                          </span>

                          {card.title && (
                            <span
                              className={`
                                text-[8px]
                                ${
                                  selected
                                    ? "text-white/25"
                                    : "text-black/20"
                                }
                              `}
                            >
                              {card.title}
                            </span>
                          )}
                        </div>

                        <span
                          dir="ltr"
                          className="mt-3 block break-all text-[15px] font-bold tracking-[0.1em]"
                        >
                          {formatCardNumber(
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
                          flex h-7 w-7 shrink-0 items-center justify-center
                          rounded-full
                          ${
                            selected
                              ? "bg-white text-black"
                              : "bg-black/[0.06] text-black/10"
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
                        role="button"
                        tabIndex={0}
                        onClick={(event) => {
                          event.stopPropagation();
                          void copyCardNumber(
                            card.cardNumber,
                          );
                        }}
                        onKeyDown={(event) => {
                          if (
                            event.key ===
                              "Enter" ||
                            event.key === " "
                          ) {
                            event.preventDefault();
                            event.stopPropagation();
                            void copyCardNumber(
                              card.cardNumber,
                            );
                          }
                        }}
                        className="mt-4 flex min-h-9 items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.06] text-[9px] text-white/55"
                      >
                        <Clipboard size={12} />
                        کپی شماره کارت
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          )}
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
            value={trackingCode}
            onChange={(event) =>
              onTrackingCodeChange(
                event.target.value,
              )
            }
            inputMode="numeric"
            autoComplete="off"
            dir="ltr"
            placeholder="مثلاً 123456789"
            className="
              h-[54px] w-full
              rounded-[1.05rem]
              border border-black/[0.08]
              bg-[#faf9f6]
              px-4
              text-left
              text-sm
              outline-none
              transition-all duration-200
              placeholder:text-black/20
              focus:border-black/30
              focus:bg-white
              focus:shadow-[0_0_0_4px_rgba(0,0,0,0.035)]
            "
          />
        </div>

        <div className="mt-5 rounded-[1.25rem] border border-[#c7a56b]/20 bg-[#c7a56b]/[0.07] p-4">
          <p className="text-xs leading-7 text-black/55">
            لطفاً واریز خود را انجام دهید و سپس کد پیگیری
            تراکنش را در کادر بالا وارد کنید. پس از ارسال،
            تراکنش توسط مولر بررسی می‌شود.
          </p>
        </div>

        {error && (
          <div
            role="alert"
            className="mt-5 rounded-[1rem] border border-red-200 bg-red-50 px-4 py-3 text-xs leading-6 text-red-700"
          >
            {error}
          </div>
        )}

        <div className="mt-7 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={onBack}
            disabled={submitting}
            className="
              flex min-h-[52px]
              items-center justify-center gap-2
              rounded-full
              border border-black/10
              text-xs font-medium
              transition
              active:scale-[0.98]
              disabled:opacity-40
            "
          >
            <ArrowRight size={15} />
            بازگشت
          </button>

          <button
            type="button"
            onClick={onSubmit}
            disabled={
              submitting ||
              !trackingCode.trim() ||
              !hasCard
            }
            className="
              flex min-h-[52px]
              items-center justify-center gap-2
              rounded-full
              bg-black
              text-xs font-bold text-white
              transition
              active:scale-[0.98]
              disabled:cursor-not-allowed
              disabled:opacity-35
            "
          >
            {submitting ? (
              <>
                <LoaderCircle
                  size={15}
                  className="animate-spin"
                />
                در حال ثبت
              </>
            ) : (
              <>
                ارسال درخواست
                <Check size={15} />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}