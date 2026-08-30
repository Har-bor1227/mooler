import {
  BookingStatus,
  Prisma,
} from "@/generated/prisma/client";

import { prisma } from "@/lib/db/prisma";
import {
  addCalendarDays,
  dateKeyToDate,
  getTehranDateKey,
  getTehranMinutes,
  getWeekdayForTehranDate,
} from "@/lib/dates/tehran";

export type BookingSlot = {
  date: string;
  startTime: string;
  endTime: string;
  slotKey: string;
};

function timeToMinutes(value: string) {
  const [hours, minutes] = value
    .split(":")
    .map(Number);

  return hours * 60 + minutes;
}

function minutesToTime(totalMinutes: number) {
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  return `${String(hours).padStart(2, "0")}:${String(
    minutes,
  ).padStart(2, "0")}`;
}

function createSlotKey(
  date: string,
  startTime: string,
) {
  return `${date}_${startTime}`;
}

export async function getBookingDays() {
  const [settings] = await Promise.all([
    prisma.bookingSettings.findUnique({
      where: {
        id: 1,
      },
    }),
    prisma.workingDay.findMany(),
  ]);

  if (!settings) {
    throw new Error(
      "Booking settings have not been configured.",
    );
  }

  const today = getTehranDateKey();

  return Array.from(
    {
      length: settings.bookingWindowDays,
    },
    (_, index) => {
      const dateKey = addCalendarDays(today, index);
      const date = dateKeyToDate(dateKey);

      return {
        dateKey,
        weekday: getWeekdayForTehranDate(date),
      };
    },
  );
}

export async function getAvailableSlots(
  dateKey: string,
) {
  const settings =
    await prisma.bookingSettings.findUnique({
      where: {
        id: 1,
      },
    });

  if (!settings) {
    throw new Error(
      "Booking settings have not been configured.",
    );
  }

  const today = getTehranDateKey();

  const maxDate = addCalendarDays(
    today,
    settings.bookingWindowDays - 1,
  );

  if (
    dateKey < today ||
    dateKey > maxDate
  ) {
    return [];
  }

  const targetDate = dateKeyToDate(dateKey);

  const weekday =
    getWeekdayForTehranDate(targetDate);

  const workingDay =
    await prisma.workingDay.findUnique({
      where: {
        weekday,
      },
    });

  if (!workingDay || !workingDay.enabled) {
    return [];
  }

  const blockedDate =
    await prisma.blockedDate.findUnique({
      where: {
        date: targetDate,
      },
    });

  if (blockedDate) {
    return [];
  }

  const bookings =
    await prisma.booking.findMany({
      where: {
        bookingDate: targetDate,
        status: {
          notIn: [
            BookingStatus.REJECTED,
            BookingStatus.CANCELLED,
          ],
        },
      },
      select: {
        slotKey: true,
      },
    });

  const bookedKeys = new Set(
    bookings.map((booking) => booking.slotKey),
  );

  const startMinutes =
    timeToMinutes(workingDay.startTime);

  const endMinutes =
    timeToMinutes(workingDay.endTime);

  const duration =
    settings.appointmentDurationMinutes;

  const currentMinutes =
    dateKey === today
      ? getTehranMinutes()
      : -1;

  const slots: BookingSlot[] = [];

  for (
    let current = startMinutes;
    current + duration <= endMinutes;
    current += duration
  ) {
    const startTime =
      minutesToTime(current);

    const endTime =
      minutesToTime(current + duration);

    const slotKey =
      createSlotKey(dateKey, startTime);

    if (
      current <= currentMinutes ||
      bookedKeys.has(slotKey)
    ) {
      continue;
    }

    slots.push({
      date: dateKey,
      startTime,
      endTime,
      slotKey,
    });
  }

  return slots;
}