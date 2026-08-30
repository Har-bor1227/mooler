"use server";

import {
  BookingStatus,
  PaymentStatus,
  Prisma,
} from "@/generated/prisma/client";
import { revalidatePath } from "next/cache";
import { z } from "zod";

import { prisma } from "@/lib/db/prisma";
import {
  requireAdminSession,
} from "@/lib/auth/admin-session";

const bookingStatuses = [
  "PENDING_PAYMENT",
  "PAYMENT_REVIEW",
  "CONFIRMED",
  "REJECTED",
  "CANCELLED",
  "COMPLETED",
] as const;

const updateBookingSchema = z.object({
  id: z.coerce.number().int().positive(),

  date: z
    .string()
    .regex(
      /^\d{4}-\d{2}-\d{2}$/,
      "تاریخ نامعتبر است.",
    ),

  startTime: z
    .string()
    .regex(
      /^(?:[01]\d|2[0-3]):[0-5]\d$/,
      "ساعت نامعتبر است.",
    ),

  firstName: z
    .string()
    .trim()
    .min(2)
    .max(60),

  lastName: z
    .string()
    .trim()
    .min(2)
    .max(80),

  phone: z
    .string()
    .trim()
    .regex(
      /^09\d{9}$/,
      "شماره موبایل نامعتبر است.",
    ),

  status: z.enum(bookingStatuses),

  notes: z
    .string()
    .trim()
    .max(500)
    .optional(),
});

const manualBookingSchema = z.object({
  date: z
    .string()
    .regex(
      /^\d{4}-\d{2}-\d{2}$/,
      "تاریخ نامعتبر است.",
    ),

  startTime: z
    .string()
    .regex(
      /^(?:[01]\d|2[0-3]):[0-5]\d$/,
      "ساعت نامعتبر است.",
    ),

  firstName: z
    .string()
    .trim()
    .min(2)
    .max(60),

  lastName: z
    .string()
    .trim()
    .min(2)
    .max(80),

  phone: z
    .string()
    .trim()
    .regex(
      /^09\d{9}$/,
      "شماره موبایل نامعتبر است.",
    ),

  status: z
    .enum([
      "CONFIRMED",
      "COMPLETED",
      "PAYMENT_REVIEW",
    ])
    .default("CONFIRMED"),

  notes: z
    .string()
    .trim()
    .max(500)
    .optional(),

  priceTomans: z.coerce
    .number()
    .int()
    .min(0),
});

function timeToMinutes(
  value: string,
) {
  const [hours, minutes] =
    value.split(":").map(Number);

  return hours * 60 + minutes;
}

function minutesToTime(
  totalMinutes: number,
) {
  const hours = Math.floor(
    totalMinutes / 60,
  );

  const minutes =
    totalMinutes % 60;

  return `${String(hours).padStart(
    2,
    "0",
  )}:${String(minutes).padStart(
    2,
    "0",
  )}`;
}

function dateKeyToDate(
  dateKey: string,
) {
  const [year, month, day] =
    dateKey.split("-").map(Number);

  return new Date(
    Date.UTC(
      year,
      month - 1,
      day,
      12,
      0,
      0,
    ),
  );
}

function createSlotKey(
  date: string,
  startTime: string,
) {
  return `${date}_${startTime}`;
}

function isPrismaUniqueError(
  error: unknown,
) {
  return (
    error instanceof
      Prisma.PrismaClientKnownRequestError &&
    error.code === "P2002"
  );
}

function isPrismaNotFoundError(
  error: unknown,
) {
  return (
    error instanceof
      Prisma.PrismaClientKnownRequestError &&
    error.code === "P2025"
  );
}

function revalidateAdminBookings() {
  revalidatePath(
    "/admin/bookings",
  );

  revalidatePath(
    "/admin/dashboard",
  );

  revalidatePath("/reserve");
}

