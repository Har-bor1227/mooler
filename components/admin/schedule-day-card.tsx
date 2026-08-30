"use client";

import {
  useState,
  useTransition,
} from "react";
import {
  Check,
  Clock3,
  LoaderCircle,
  Power,
} from "lucide-react";

import {
  updateWorkingDay,
} from "@/app/admin/schedule/actions";

type Weekday =
  | "SATURDAY"
  | "SUNDAY"
  | "MONDAY"
  | "TUESDAY"
  | "WEDNESDAY"
  | "THURSDAY"
  | "FRIDAY";

type Props = {
  weekday: Weekday;
  label: string;
  enabled: boolean;
  startTime: string;
  endTime: string;
};

export function ScheduleDayCard({
  weekday,
  label,
  enabled: initialEnabled,
  startTime: initialStart,
  endTime: initialEnd,
}: Props) {
  const [
    enabled,
    setEnabled,
  ] = useState(initialEnabled);

  const [
    startTime,
    setStartTime,
  ] = useState(initialStart);

  const [
    endTime,
    setEndTime,
  ] = useState(initialEnd);

  const [
    isPending,
    startTransition,
  ] = useTransition();

  const [message, setMessage] =
    useState("");

  function save() {
    setMessage("");

    startTransition(async () => {
      const result =
        await updateWorkingDay({
          weekday,
          enabled,
          startTime,
          endTime,
        });

      if (!result.ok) {
        setMessage(result.message);
        return;
      }

      setMessage("ذخیره شد.");
    });
  }

  return (
    <article
      className={`
        rounded-[1.5rem]
        border
        p-4
        transition-all duration-300
        sm:p-5
        ${
          enabled
            ? "border-black/[0.07] bg-white"
            : "border-black/[0.05] bg-black/[0.025]"
        }
      `}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <span className="text-[9px] text-black/25">
            {weekday}
          </span>

          <h3 className="mt-1 text-base font-bold">
            {label}
          </h3>
        </div>

        <button
          type="button"
          disabled={isPending}
          onClick={() => {
            setEnabled((value) => !value);
            setMessage("");
          }}
          className={`
            relative flex h-9 w-16
            items-center rounded-full
            p-1
            transition-colors duration-300
            ${
              enabled
                ? "bg-black"
                : "bg-black/10"
            }
          `}
          aria-pressed={enabled}
          aria-label={
            enabled
              ? `غیرفعال کردن ${label}`
              : `فعال کردن ${label}`
          }
        >
          <span
            className={`
              flex h-7 w-7 items-center justify-center
              rounded-full
              bg-white
              shadow-sm
              transition-transform duration-300
              ${
                enabled
                  ? "-translate-x-7"
                  : "translate-x-0"
              }
            `}
          >
            {enabled ? (
              <Check
                size={12}
                className="text-black"
              />
            ) : (
              <Power
                size={12}
                className="text-black/30"
              />
            )}
          </span>
        </button>
      </div>

      {enabled ? (
        <div className="mt-5 grid grid-cols-2 gap-2">
          <div>
            <label
              htmlFor={`${weekday}-start`}
              className="mb-2 block text-[9px] text-black/35"
            >
              شروع
            </label>

            <div className="relative">
              <Clock3
                size={14}
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-black/25"
              />

              <input
                id={`${weekday}-start`}
                type="time"
                value={startTime}
                onChange={(event) => {
                  setStartTime(
                    event.target.value,
                  );
                  setMessage("");
                }}
                className="
                  h-[50px] w-full
                  rounded-[1rem]
                  border border-black/[0.08]
                  bg-[#f8f6f1]
                  px-4 pr-10
                  text-sm
                  outline-none
                  transition
                  focus:border-black/25
                  focus:bg-white
                "
              />
            </div>
          </div>

          <div>
            <label
              htmlFor={`${weekday}-end`}
              className="mb-2 block text-[9px] text-black/35"
            >
              پایان
            </label>

            <div className="relative">
              <Clock3
                size={14}
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-black/25"
              />

              <input
                id={`${weekday}-end`}
                type="time"
                value={endTime}
                onChange={(event) => {
                  setEndTime(
                    event.target.value,
                  );
                  setMessage("");
                }}
                className="
                  h-[50px] w-full
                  rounded-[1rem]
                  border border-black/[0.08]
                  bg-[#f8f6f1]
                  px-4 pr-10
                  text-sm
                  outline-none
                  transition
                  focus:border-black/25
                  focus:bg-white
                "
              />
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-5 rounded-[1rem] bg-black/[0.035] px-4 py-3 text-xs text-black/35">
          این روز تعطیل است.
        </div>
      )}

      <div className="mt-4 flex items-center justify-between gap-3 border-t border-black/[0.06] pt-4">
        <span className="text-[9px] text-emerald-700">
          {message}
        </span>

        <button
          type="button"
          onClick={save}
          disabled={isPending}
          className="
            inline-flex min-h-10
            items-center justify-center gap-2
            rounded-full
            bg-black
            px-4
            text-[10px] font-bold text-white
            transition
            hover:-translate-y-0.5
            active:scale-[0.98]
            disabled:pointer-events-none
            disabled:opacity-40
          "
        >
          {isPending ? (
            <>
              <LoaderCircle
                size={13}
                className="animate-spin"
              />
              ذخیره
            </>
          ) : (
            "ذخیره تغییرات"
          )}
        </button>
      </div>
    </article>
  );
}