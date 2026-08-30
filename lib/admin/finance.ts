import {
  BookingStatus,
  PaymentStatus,
} from "@/generated/prisma/client";

import { prisma } from "@/lib/db/prisma";

import {
  addCalendarDays,
  dateKeyToDate,
  getTehranDateKey,
} from "@/lib/dates/tehran";

export type FinancePeriod =
  | "7d"
  | "30d"
  | "month";

export const REVENUE_STATUSES = [
  BookingStatus.CONFIRMED,
  BookingStatus.COMPLETED,
] as const;

export type RevenueBookingStatus =
  (typeof REVENUE_STATUSES)[number];

export function isRevenueStatus(
  status: BookingStatus,
): status is RevenueBookingStatus {
  return (
    status === BookingStatus.CONFIRMED ||
    status === BookingStatus.COMPLETED
  );
}

function formatDayLabel(
  dateKey: string,
) {
  const date = dateKeyToDate(dateKey);

  return new Intl.DateTimeFormat(
    "fa-IR",
    {
      day: "numeric",
      month: "short",
    },
  ).format(date);
}

function formatFullDate(
  dateKey: string,
) {
  const date = dateKeyToDate(dateKey);

  return new Intl.DateTimeFormat(
    "fa-IR",
    {
      weekday: "long",
      day: "numeric",
      month: "long",
    },
  ).format(date);
}

function getPeriodRange(
  period: FinancePeriod,
  todayKey: string,
) {
  if (period === "7d") {
    return {
      startKey: addCalendarDays(
        todayKey,
        -6,
      ),
      endKey: todayKey,
      days: 7,
    };
  }

  if (period === "30d") {
    return {
      startKey: addCalendarDays(
        todayKey,
        -29,
      ),
      endKey: todayKey,
      days: 30,
    };
  }

  const [
    year,
    month,
  ] = todayKey
    .split("-")
    .map(Number);

  const startKey = [
    year,
    String(month).padStart(2, "0"),
    "01",
  ].join("-");

  const nextMonth =
    month === 12
      ? {
          year: year + 1,
          month: 1,
        }
      : {
          year,
          month: month + 1,
        };

  const nextMonthStartKey = [
    nextMonth.year,
    String(nextMonth.month).padStart(
      2,
      "0",
    ),
    "01",
  ].join("-");

  const endKey = addCalendarDays(
    nextMonthStartKey,
    -1,
  );

  const startDate =
    dateKeyToDate(startKey);

  const endDate =
    dateKeyToDate(endKey);

  const diffMs =
    endDate.getTime() -
    startDate.getTime();

  const days =
    Math.floor(
      diffMs / 86400000,
    ) + 1;

  return {
    startKey,
    endKey,
    days,
  };
}

function getPreviousPeriodRange(
  period: FinancePeriod,
  todayKey: string,
) {
  const current =
    getPeriodRange(
      period,
      todayKey,
    );

  const currentStart =
    dateKeyToDate(
      current.startKey,
    );

  const previousEndKey =
    addCalendarDays(
      current.startKey,
      -1,
    );

  const previousStartKey =
    addCalendarDays(
      previousEndKey,
      -(current.days - 1),
    );

  return {
    startKey: previousStartKey,
    endKey: previousEndKey,
  };
}

function calculateGrowth(
  current: number,
  previous: number,
) {
  if (previous === 0) {
    if (current === 0) {
      return 0;
    }

    return 100;
  }

  return Math.round(
    ((current - previous) /
      previous) *
      100,
  );
}

export function formatFinancePrice(
  value: number,
) {
  return new Intl.NumberFormat(
    "fa-IR",
  ).format(value);
}

