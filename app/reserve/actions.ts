"use server";

import {
  BookingStatus,
  PaymentStatus,
  Prisma,
} from "@/generated/prisma/client";

import { prisma } from "@/lib/db/prisma";
import { getAvailableSlots } from "@/lib/booking/availability";
import { createBookingSchema } from "@/lib/booking/validation";
import {
  addCalendarDays,
  dateKeyToDate,
  getTehranDateKey,
} from "@/lib/dates/tehran";

export async function getSlots(date: string) {
  return getAvailableSlots(date);
}

export async function getBookingCards() {
  return prisma.paymentCard.findMany({
    where: {
      isActive: true,
    },
    orderBy: {
      displayOrder: "asc",
    },
    select: {
      id: true,
      title: true,
      cardNumber: true,
      holderName: true,
      bankName: true,
    },
  });
}

export async function createBooking(input: unknown) {
  const parsed = createBookingSchema.safeParse(input);

  if (!parsed.success) {
    return {
      ok: false as const,
      fieldErrors:
        parsed.error.flatten().fieldErrors,
      message: "اطلاعات واردشده صحیح نیست.",
    };
  }

  const data = parsed.data;

  const settings =
    await prisma.bookingSettings.findUnique({
      where: {
        id: 1,
      },
    });

  if (!settings) {
    return {
      ok: false as const,
      message:
        "تنظیمات رزرو هنوز تکمیل نشده است.",
    };
  }

  const today = getTehranDateKey();

  const maxDate = addCalendarDays(
    today,
    settings.bookingWindowDays - 1,
  );

  if (
    data.date < today ||
    data.date > maxDate
  ) {
    return {
      ok: false as const,
      message:
        "این تاریخ دیگر قابل رزرو نیست.",
    };
  }

  const slots = await getAvailableSlots(data.date);

  const selectedSlot = slots.find(
    (slot) =>
      slot.startTime === data.startTime,
  );

  if (!selectedSlot) {
    return {
      ok: false as const,
      message:
        "این ساعت دیگر آزاد نیست. لطفاً زمان دیگری انتخاب کنید.",
    };
  }

  const paymentCard =
    await prisma.paymentCard.findFirst({
      where: {
        id: data.paymentCardId,
        isActive: true,
      },
      select: {
        id: true,
      },
    });

  if (!paymentCard) {
    return {
      ok: false as const,
      message:
        "کارت پرداخت انتخاب‌شده معتبر نیست.",
    };
  }

  const targetDate = dateKeyToDate(data.date);

  try {
    const booking =
      await prisma.$transaction(
        async (tx) => {
          const created =
            await tx.booking.create({
              data: {
                bookingDate: targetDate,
                startTime:
                  selectedSlot.startTime,
                endTime:
                  selectedSlot.endTime,
                slotKey:
                  selectedSlot.slotKey,
                customerFirstName:
                  data.firstName.trim(),
                customerLastName:
                  data.lastName.trim(),
                phone: data.phone,
                priceTomans:
                  settings.defaultPriceTomans,
                status:
                  BookingStatus.PAYMENT_REVIEW,
                payment: {
                  create: {
                    paymentCardId:
                      paymentCard.id,
                    amountTomans:
                      settings.defaultPriceTomans,
                    trackingCode:
                      data.trackingCode.trim(),
                    status:
                      PaymentStatus.UNDER_REVIEW,
                  },
                },
              },
              select: {
                id: true,
                bookingDate: true,
                startTime: true,
                endTime: true,
              },
            });

          return created;
        },
        {
          isolationLevel:
            Prisma.TransactionIsolationLevel.Serializable,
          maxWait: 5000,
          timeout: 10000,
        },
      );

    return {
      ok: true as const,
      bookingId: booking.id,
      date: data.date,
      startTime: booking.startTime,
      endTime: booking.endTime,
    };
  } catch (error) {
    if (
      error instanceof
        Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      return {
        ok: false as const,
        message:
          "این ساعت همین الان توسط شخص دیگری رزرو شد. لطفاً زمان دیگری انتخاب کنید.",
      };
    }

    console.error(
      "[MOLR_CREATE_BOOKING]",
      error,
    );

    return {
      ok: false as const,
      message:
        "ثبت نوبت انجام نشد. لطفاً دوباره تلاش کنید.",
    };
  }
}