async function ensureSlotIsAvailable(
  dateKey: string,
  startTime: string,
  ignoreBookingId?: number,
) {
  const targetDate =
    dateKeyToDate(dateKey);

  const [settings, workingDay] =
    await Promise.all([
      prisma.bookingSettings.findUnique({
        where: {
          id: 1,
        },
      }),

      prisma.workingDay.findFirst({
        where: {
          enabled: true,
        },
      }),
    ]);

  if (!settings) {
    throw new Error(
      "BOOKING_SETTINGS_NOT_FOUND",
    );
  }

  const [year, month, day] =
    dateKey.split("-").map(Number);

  const weekdayName =
    new Intl.DateTimeFormat(
      "en-US",
      {
        timeZone: "Asia/Tehran",
        weekday: "long",
      },
    ).format(targetDate);

  const weekdayMap = {
    Saturday: "SATURDAY",
    Sunday: "SUNDAY",
    Monday: "MONDAY",
    Tuesday: "TUESDAY",
    Wednesday: "WEDNESDAY",
    Thursday: "THURSDAY",
    Friday: "FRIDAY",
  } as const;

  const weekday =
    weekdayMap[
      weekdayName as keyof typeof weekdayMap
    ];

  if (!weekday) {
    throw new Error(
      "INVALID_WEEKDAY",
    );
  }

  const actualWorkingDay =
    await prisma.workingDay.findUnique({
      where: {
        weekday,
      },
    });

  if (
    !actualWorkingDay ||
    !actualWorkingDay.enabled
  ) {
    throw new Error(
      "DAY_NOT_WORKING",
    );
  }

  const blocked =
    await prisma.blockedDate.findUnique({
      where: {
        date: targetDate,
      },
    });

  if (blocked) {
    throw new Error(
      "DATE_BLOCKED",
    );
  }

  const startMinutes =
    timeToMinutes(
      actualWorkingDay.startTime,
    );

  const endMinutes =
    timeToMinutes(
      actualWorkingDay.endTime,
    );

  const selectedMinutes =
    timeToMinutes(startTime);

  const duration =
    settings.appointmentDurationMinutes;

  if (
    selectedMinutes <
      startMinutes ||
    selectedMinutes +
      duration >
      endMinutes
  ) {
    throw new Error(
      "TIME_OUTSIDE_WORKING_HOURS",
    );
  }

  const slotKey =
    createSlotKey(
      dateKey,
      startTime,
    );

  const existing =
    await prisma.booking.findFirst({
      where: {
        slotKey,
        ...(ignoreBookingId
          ? {
              id: {
                not: ignoreBookingId,
              },
            }
          : {}),
        status: {
          notIn: [
            BookingStatus.REJECTED,
            BookingStatus.CANCELLED,
          ],
        },
      },
      select: {
        id: true,
      },
    });

  if (existing) {
    throw new Error(
      "SLOT_ALREADY_BOOKED",
    );
  }

  return {
    targetDate,
    slotKey,
    endTime: minutesToTime(
      selectedMinutes + duration,
    ),
  };
}

export async function updateBooking(
  input: unknown,
) {
  await requireAdminSession();

  const parsed =
    updateBookingSchema.safeParse(
      input,
    );

  if (!parsed.success) {
    return {
      ok: false as const,
      message:
        "اطلاعات نوبت معتبر نیست.",
    };
  }

  const data = parsed.data;

  try {
    const slot =
      await ensureSlotIsAvailable(
        data.date,
        data.startTime,
        data.id,
      );

    await prisma.booking.update({
      where: {
        id: data.id,
      },
      data: {
        bookingDate:
          slot.targetDate,
        startTime:
          data.startTime,
        endTime:
          slot.endTime,
        slotKey:
          slot.slotKey,
        customerFirstName:
          data.firstName.trim(),
        customerLastName:
          data.lastName.trim(),
        phone: data.phone.trim(),
        status:
          data.status as BookingStatus,
        notes:
          data.notes?.trim() || null,
      },
    });

    revalidateAdminBookings();

    return {
      ok: true as const,
    };
  } catch (error) {
    if (
      error instanceof Error
    ) {
      const messages: Record<
        string,
        string
      > = {
        SLOT_ALREADY_BOOKED:
          "این ساعت قبلاً رزرو شده است.",
        DAY_NOT_WORKING:
          "این روز در برنامه کاری فعال نیست.",
        DATE_BLOCKED:
          "این روز به‌عنوان روز بسته ثبت شده است.",
        TIME_OUTSIDE_WORKING_HOURS:
          "این ساعت خارج از ساعات کاری است.",
        BOOKING_SETTINGS_NOT_FOUND:
          "تنظیمات رزرو پیدا نشد.",
      };

      if (
        messages[error.message]
      ) {
        return {
          ok: false as const,
          message:
            messages[
              error.message
            ],
        };
      }
    }

    if (
      isPrismaUniqueError(error)
    ) {
      return {
        ok: false as const,
        message:
          "این زمان قبلاً رزرو شده است.",
      };
    }

    if (
      isPrismaNotFoundError(error)
    ) {
      return {
        ok: false as const,
        message:
          "نوبت پیدا نشد.",
      };
    }

    console.error(
      "[MOLR_UPDATE_BOOKING]",
      error,
    );

    return {
      ok: false as const,
      message:
        "ویرایش نوبت انجام نشد.",
    };
  }
}