export async function getFinancialOverview(
  requestedPeriod?: string,
) {
  const period: FinancePeriod =
    requestedPeriod === "7d" ||
    requestedPeriod === "30d" ||
    requestedPeriod === "month"
      ? requestedPeriod
      : "month";

  const todayKey =
    getTehranDateKey();

  const current =
    getPeriodRange(
      period,
      todayKey,
    );

  const previous =
    getPreviousPeriodRange(
      period,
      todayKey,
    );

  const currentStart =
    dateKeyToDate(
      current.startKey,
    );

  const currentEnd =
    dateKeyToDate(
      current.endKey,
    );

  const previousStart =
    dateKeyToDate(
      previous.startKey,
    );

  const previousEnd =
    dateKeyToDate(
      previous.endKey,
    );

  const [
    currentBookings,
    previousBookings,
    paymentStats,
  ] = await Promise.all([
    prisma.booking.findMany({
      where: {
        bookingDate: {
          gte: currentStart,
          lte: currentEnd,
        },
      },
      select: {
        id: true,
        bookingDate: true,
        startTime: true,
        priceTomans: true,
        status: true,
        payment: {
          select: {
            status: true,
            amountTomans: true,
          },
        },
      },
      orderBy: [
        {
          bookingDate: "asc",
        },
        {
          startTime: "asc",
        },
      ],
    }),

    prisma.booking.findMany({
      where: {
        bookingDate: {
          gte: previousStart,
          lte: previousEnd,
        },
      },
      select: {
        priceTomans: true,
        status: true,
      },
    }),

    prisma.payment.groupBy({
      by: ["status"],
      _count: {
        _all: true,
      },
      _sum: {
        amountTomans: true,
      },
    }),
  ]);

  const revenueBookings =
    currentBookings.filter(
      (booking) =>
        isRevenueStatus(
          booking.status,
        ),
    );

  const previousRevenueBookings =
    previousBookings.filter(
      (booking) =>
        isRevenueStatus(
          booking.status,
        ),
    );

  const revenue =
    revenueBookings.reduce(
      (sum, booking) =>
        sum + booking.priceTomans,
      0,
    );

  const previousRevenue =
    previousRevenueBookings.reduce(
      (sum, booking) =>
        sum + booking.priceTomans,
      0,
    );

  const revenueBookingCount =
    revenueBookings.length;

  const previousRevenueBookingCount =
    previousRevenueBookings.length;

  const averageTicket =
    revenueBookingCount > 0
      ? Math.round(
          revenue /
            revenueBookingCount,
        )
      : 0;

  const previousAverageTicket =
    previousRevenueBookingCount >
    0
      ? Math.round(
          previousRevenue /
            previousRevenueBookingCount,
        )
      : 0;

  const totalBookings =
    currentBookings.length;

  const cancelledBookings =
    currentBookings.filter(
      (booking) =>
        booking.status ===
        BookingStatus.CANCELLED,
    ).length;

  const rejectedBookings =
    currentBookings.filter(
      (booking) =>
        booking.status ===
        BookingStatus.REJECTED,
    ).length;

  const cancellationRate =
    totalBookings > 0
      ? Math.round(
          (cancelledBookings /
            totalBookings) *
            100,
        )
      : 0;

  const previousTotalBookings =
    previousBookings.length;

  const previousCancelled =
    previousBookings.filter(
      (booking) =>
        booking.status ===
        BookingStatus.CANCELLED,
    ).length;

  const previousCancellationRate =
    previousTotalBookings > 0
      ? Math.round(
          (previousCancelled /
            previousTotalBookings) *
            100,
        )
      : 0;

  const dailyMap = new Map<
    string,
    {
      dateKey: string;
      label: string;
      fullLabel: string;
      revenue: number;
      bookings: number;
      cancelled: number;
    }
  >();

  for (
    let index = 0;
    index < current.days;
    index += 1
  ) {
    const dateKey =
      addCalendarDays(
        current.startKey,
        index,
      );

    dailyMap.set(dateKey, {
      dateKey,
      label:
        formatDayLabel(dateKey),
      fullLabel:
        formatFullDate(dateKey),
      revenue: 0,
      bookings: 0,
      cancelled: 0,
    });
  }

  for (const booking of currentBookings) {
    const dateKey =
      booking.bookingDate
        .toISOString()
        .slice(0, 10);

    const day =
      dailyMap.get(dateKey);

    if (!day) {
      continue;
    }

    day.bookings += 1;

    if (
      isRevenueStatus(
        booking.status,
      )
    ) {
      day.revenue +=
        booking.priceTomans;
    }

    if (
      booking.status ===
      BookingStatus.CANCELLED
    ) {
      day.cancelled += 1;
    }
  }

  const dailyRevenue =
    Array.from(
      dailyMap.values(),
    );

  const maxDailyRevenue =
    Math.max(
      ...dailyRevenue.map(
        (day) => day.revenue,
      ),
      1,
    );

  const hourlyMap =
    new Map<
      string,
      {
        hour: string;
        bookings: number;
        revenue: number;
      }
    >();

  for (const booking of revenueBookings) {
    const hour =
      booking.startTime.slice(
        0,
        2,
      );

    const currentHour =
      hourlyMap.get(hour) ?? {
        hour,
        bookings: 0,
        revenue: 0,
      };

    currentHour.bookings += 1;
    currentHour.revenue +=
      booking.priceTomans;

    hourlyMap.set(
      hour,
      currentHour,
    );
  }

  const topHours =
    Array.from(
      hourlyMap.values(),
    )
      .sort((a, b) => {
        if (
          b.revenue !==
          a.revenue
        ) {
          return (
            b.revenue -
            a.revenue
          );
        }

        return (
          b.bookings -
          a.bookings
        );
      })
      .slice(0, 5);

  const verifiedPayment =
    paymentStats.find(
      (item) =>
        item.status ===
        PaymentStatus.VERIFIED,
    );

  const reviewPayment =
    paymentStats.find(
      (item) =>
        item.status ===
        PaymentStatus.UNDER_REVIEW,
    );

  const rejectedPayment =
    paymentStats.find(
      (item) =>
        item.status ===
        PaymentStatus.REJECTED,
    );

  const pendingPayment =
    paymentStats.find(
      (item) =>
        item.status ===
        PaymentStatus.PENDING,
    );

  const verifiedAmount =
    verifiedPayment?._sum
      .amountTomans ?? 0;

  const reviewAmount =
    reviewPayment?._sum
      .amountTomans ?? 0;

  const rejectedAmount =
    rejectedPayment?._sum
      .amountTomans ?? 0;

  const pendingAmount =
    pendingPayment?._sum
      .amountTomans ?? 0;

  return {
    period,
    current,
    previous,

    revenue,
    previousRevenue,
    revenueGrowth:
      calculateGrowth(
        revenue,
        previousRevenue,
      ),

    revenueBookingCount,
    previousRevenueBookingCount,

    bookingGrowth:
      calculateGrowth(
        revenueBookingCount,
        previousRevenueBookingCount,
      ),

    averageTicket,
    previousAverageTicket,

    averageTicketGrowth:
      calculateGrowth(
        averageTicket,
        previousAverageTicket,
      ),

    totalBookings,
    cancelledBookings,
    rejectedBookings,

    cancellationRate,
    previousCancellationRate,

    cancellationRateDelta:
      cancellationRate -
      previousCancellationRate,

    verifiedAmount,
    reviewAmount,
    rejectedAmount,
    pendingAmount,

    verifiedCount:
      verifiedPayment?._count
        ._all ?? 0,

    reviewCount:
      reviewPayment?._count
        ._all ?? 0,

    rejectedCount:
      rejectedPayment?._count
        ._all ?? 0,

    pendingCount:
      pendingPayment?._count
        ._all ?? 0,

    dailyRevenue,
    maxDailyRevenue,
    topHours,

    totalCurrentPeriodRevenue:
      revenue,

    totalPreviousPeriodRevenue:
      previousRevenue,

    formatPrice:
      formatFinancePrice,
  };
}