import type { Metadata } from "next";

import { prisma } from "@/lib/db/prisma";
import { getTehranDateKey, addCalendarDays } from "@/lib/dates/tehran";

import {
  SettingsCard,
} from "@/components/admin/settings-card";

import {
  ScheduleDayCard,
} from "@/components/admin/schedule-day-card";

import {
  ScheduleCalendar,
} from "@/components/admin/schedule-calendar";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "برنامه کاری | پنل مولر",
};

const weekdayLabels = {
  SATURDAY: "شنبه",
  SUNDAY: "یکشنبه",
  MONDAY: "دوشنبه",
  TUESDAY: "سه‌شنبه",
  WEDNESDAY: "چهارشنبه",
  THURSDAY: "پنجشنبه",
  FRIDAY: "جمعه",
} as const;

const weekdayOrder = [
  "SATURDAY",
  "SUNDAY",
  "MONDAY",
  "TUESDAY",
  "WEDNESDAY",
  "THURSDAY",
  "FRIDAY",
] as const;

export default async function SchedulePage() {
  const todayKey =
    getTehranDateKey();

  const futureEnd =
    addCalendarDays(
      todayKey,
      30,
    );

  const [
    settings,
    workingDays,
    blockedDates,
  ] = await Promise.all([
    prisma.bookingSettings.findUnique({
      where: {
        id: 1,
      },
    }),

    prisma.workingDay.findMany({
      orderBy: {
        id: "asc",
      },
    }),

    prisma.blockedDate.findMany({
      where: {
        date: {
          gte: new Date(
            `${todayKey}T12:00:00.000Z`,
          ),
          lte: new Date(
            `${futureEnd}T12:00:00.000Z`,
          ),
        },
      },
      orderBy: {
        date: "asc",
      },
    }),
  ]);

  const workingDayMap =
    new Map(
      workingDays.map(
        (day) => [
          day.weekday,
          day,
        ],
      ),
    );

  const calendarDays =
    Array.from(
      { length: 14 },
      (_, index) =>
        addCalendarDays(
          todayKey,
          index,
        ),
    );

  return (
    <div className="pb-8">
      <div className="mb-7">
        <span className="text-[9px] font-semibold tracking-[0.1em] text-black/30">
          SCHEDULE MANAGEMENT
        </span>

        <h1 className="mt-2 text-[clamp(2rem,7vw,4rem)] font-bold leading-none tracking-[-0.055em]">
          برنامه کاری
        </h1>

        <p className="mt-3 max-w-xl text-xs leading-7 text-black/35 sm:text-sm">
          زمان‌های کاری، مدت هر نوبت و روزهای بسته را از یکجا مدیریت
          کن.
        </p>
      </div>

      <div className="space-y-5">
        <SettingsCard
          durationMinutes={
            settings
              ?.appointmentDurationMinutes ??
            30
          }
          priceTomans={
            settings?.defaultPriceTomans ??
            0
          }
          bookingWindowDays={
            settings?.bookingWindowDays ??
            7
          }
        />

        <section className="rounded-[1.75rem] bg-white p-5 shadow-[0_12px_40px_rgba(0,0,0,0.035)] sm:p-6">
          <div className="mb-6">
            <span className="text-[9px] tracking-[0.08em] text-black/25">
              WEEKLY HOURS
            </span>

            <h2 className="mt-1 text-xl font-bold">
              روزهای کاری
            </h2>

            <p className="mt-2 text-xs leading-6 text-black/35">
              برای هر روز مشخص کن چه ساعتی نوبت‌دهی فعال باشد.
            </p>
          </div>

          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {weekdayOrder.map(
              (weekday) => {
                const day =
                  workingDayMap.get(
                    weekday,
                  );

                return (
                  <ScheduleDayCard
                    key={weekday}
                    weekday={weekday}
                    label={
                      weekdayLabels[
                        weekday
                      ]
                    }
                    enabled={
                      day?.enabled ??
                      false
                    }
                    startTime={
                      day?.startTime ??
                      "09:00"
                    }
                    endTime={
                      day?.endTime ??
                      "18:00"
                    }
                  />
                );
              },
            )}
          </div>
        </section>

        <ScheduleCalendar
          blockedDates={blockedDates.map(
            (item) => ({
              id: item.id,
              date: item.date
                .toISOString()
                .slice(0, 10),
              reason: item.reason,
            }),
          )}
          calendarDays={calendarDays}
        />
      </div>
    </div>
  );
}