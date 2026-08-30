import type { Metadata } from "next";

import {
  Plus,
  SlidersHorizontal,
} from "lucide-react";
import {
  BookingsPageActions,
} from "@/components/admin/bookings-page-actions";

import {
  BookingFilters,
} from "@/components/admin/booking-filters";

import {
  BookingCard,
} from "@/components/admin/booking-card";

import {
  prisma,
} from "@/lib/db/prisma";

import {
  addCalendarDays,
  getTehranDateKey,
} from "@/lib/dates/tehran";

import {
  format,
} from "date-fns-jalali";
import {
  BookingCardWithEdit,
} from "@/components/admin/booking-card-with-edit";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "نوبت‌ها | پنل مولر",
};

type SearchParams = {
  q?: string;
  status?: string;
  date?: string;
};

function dateKeyToDate(
  key: string,
) {
  const [year, month, day] =
    key.split("-").map(Number);

  return new Date(
    Date.UTC(
      year,
      month - 1,
      day,
      12,
    ),
  );
}

function formatJalali(
  key: string,
) {
  return format(
    dateKeyToDate(key),
    "EEEE d MMMM yyyy",
  );
}

export default async function AdminBookingsPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params =
    await searchParams;

  const today =
    getTehranDateKey();

  const tomorrow =
    addCalendarDays(
      today,
      1,
    );

  const selectedDate =
    params.date === "tomorrow"
      ? tomorrow
      : params.date === "today"
        ? today
        : params.date &&
            /^\d{4}-\d{2}-\d{2}$/.test(
              params.date,
            )
          ? params.date
          : today;

  const selectedDateValue =
    dateKeyToDate(
      selectedDate,
    );

  const q =
    params.q?.trim() ?? "";

  const status =
    params.status?.trim() ?? "";

  const allowedStatuses = [
    "PENDING_PAYMENT",
    "PAYMENT_REVIEW",
    "CONFIRMED",
    "REJECTED",
    "CANCELLED",
    "COMPLETED",
  ] as const;

  const validStatus =
    allowedStatuses.includes(
      status as (typeof allowedStatuses)[number],
    )
      ? status
      : "";

  const bookings =
    await prisma.booking.findMany({
      where: {
        bookingDate:
          selectedDateValue,

        ...(validStatus
          ? {
              status: validStatus as never,
            }
          : {}),

        ...(q
          ? {
              OR: [
                {
                  customerFirstName: {
                    contains: q,
                    mode: "insensitive",
                  },
                },
                {
                  customerLastName: {
                    contains: q,
                    mode: "insensitive",
                  },
                },
                {
                  phone: {
                    contains: q,
                    mode: "insensitive",
                  },
                },
                {
                  payment: {
                    trackingCode: {
                      contains: q,
                      mode: "insensitive",
                    },
                  },
                },
              ],
            }
          : {}),
      },

      include: {
        payment: true,
      },

      orderBy: {
        startTime: "asc",
      },
    });

  const settings =
    await prisma.bookingSettings.findUnique({
      where: {
        id: 1,
      },
      select: {
        defaultPriceTomans: true,
        appointmentDurationMinutes: true,
      },
    });

  const bookingSettings =
    settings ?? {
      defaultPriceTomans: 0,
      appointmentDurationMinutes: 30,
    };

  const dayOfWeek =
    new Intl.DateTimeFormat(
      "en-US",
      {
        timeZone: "Asia/Tehran",
        weekday: "long",
      },
    ).format(
      selectedDateValue,
    );

  const weekdayMap = {
    Saturday: "SATURDAY",
    Sunday: "SUNDAY",
    Monday: "MONDAY",
    Tuesday: "TUESDAY",
    Wednesday: "WEDNESDAY",
    Thursday: "THURSDAY",
    Friday: "FRIDAY",
  } as const;

  const workingDay =
    await prisma.workingDay.findUnique({
      where: {
        weekday:
          weekdayMap[
            dayOfWeek as keyof typeof weekdayMap
          ],
      },
    });

  let manualSlots: {
    date: string;
    startTime: string;
    endTime: string;
    slotKey: string;
  }[] = [];

  if (
    workingDay?.enabled &&
    !params.q &&
    !validStatus
  ) {
    const bookingsForSlots =
      await prisma.booking.findMany({
        where: {
          bookingDate:
            selectedDateValue,
          status: {
            notIn: [
              "REJECTED",
              "CANCELLED",
            ],
          },
        },
        select: {
          slotKey: true,
        },
      });

    const blocked =
      await prisma.blockedDate.findUnique({
        where: {
          date: selectedDateValue,
        },
      });

    if (!blocked) {
      const parseTime = (
        value: string,
      ) => {
        const [hours, minutes] =
          value
            .split(":")
            .map(Number);

        return hours * 60 + minutes;
      };

      const toTime = (
        total: number,
      ) => {
        const hours =
          Math.floor(
            total / 60,
          );

        const minutes =
          total % 60;

        return `${String(hours).padStart(
          2,
          "0",
        )}:${String(minutes).padStart(
          2,
          "0",
        )}`;
      };

      const booked =
        new Set(
          bookingsForSlots.map(
            (item) =>
              item.slotKey,
          ),
        );

      const start =
        parseTime(
          workingDay.startTime,
        );

      const end =
        parseTime(
          workingDay.endTime,
        );

      for (
        let current = start;
        current +
          bookingSettings.appointmentDurationMinutes <=
          end;
        current +=
          bookingSettings.appointmentDurationMinutes
      ) {
        const startTime =
          toTime(current);

        const endTime =
          toTime(
            current +
              bookingSettings.appointmentDurationMinutes,
          );

        const slotKey =
          `${selectedDate}_${startTime}`;

        if (
          !booked.has(
            slotKey,
          )
        ) {
          manualSlots.push({
            date:
              selectedDate,
            startTime,
            endTime,
            slotKey,
          });
        }
      }
    }
  }

  return (
    <div className="pb-8">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="text-[9px] font-semibold tracking-[0.1em] text-black/30">
            BOOKING MANAGEMENT
          </span>

          <h1 className="mt-2 text-[clamp(2rem,7vw,4rem)] font-bold leading-none tracking-[-0.055em]">
            نوبت‌ها
          </h1>

          <p className="mt-3 text-xs leading-7 text-black/35 sm:text-sm">
            {formatJalali(
              selectedDate,
            )}
          </p>
        </div>

<div className="flex gap-2">
  <BookingsPageActions
    date={selectedDate}
    defaultPrice={
      bookingSettings.defaultPriceTomans
    }
    slots={manualSlots}
  />
</div>
      </div>

      <div className="mb-5">
        <BookingFilters
          currentQuery={
            q
          }
          currentStatus={
            validStatus
          }
          currentDate={
            params.date ?? ""
          }
        />
      </div>

      <div className="mb-5 flex items-center justify-between">
        <span className="text-[10px] text-black/30">
          {bookings.length} نوبت
        </span>

        <span className="text-[9px] text-black/25">
          {selectedDate ===
          today
            ? "امروز"
            : "فردا"}
        </span>
      </div>

      {bookings.length ===
      0 ? (
        <div className="rounded-[1.7rem] bg-white p-8 text-center shadow-[0_12px_40px_rgba(0,0,0,0.03)]">
          <p className="text-sm font-medium text-black/50">
            نوبتی پیدا نشد.
          </p>

          <p className="mt-2 text-[10px] leading-6 text-black/30">
            فیلترها را تغییر بده یا یک روز دیگر را انتخاب کن.
          </p>
        </div>
      ) : (
        <div className="grid gap-3 xl:grid-cols-2">
          {bookings.map(
            (booking) => (
<BookingCardWithEdit
  key={booking.id}
  id={booking.id}
  date={selectedDate}
  firstName={
    booking.customerFirstName
  }
  lastName={
    booking.customerLastName
  }
  phone={
    booking.phone
  }
  startTime={
    booking.startTime
  }
  endTime={
    booking.endTime
  }
  priceTomans={
    booking.priceTomans
  }
  status={
    booking.status
  }
  trackingCode={
    booking.payment
      ?.trackingCode
  }
  paymentStatus={
    booking.payment
      ?.status
  }
  notes={
    booking.notes
  }
/>
            ),
          )}
        </div>
      )}

      {/* Free slots summary */}
      {!q &&
        !validStatus &&
        manualSlots.length >
          0 && (
          <section className="mt-5 rounded-[1.7rem] bg-[#0a0a0c] p-5 text-white">
            <div className="flex items-end justify-between">
              <div>
                <span className="text-[9px] text-white/25">
                  AVAILABLE
                </span>

                <h2 className="mt-1 text-lg font-bold">
                  ساعت‌های آزاد
                </h2>
              </div>

              <span className="text-2xl font-bold">
                {manualSlots.length}
              </span>
            </div>

            <div className="mt-4 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {manualSlots.map(
                (slot) => (
                  <span
                    key={
                      slot.slotKey
                    }
                    className="flex min-h-9 shrink-0 items-center rounded-full border border-white/10 bg-white/[0.05] px-4 text-[10px] text-white/55"
                  >
                    {slot.startTime}
                  </span>
                ),
              )}
            </div>
          </section>
        )}
    </div>
  );
}