"use client";

import {
  ArrowLeft,
  ArrowRight,
  UserRound,
} from "lucide-react";

import { BookingSummary } from "@/components/booking/booking-summary";

type CustomerStepProps = {
  firstName: string;
  lastName: string;
  phone: string;

  dateLabel: string;
  time: string;
  priceTomans: number;

  error: string;

  onFirstNameChange: (
    value: string,
  ) => void;

  onLastNameChange: (
    value: string,
  ) => void;

  onPhoneChange: (
    value: string,
  ) => void;

  onBack: () => void;
  onContinue: () => void;
};

export function CustomerStep({
  firstName,
  lastName,
  phone,
  dateLabel,
  time,
  priceTomans,
  error,
  onFirstNameChange,
  onLastNameChange,
  onPhoneChange,
  onBack,
  onContinue,
}: CustomerStepProps) {
  return (
    <div className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
      <div className="order-2 lg:order-1">
        <BookingSummary
          dateLabel={dateLabel}
          time={time}
          priceTomans={priceTomans}
        />

        <div className="mt-3 hidden rounded-[1.5rem] bg-black p-5 text-white lg:block">
          <span className="text-[9px] text-white/35">
            YOUR INFORMATION
          </span>

          <p className="mt-2 text-sm leading-7 text-white/55">
            شماره موبایل شما فقط برای پیگیری وضعیت نوبت
            استفاده می‌شود.
          </p>
        </div>
      </div>

      <div className="order-1 rounded-[1.75rem] bg-white p-5 shadow-[0_15px_60px_rgba(0,0,0,0.045)] sm:p-7 lg:order-2">
        <div className="flex items-start gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-black text-white">
            <UserRound size={17} />
          </div>

          <div>
            <span className="text-[9px] tracking-[0.08em] text-black/30">
              STEP 02
            </span>

            <h2 className="mt-1 text-xl font-bold tracking-[-0.03em]">
              اطلاعاتت
            </h2>

            <p className="mt-1 text-xs leading-6 text-black/35">
              برای ثبت نوبت این اطلاعات را وارد کن.
            </p>
          </div>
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
                onFirstNameChange(
                  event.target.value,
                )
              }
              autoComplete="given-name"
              placeholder="مثلاً علی"
              className="
                h-[54px] w-full
                rounded-[1.05rem]
                border border-black/[0.08]
                bg-[#faf9f6]
                px-4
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
                onLastNameChange(
                  event.target.value,
                )
              }
              autoComplete="family-name"
              placeholder="مثلاً رضایی"
              className="
                h-[54px] w-full
                rounded-[1.05rem]
                border border-black/[0.08]
                bg-[#faf9f6]
                px-4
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

          <div>
            <label
              htmlFor="phone"
              className="mb-2 block text-xs font-medium text-black/55"
            >
              شماره موبایل
            </label>

            <input
              id="phone"
              value={phone}
              onChange={(event) =>
                onPhoneChange(
                  event.target.value,
                )
              }
              inputMode="numeric"
              autoComplete="tel"
              dir="ltr"
              placeholder="09xxxxxxxxx"
              maxLength={11}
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

            <p className="mt-2 text-[9px] leading-5 text-black/25">
              مثال: 09123456789
            </p>
          </div>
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
            className="
              flex min-h-[52px]
              items-center justify-center gap-2
              rounded-full
              border border-black/10
              text-xs font-medium
              transition
              active:scale-[0.98]
            "
          >
            <ArrowRight size={15} />
            بازگشت
          </button>

          <button
            type="button"
            onClick={onContinue}
            className="
              flex min-h-[52px]
              items-center justify-center gap-2
              rounded-full
              bg-black
              text-xs font-bold text-white
              transition
              hover:-translate-y-0.5
              active:scale-[0.98]
            "
          >
            ادامه
            <ArrowLeft size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}