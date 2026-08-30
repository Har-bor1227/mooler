"use client";

import { Search, X } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

type Props = {
  currentQuery: string;
  currentStatus: string;
  currentDate: string;
};

const statuses = [
  {
    value: "ALL",
    label: "همه",
  },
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
];

export function BookingFilters({
  currentQuery,
  currentStatus,
  currentDate,
}: Props) {
  const router = useRouter();
  const searchParams =
    useSearchParams();

  const [query, setQuery] =
    useState(currentQuery);

  function navigate(
    values: {
      q?: string;
      status?: string;
      date?: string;
    },
  ) {
    const params =
      new URLSearchParams(
        searchParams.toString(),
      );

    if (values.q !== undefined) {
      if (values.q) {
        params.set(
          "q",
          values.q,
        );
      } else {
        params.delete("q");
      }
    }

    if (
      values.status !==
      undefined
    ) {
      if (
        values.status &&
        values.status !== "ALL"
      ) {
        params.set(
          "status",
          values.status,
        );
      } else {
        params.delete("status");
      }
    }

    if (
      values.date !==
      undefined
    ) {
      if (values.date) {
        params.set(
          "date",
          values.date,
        );
      } else {
        params.delete("date");
      }
    }

    router.push(
      `/admin/bookings?${params.toString()}`,
    );
  }

  function submitSearch(
    event: React.FormEvent,
  ) {
    event.preventDefault();

    navigate({
      q: query.trim(),
    });
  }

  const hasFilters =
    Boolean(
      currentQuery ||
        currentStatus ||
        currentDate,
    );

  return (
    <section className="rounded-[1.5rem] bg-white p-4 shadow-[0_10px_35px_rgba(0,0,0,0.03)]">
      <form
        onSubmit={submitSearch}
        className="flex gap-2"
      >
        <div className="relative min-w-0 flex-1">
          <Search
            size={15}
            className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-black/25"
          />

          <input
            value={query}
            onChange={(event) =>
              setQuery(
                event.target.value,
              )
            }
            placeholder="نام، موبایل یا کد پیگیری..."
            className="
              h-[50px]
              w-full
              rounded-[1rem]
              border border-black/[0.07]
              bg-[#f8f6f1]
              px-4 pr-11
              text-xs
              outline-none
              transition
              focus:border-black/20
              focus:bg-white
            "
          />
        </div>

        <button
          type="submit"
          className="
            flex h-[50px] w-[50px]
            shrink-0
            items-center justify-center
            rounded-[1rem]
            bg-black
            text-white
          "
          aria-label="جست‌وجو"
        >
          <Search size={16} />
        </button>
      </form>

      <div className="mt-4 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {statuses.map(
          (status) => (
            <button
              key={status.value}
              type="button"
              onClick={() =>
                navigate({
                  status:
                    status.value,
                })
              }
              className={`
                min-h-9
                shrink-0
                rounded-full
                border
                px-4
                text-[9px]
                font-medium
                transition
                ${
                  (currentStatus ||
                    "ALL") ===
                  status.value
                    ? "border-black bg-black text-white"
                    : "border-black/[0.07] bg-[#faf9f6] text-black/45"
                }
              `}
            >
              {status.label}
            </button>
          ),
        )}
      </div>

      <div className="mt-3 flex gap-2">
        <button
          type="button"
          onClick={() =>
            navigate({
              date: "today",
            })
          }
          className={`
            min-h-9 rounded-full
            px-4 text-[9px]
            ${
              currentDate ===
              "today"
                ? "bg-[#c7a56b]/15 text-[#80612f]"
                : "bg-black/[0.04] text-black/40"
            }
          `}
        >
          امروز
        </button>

        <button
          type="button"
          onClick={() =>
            navigate({
              date: "tomorrow",
            })
          }
          className={`
            min-h-9 rounded-full
            px-4 text-[9px]
            ${
              currentDate ===
              "tomorrow"
                ? "bg-[#c7a56b]/15 text-[#80612f]"
                : "bg-black/[0.04] text-black/40"
            }
          `}
        >
          فردا
        </button>

        {hasFilters && (
          <button
            type="button"
            onClick={() =>
              router.push(
                "/admin/bookings",
              )
            }
            className="mr-auto flex min-h-9 items-center gap-1.5 rounded-full bg-red-50 px-4 text-[9px] text-red-600"
          >
            پاک کردن
            <X size={12} />
          </button>
        )}
      </div>
    </section>
  );
}