"use client";

import {
  useState,
  useTransition,
} from "react";
import {
  Clock3,
  Coins,
  LoaderCircle,
  Save,
} from "lucide-react";

import {
  updateBookingSettings,
} from "@/app/admin/schedule/actions";

type Props = {
  durationMinutes: number;
  priceTomans: number;
  bookingWindowDays: number;
};

function formatPrice(
  value: number,
) {
  return new Intl.NumberFormat(
    "fa-IR",
  ).format(value);
}

export function SettingsCard({
  durationMinutes: initialDuration,
  priceTomans: initialPrice,
  bookingWindowDays:
    initialWindow,
}: Props) {
  const [
    duration,
    setDuration,
  ] = useState(
    String(initialDuration),
  );

  const [
    price,
    setPrice,
  ] = useState(
    String(initialPrice),
  );

  const [
    windowDays,
    setWindowDays,
  ] = useState(
    String(initialWindow),
  );

  const [
    pending,
    startTransition,
  ] = useTransition();

  const [message, setMessage] =
    useState("");

  function save() {
    setMessage("");

    const durationValue =
      Number(duration);

    const priceValue =
      Number(price);

    const windowValue =
      Number(windowDays);

    if (
      !Number.isInteger(
        durationValue,
      ) ||
      !Number.isInteger(
        priceValue,
      ) ||
      !Number.isInteger(
        windowValue,
      )
    ) {
      setMessage(
        "مقادیر واردشده معتبر نیستند.",
      );
      return;
    }

    startTransition(async () => {
      const result =
        await updateBookingSettings({
          appointmentDurationMinutes:
            durationValue,
          defaultPriceTomans:
            priceValue,
          bookingWindowDays:
            windowValue,
        });

      if (!result.ok) {
        setMessage(result.message);
        return;
      }

      setMessage("تنظیمات ذخیره شد.");
    });
  }

  return (
    <section className="rounded-[1.75rem] bg-[#0a0a0c] p-5 text-white shadow-[0_20px_70px_rgba(0,0,0,0.1)] sm:p-6">
      <div className="flex items-start gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/[0.07] text-[#dec79f]">
          <Clock3 size={17} />
        </div>

        <div>
          <span className="text-[9px] tracking-[0.1em] text-white/25">
            BOOKING SETTINGS
          </span>

          <h2 className="mt-1 text-xl font-bold">
            تنظیمات نوبت
          </h2>

          <p className="mt-1 text-xs leading-6 text-white/35">
            این مقادیر مستقیماً روی سیستم رزرو سایت اعمال می‌شوند.
          </p>
        </div>
      </div>

      <div className="mt-7 grid gap-3 sm:grid-cols-3">
        <div>
          <label
            htmlFor="appointment-duration"
            className="mb-2 block text-[9px] text-white/35"
          >
            مدت هر نوبت
          </label>

          <div className="relative">
            <input
              id="appointment-duration"
              type="number"
              min={10}
              max={180}
              step={5}
              value={duration}
              onChange={(event) => {
                setDuration(
                  event.target.value,
                );
                setMessage("");
              }}
              className="
                h-[52px] w-full
                rounded-[1rem]
                border border-white/10
                bg-white/[0.045]
                px-4
                pl-14
                text-sm
                text-white
                outline-none
                transition
                focus:border-white/25
              "
            />

            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[9px] text-white/25">
              دقیقه
            </span>
          </div>
        </div>

        <div>
          <label
            htmlFor="booking-price"
            className="mb-2 block text-[9px] text-white/35"
          >
            هزینه اصلاح
          </label>

          <div className="relative">
            <Coins
              size={14}
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-white/20"
            />

            <input
              id="booking-price"
              type="number"
              min={0}
              step={50000}
              value={price}
              onChange={(event) => {
                setPrice(
                  event.target.value,
                );
                setMessage("");
              }}
              className="
                h-[52px] w-full
                rounded-[1rem]
                border border-white/10
                bg-white/[0.045]
                px-4 pr-10
                text-sm
                text-white
                outline-none
                transition
                focus:border-white/25
              "
            />
          </div>

          <span className="mt-2 block text-[8px] text-white/20">
            {formatPrice(
              Number(price) || 0,
            )}{" "}
            تومان
          </span>
        </div>

        <div>
          <label
            htmlFor="booking-window"
            className="mb-2 block text-[9px] text-white/35"
          >
            افق رزرو
          </label>

          <div className="relative">
            <input
              id="booking-window"
              type="number"
              min={1}
              max={30}
              value={windowDays}
              onChange={(event) => {
                setWindowDays(
                  event.target.value,
                );
                setMessage("");
              }}
              className="
                h-[52px] w-full
                rounded-[1rem]
                border border-white/10
                bg-white/[0.045]
                px-4
                pl-12
                text-sm
                text-white
                outline-none
                transition
                focus:border-white/25
              "
            />

            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[9px] text-white/25">
              روز
            </span>
          </div>

          <span className="mt-2 block text-[8px] text-white/20">
            مثال: ۷ یعنی یک هفته آینده
          </span>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3 border-t border-white/[0.07] pt-5 sm:flex-row sm:items-center sm:justify-between">
        <span className="text-[9px] text-emerald-300/70">
          {message}
        </span>

        <button
          type="button"
          onClick={save}
          disabled={pending}
          className="
            flex min-h-11
            items-center justify-center gap-2
            rounded-full
            bg-white
            px-5
            text-xs font-bold text-black
            transition
            hover:-translate-y-0.5
            active:scale-[0.98]
            disabled:pointer-events-none
            disabled:opacity-40
          "
        >
          {pending ? (
            <>
              <LoaderCircle
                size={14}
                className="animate-spin"
              />
              در حال ذخیره...
            </>
          ) : (
            <>
              <Save size={14} />
              ذخیره تنظیمات
            </>
          )}
        </button>
      </div>
    </section>
  );
}