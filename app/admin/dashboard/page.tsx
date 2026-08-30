import Link from "next/link";

import {
  ArrowLeft,
  CalendarCheck2,
  Clock3,
  Receipt,
  Wallet,
  WalletCards,
  Zap,
} from "lucide-react";

import {
  getFinancialOverview,
} from "@/lib/admin/finance";

import {
  FinanceMetric,
} from "@/components/admin/finance-metric";

import {
  RevenueChart,
} from "@/components/admin/revenue-chart";

import {
  BookingStatusBadge,
} from "@/components/admin/booking-status-badge";

import {
  formatJalaliFullDate,
} from "@/lib/dates/jalali";

import { prisma } from "@/lib/db/prisma";

export const dynamic =
  "force-dynamic";

function formatPrice(value: number) {
  return new Intl.NumberFormat(
    "fa-IR",
  ).format(value);
}

function getTodayKey() {
  return new Intl.DateTimeFormat(
    "en-CA",
    {
      timeZone: "Asia/Tehran",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    },
  ).format(new Date());
}

function keyToDate(
  key: string,
) {
  const [
    year,
    month,
    day,
  ] = key.split("-").map(Number);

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

export default async function AdminDashboardPage() {
  const report =
    await getFinancialOverview(
      "month",
    );

  const todayKey =
    getTodayKey();

  const todayDate =
    keyToDate(todayKey);

  const tomorrowDate =
    new Date(todayDate);

  tomorrowDate.setUTCDate(
    tomorrowDate.getUTCDate() + 1,
  );

  const [
    todayBookings,
    upcomingBookings,
  ] = await Promise.all([
    prisma.booking.count({
      where: {
        bookingDate: todayDate,
      },
    }),

    prisma.booking.findMany({
      where: {
        bookingDate: {
          gte: todayDate,
          lte: tomorrowDate,
        },
        status: {
          in: [
            "PAYMENT_REVIEW",
            "CONFIRMED",
          ],
        },
      },
      select: {
        id: true,
        bookingDate: true,
        startTime: true,
        customerFirstName: true,
        customerLastName: true,
        phone: true,
        priceTomans: true,
        status: true,
      },
      orderBy: [
        {
          bookingDate: "asc",
        },
        {
          startTime: "asc",
        },
      ],
      take: 6,
    }),
  ]);

  const todayRevenue =
    report.dailyRevenue.find(
      (day) =>
        day.dateKey === todayKey,
    )?.revenue ?? 0;

  const bestHour =
    report.topHours[0];

  return (
    <div className="min-w-0 pb-8">
      {/* Page heading */}
      <header className="mb-6 sm:mb-7">
        <span className="block text-[8px] font-semibold tracking-[0.14em] text-black/30 sm:text-[9px]">
          MOLR PERFORMANCE
        </span>

        <div className="mt-2 flex min-w-0 flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0">
            <h1 className="text-[clamp(2rem,10vw,4.5rem)] font-bold leading-[0.9] tracking-[-0.065em]">
              امروز چه خبر؟
            </h1>

            <p className="mt-3 max-w-[600px] text-[11px] leading-6 text-black/35 sm:text-sm sm:leading-7">
              وضعیت مالی و نوبت‌های مولر را در یک نگاه ببین.
            </p>
          </div>

          <Link
            href="/admin/financial"
            className="
              inline-flex min-h-10
              w-full shrink-0
              items-center justify-center
              gap-2 rounded-full
              border border-black/[0.08]
              bg-white px-4
              text-[10px] font-medium
              text-black/55
              transition-all duration-300
              hover:-translate-y-0.5
              sm:w-auto
            "
          >
            گزارش مالی
            <ArrowLeft size={13} />
          </Link>
        </div>
      </header>

      {/* Primary metrics */}
      <section className="grid min-w-0 grid-cols-2 gap-2.5 sm:gap-3 xl:grid-cols-4">
        <FinanceMetric
          title="درآمد امروز"
          value={`${formatPrice(
            todayRevenue,
          )} تومان`}
          caption="TODAY"
          icon={
            <Wallet size={17} />
          }
          dark
        />

        <FinanceMetric
          title="درآمد این ماه"
          value={`${formatPrice(
            report.revenue,
          )} تومان`}
          caption="MONTH"
          growth={
            report.revenueGrowth
          }
          icon={
            <WalletCards
              size={17}
            />
          }
        />

        <FinanceMetric
          title="نوبت امروز"
          value={new Intl.NumberFormat(
            "fa-IR",
          ).format(
            todayBookings,
          )}
          caption="BOOKINGS"
          icon={
            <CalendarCheck2
              size={17}
            />
          }
        />

        <FinanceMetric
          title="در انتظار بررسی"
          value={new Intl.NumberFormat(
            "fa-IR",
          ).format(
            report.reviewCount,
          )}
          caption="PAYMENTS"
          icon={
            <Clock3 size={17} />
          }
        />
      </section>

      {/* Chart + Insights */}
      <section className="mt-4 grid min-w-0 gap-4 xl:grid-cols-[1.2fr_0.8fr] xl:gap-5">
        <RevenueChart
          days={
            report.dailyRevenue
          }
        />

        <section className="min-w-0 overflow-hidden rounded-[1.6rem] bg-[#0a0a0c] p-4 text-white sm:rounded-[1.75rem] sm:p-6">
          <div className="flex min-w-0 items-start justify-between gap-4">
            <div className="min-w-0">
              <span className="text-[8px] tracking-[0.1em] text-white/25">
                BUSINESS INSIGHTS
              </span>

              <h2 className="mt-1 truncate text-lg font-bold sm:text-xl">
                عملکرد ماه
              </h2>
            </div>

            <Zap
              size={17}
              className="shrink-0 text-[#dec79f]"
            />
          </div>

          <div className="mt-5 space-y-2.5">
            <div className="rounded-[1.2rem] bg-white/[0.045] p-4">
              <div className="flex items-start justify-between gap-3">
                <span className="text-[9px] text-white/30">
                  میانگین مبلغ نوبت
                </span>

                <Receipt
                  size={14}
                  className="shrink-0 text-[#dec79f]"
                />
              </div>

              <strong className="mt-3 block break-words text-[clamp(1.35rem,6vw,2rem)] font-bold tracking-[-0.05em]">
                {formatPrice(
                  report.averageTicket,
                )}
                <span className="mr-1 text-[8px] font-normal text-white/25">
                  تومان
                </span>
              </strong>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-[1.2rem] bg-white/[0.045] p-4">
                <span className="block text-[8px] text-white/30">
                  نرخ لغو
                </span>

                <strong className="mt-3 block text-2xl font-bold tracking-[-0.05em]">
                  {new Intl.NumberFormat(
                    "fa-IR",
                  ).format(
                    report.cancellationRate,
                  )}
                  <span className="mr-0.5 text-xs font-normal text-white/25">
                    ٪
                  </span>
                </strong>
              </div>

              <div className="rounded-[1.2rem] bg-white/[0.045] p-4">
                <span className="block text-[8px] text-white/30">
                  ساعت پربازده
                </span>

                <strong className="mt-3 block text-2xl font-bold tracking-[-0.05em]">
                  {bestHour
                    ? `${bestHour.hour}:00`
                    : "—"}
                </strong>
              </div>
            </div>
          </div>
        </section>
      </section>

      {/* Upcoming bookings */}
      <section className="mt-4 min-w-0 overflow-hidden rounded-[1.6rem] bg-white p-4 shadow-[0_8px_30px_rgba(0,0,0,0.035)] sm:rounded-[1.75rem] sm:p-6">
        <div className="flex min-w-0 items-end justify-between gap-4">
          <div className="min-w-0">
            <span className="text-[8px] tracking-[0.1em] text-black/25">
              UPCOMING
            </span>

            <h2 className="mt-1 truncate text-lg font-bold sm:text-xl">
              نوبت‌های نزدیک
            </h2>
          </div>

          <Link
            href="/admin/bookings"
            className="flex shrink-0 items-center gap-1.5 text-[9px] font-medium text-black/40"
          >
            همه
            <ArrowLeft size={12} />
          </Link>
        </div>

        {upcomingBookings.length ===
        0 ? (
          <div className="mt-5 rounded-[1.2rem] bg-[#f3f0ea] p-7 text-center">
            <p className="text-xs text-black/35">
              نوبت نزدیکی وجود ندارد.
            </p>
          </div>
        ) : (
          <div className="mt-5 divide-y divide-black/[0.06]">
            {upcomingBookings.map(
              (booking) => (
                <div
                  key={booking.id}
                  className="
                    flex min-w-0
                    flex-col gap-3
                    py-4
                    first:pt-0
                    last:pb-0
                    sm:flex-row
                    sm:items-center
                    sm:justify-between
                  "
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[1rem] bg-black text-[10px] font-bold text-white">
                      {booking.startTime}
                    </div>

                    <div className="min-w-0">
                      <div className="flex min-w-0 flex-wrap items-center gap-2">
                        <strong className="max-w-[180px] truncate text-sm">
                          {
                            booking.customerFirstName
                          }{" "}
                          {
                            booking.customerLastName
                          }
                        </strong>

                        <BookingStatusBadge
                          status={
                            booking.status
                          }
                        />
                      </div>

                      <p className="mt-1 truncate text-[8px] text-black/30">
                        {booking.phone}
                      </p>
                    </div>
                  </div>

                  <div className="flex min-w-0 items-center justify-between gap-4 border-t border-black/[0.05] pt-3 sm:border-0 sm:pt-0">
                    <div className="min-w-0">
                      <span className="block text-[8px] text-black/25">
                        تاریخ
                      </span>

                      <span className="mt-1 block truncate text-[9px] font-medium">
                        {formatJalaliFullDate(
                          booking.bookingDate
                            .toISOString()
                            .slice(
                              0,
                              10,
                            ),
                        )}
                      </span>
                    </div>

                    <strong className="shrink-0 text-[10px] sm:text-xs">
                      {formatPrice(
                        booking.priceTomans,
                      )}
                      <span className="mr-1 text-[7px] font-normal text-black/25">
                        تومان
                      </span>
                    </strong>
                  </div>
                </div>
              ),
            )}
          </div>
        )}
      </section>
    </div>
  );
}