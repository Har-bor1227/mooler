"use server";

import { z } from "zod";

import { prisma } from "@/lib/db/prisma";
import {
  requireAdminSession,
} from "@/lib/auth/admin-session";

const timeSchema =
  z
    .string()
    .regex(
      /^(?:[01]\d|2[0-3]):[0-5]\d$/,
      "زمان نامعتبر است.",
    );

const updateWorkingDaySchema =
  z.object({
    weekday: z.enum([
      "SATURDAY",
      "SUNDAY",
      "MONDAY",
      "TUESDAY",
      "WEDNESDAY",
      "THURSDAY",
      "FRIDAY",
    ]),
    enabled: z.boolean(),
    startTime: timeSchema,
    endTime: timeSchema,
  });

const updateBookingSettingsSchema =
  z.object({
    appointmentDurationMinutes: z
      .number()
      .int()
      .min(10)
      .max(180),

    defaultPriceTomans: z
      .number()
      .int()
      .min(0)
      .max(1000000000),

    bookingWindowDays: z
      .number()
      .int()
      .min(1)
      .max(30),
  });

const blockedDateSchema =
  z.object({
    date: z
      .string()
      .regex(
        /^\d{4}-\d{2}-\d{2}$/,
        "تاریخ نامعتبر است.",
      ),

    reason: z
      .string()
      .trim()
      .max(120)
      .optional(),
  });

function timeToMinutes(
  value: string,
) {
  const [hours, minutes] =
    value.split(":").map(Number);

  return hours * 60 + minutes;
}

export async function updateWorkingDay(
  input: unknown,
) {
  await requireAdminSession();

  const parsed =
    updateWorkingDaySchema.safeParse(
      input,
    );

  if (!parsed.success) {
    return {
      ok: false as const,
      message:
        "اطلاعات ساعت کاری معتبر نیست.",
    };
  }

  const data = parsed.data;

  if (
    data.enabled &&
    timeToMinutes(data.endTime) <=
      timeToMinutes(data.startTime)
  ) {
    return {
      ok: false as const,
      message:
        "ساعت پایان باید بعد از ساعت شروع باشد.",
    };
  }

  await prisma.workingDay.update({
    where: {
      weekday: data.weekday,
    },
    data: {
      enabled: data.enabled,
      startTime: data.startTime,
      endTime: data.endTime,
    },
  });

  return {
    ok: true as const,
  };
}

export async function updateBookingSettings(
  input: unknown,
) {
  await requireAdminSession();

  const parsed =
    updateBookingSettingsSchema.safeParse(
      input,
    );

  if (!parsed.success) {
    return {
      ok: false as const,
      message:
        "تنظیمات واردشده معتبر نیست.",
    };
  }

  const data = parsed.data;

  await prisma.bookingSettings.upsert({
    where: {
      id: 1,
    },
    update: {
      appointmentDurationMinutes:
        data.appointmentDurationMinutes,
      defaultPriceTomans:
        data.defaultPriceTomans,
      bookingWindowDays:
        data.bookingWindowDays,
    },
    create: {
      id: 1,
      salonName: "مولر",
      appointmentDurationMinutes:
        data.appointmentDurationMinutes,
      defaultPriceTomans:
        data.defaultPriceTomans,
      bookingWindowDays:
        data.bookingWindowDays,
    },
  });

  return {
    ok: true as const,
  };
}

export async function addBlockedDate(
  input: unknown,
) {
  await requireAdminSession();

  const parsed =
    blockedDateSchema.safeParse(input);

  if (!parsed.success) {
    return {
      ok: false as const,
      message:
        "تاریخ انتخاب‌شده معتبر نیست.",
    };
  }

  const date = new Date(
    `${parsed.data.date}T12:00:00.000Z`,
  );

  try {
    await prisma.blockedDate.create({
      data: {
        date,
        reason:
          parsed.data.reason?.trim() ||
          null,
      },
    });

    return {
      ok: true as const,
    };
  } catch (error) {
    if (
      error instanceof
        Error &&
      "code" in error &&
      error.code === "P2002"
    ) {
      return {
        ok: false as const,
        message:
          "این روز قبلاً بسته شده است.",
      };
    }

    console.error(
      "[MOLR_ADD_BLOCKED_DATE]",
      error,
    );

    return {
      ok: false as const,
      message:
        "ثبت روز بسته انجام نشد.",
    };
  }
}

export async function removeBlockedDate(
  id: number,
) {
  await requireAdminSession();

  if (
    !Number.isInteger(id) ||
    id <= 0
  ) {
    return {
      ok: false as const,
      message:
        "شناسه روز بسته نامعتبر است.",
    };
  }

  await prisma.blockedDate.delete({
    where: {
      id,
    },
  });

  return {
    ok: true as const,
  };
}