export async function createManualBooking(
  input: unknown,
) {
  await requireAdminSession();

  const parsed =
    manualBookingSchema.safeParse(
      input,
    );

  if (!parsed.success) {
    return {
      ok: false as const,
      message:
        "اطلاعات نوبت دستی معتبر نیست.",
    };
  }

  const data = parsed.data;

  try {
    const slot =
      await ensureSlotIsAvailable(
        data.date,
        data.startTime,
      );

    await prisma.booking.create({
      data: {
        bookingDate:
          slot.targetDate,
        startTime:
          data.startTime,
        endTime:
          slot.endTime,
        slotKey:
          slot.slotKey,
        customerFirstName:
          data.firstName.trim(),
        customerLastName:
          data.lastName.trim(),
        phone: data.phone.trim(),
        priceTomans:
          data.priceTomans,
        status:
          data.status as BookingStatus,
        notes:
          data.notes?.trim() || null,
      },
    });

    revalidateAdminBookings();

    return {
      ok: true as const,
    };
  } catch (error) {
    if (
      error instanceof Error
    ) {
      const messages: Record<
        string,
        string
      > = {
        SLOT_ALREADY_BOOKED:
          "این ساعت قبلاً رزرو شده است.",
        DAY_NOT_WORKING:
          "این روز در برنامه کاری فعال نیست.",
        DATE_BLOCKED:
          "این روز به‌عنوان روز بسته ثبت شده است.",
        TIME_OUTSIDE_WORKING_HOURS:
          "این ساعت خارج از ساعات کاری است.",
        BOOKING_SETTINGS_NOT_FOUND:
          "تنظیمات رزرو پیدا نشد.",
      };

      if (
        messages[error.message]
      ) {
        return {
          ok: false as const,
          message:
            messages[
              error.message
            ],
        };
      }
    }

    if (
      isPrismaUniqueError(error)
    ) {
      return {
        ok: false as const,
        message:
          "این زمان همین حالا رزرو شده است.",
      };
    }

    console.error(
      "[MOLR_CREATE_MANUAL_BOOKING]",
      error,
    );

    return {
      ok: false as const,
      message:
        "ثبت نوبت دستی انجام نشد.",
    };
  }
}

export async function confirmPayment(
  bookingId: number,
) {
  await requireAdminSession();

  if (
    !Number.isInteger(bookingId) ||
    bookingId <= 0
  ) {
    return {
      ok: false as const,
      message:
        "شناسه نوبت نامعتبر است.",
    };
  }

  try {
    await prisma.$transaction(
      async (tx) => {
        const booking =
          await tx.booking.findUnique({
            where: {
              id: bookingId,
            },
            include: {
              payment: true,
            },
          });

        if (!booking) {
          throw new Error(
            "BOOKING_NOT_FOUND",
          );
        }

        if (!booking.payment) {
          throw new Error(
            "PAYMENT_NOT_FOUND",
          );
        }

        if (
          booking.status ===
            BookingStatus.CANCELLED ||
          booking.status ===
            BookingStatus.REJECTED
        ) {
          throw new Error(
            "INVALID_BOOKING_STATUS",
          );
        }

        await tx.payment.update({
          where: {
            bookingId,
          },
          data: {
            status:
              PaymentStatus.VERIFIED,
            reviewedAt:
              new Date(),
          },
        });

        await tx.booking.update({
          where: {
            id: bookingId,
          },
          data: {
            status:
              BookingStatus.CONFIRMED,
          },
        });
      },
      {
        isolationLevel:
          Prisma.TransactionIsolationLevel.Serializable,
        maxWait: 5000,
        timeout: 10000,
      },
    );

    revalidateAdminBookings();

    return {
      ok: true as const,
    };
  } catch (error) {
    const messages: Record<
      string,
      string
    > = {
      BOOKING_NOT_FOUND:
        "نوبت پیدا نشد.",
      PAYMENT_NOT_FOUND:
        "برای این نوبت تراکنشی ثبت نشده است.",
      INVALID_BOOKING_STATUS:
        "وضعیت فعلی نوبت اجازه این عملیات را نمی‌دهد.",
    };

    if (
      error instanceof Error &&
      messages[error.message]
    ) {
      return {
        ok: false as const,
        message:
          messages[error.message],
      };
    }

    console.error(
      "[MOLR_CONFIRM_PAYMENT]",
      error,
    );

    return {
      ok: false as const,
      message:
        "تأیید تراکنش انجام نشد.",
    };
  }
}

export async function rejectPayment(
  bookingId: number,
) {
  await requireAdminSession();

  if (
    !Number.isInteger(bookingId) ||
    bookingId <= 0
  ) {
    return {
      ok: false as const,
      message:
        "شناسه نوبت نامعتبر است.",
    };
  }

  try {
    await prisma.$transaction(
      async (tx) => {
        const booking =
          await tx.booking.findUnique({
            where: {
              id: bookingId,
            },
            include: {
              payment: true,
            },
          });

        if (!booking) {
          throw new Error(
            "BOOKING_NOT_FOUND",
          );
        }

        if (!booking.payment) {
          throw new Error(
            "PAYMENT_NOT_FOUND",
          );
        }

        await tx.payment.update({
          where: {
            bookingId,
          },
          data: {
            status:
              PaymentStatus.REJECTED,
            reviewedAt:
              new Date(),
          },
        });

        await tx.booking.update({
          where: {
            id: bookingId,
          },
          data: {
            status:
              BookingStatus.REJECTED,
          },
        });
      },
      {
        isolationLevel:
          Prisma.TransactionIsolationLevel.Serializable,
        maxWait: 5000,
        timeout: 10000,
      },
    );

    revalidateAdminBookings();

    return {
      ok: true as const,
    };
  } catch (error) {
    if (
      error instanceof Error &&
      error.message ===
        "BOOKING_NOT_FOUND"
    ) {
      return {
        ok: false as const,
        message:
          "نوبت پیدا نشد.",
      };
    }

    if (
      error instanceof Error &&
      error.message ===
        "PAYMENT_NOT_FOUND"
    ) {
      return {
        ok: false as const,
        message:
          "برای این نوبت تراکنشی وجود ندارد.",
      };
    }

    console.error(
      "[MOLR_REJECT_PAYMENT]",
      error,
    );

    return {
      ok: false as const,
      message:
        "رد تراکنش انجام نشد.",
    };
  }
}

export async function cancelBooking(
  bookingId: number,
) {
  await requireAdminSession();

  if (
    !Number.isInteger(bookingId) ||
    bookingId <= 0
  ) {
    return {
      ok: false as const,
      message:
        "شناسه نوبت نامعتبر است.",
    };
  }

  try {
    await prisma.booking.update({
      where: {
        id: bookingId,
      },
      data: {
        status:
          BookingStatus.CANCELLED,
      },
    });

    revalidateAdminBookings();

    return {
      ok: true as const,
    };
  } catch (error) {
    if (
      isPrismaNotFoundError(error)
    ) {
      return {
        ok: false as const,
        message:
          "نوبت پیدا نشد.",
      };
    }

    console.error(
      "[MOLR_CANCEL_BOOKING]",
      error,
    );

    return {
      ok: false as const,
      message:
        "لغو نوبت انجام نشد.",
    };
  }
}

export async function markBookingCompleted(
  bookingId: number,
) {
  await requireAdminSession();

  if (
    !Number.isInteger(bookingId) ||
    bookingId <= 0
  ) {
    return {
      ok: false as const,
      message:
        "شناسه نوبت نامعتبر است.",
    };
  }

  try {
    await prisma.booking.update({
      where: {
        id: bookingId,
      },
      data: {
        status:
          BookingStatus.COMPLETED,
      },
    });

    revalidateAdminBookings();

    return {
      ok: true as const,
    };
  } catch (error) {
    if (
      isPrismaNotFoundError(error)
    ) {
      return {
        ok: false as const,
        message:
          "نوبت پیدا نشد.",
      };
    }

    return {
      ok: false as const,
      message:
        "تکمیل نوبت انجام نشد.",
    };
  }
}