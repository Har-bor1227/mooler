import type { Metadata } from "next";
import Link from "next/link";

import {
  ArrowDownLeft,
  ArrowLeft,
  ArrowUpLeft,
  CheckCircle2,
  Clock3,
  Percent,
  ReceiptText,
  TrendingUp,
  Wallet,
  XCircle,
} from "lucide-react";

import {
  getFinancialOverview,
} from "@/lib/admin/finance";

import {
  FinancePeriodTabs,
} from "@/components/admin/finance-period-tabs";

import {
  FinancialChart,
} from "@/components/admin/financial-chart";

export const dynamic =
  "force-dynamic";

export const metadata: Metadata = {
  title: "مرکز مالی | پنل مولر",
  description:
    "گزارش درآمد، تراکنش‌ها و عملکرد مالی مولر.",
};

type FinancePeriod =
  | "7d"
  | "30d"
  | "month";

function formatPrice(
  value: number,
) {
  return new Intl.NumberFormat(
    "fa-IR",
  ).format(value);
}

function PeriodLabel({
  period,
}: {
  period: FinancePeriod;
}) {
  if (period === "7d") {
    return "۷ روز اخیر";
  }

  if (period === "30d") {
    return "۳۰ روز اخیر";
  }

  return "این ماه";
}

function GrowthBadge({
  value,
}: {
  value: number;
}) {
  if (value === 0) {
    return (
      <span className="inline-flex items-center rounded-full bg-white/[0.05] px-2.5 py-1 text-[7px] text-white/35">
        بدون تغییر
      </span>
    );
  }

  const positive =
    value > 0;

  return (
    <span
      className={[
        "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[7px] font-medium",
        positive
          ? "bg-emerald-400/10 text-emerald-300"
          : "bg-red-400/10 text-red-300",
      ].join(" ")}
    >
      {positive ? (
        <ArrowUpLeft size={10} />
      ) : (
        <ArrowDownLeft size={10} />
      )}

      {positive ? "+" : ""}
      {new Intl.NumberFormat(
        "fa-IR",
      ).format(value)}
      ٪
    </span>
  );
}

export default async function FinancialPage({
  searchParams,
}: {
  searchParams: Promise<{
    period?: string;
  }>;
}) {
  const params =
    await searchParams;

  const period: FinancePeriod =
    params.period === "7d" ||
    params.period === "30d" ||
    params.period === "month"
      ? params.period
      : "month";

  const report =
    await getFinancialOverview(
      period,
    );

  const periodLabel =
    PeriodLabel({
      period: report.period,
    });

  const strongestHour =
    report.topHours[0];

  const paymentTotal =
    report.verifiedAmount +
    report.reviewAmount +
    report.rejectedAmount +
    report.pendingAmount;

  const verifiedPercentage =
    paymentTotal > 0
      ? Math.round(
          (report.verifiedAmount /
            paymentTotal) *
            100,
        )
      : 0;

  const reviewPercentage =
    paymentTotal > 0
      ? Math.round(
          (report.reviewAmount /
            paymentTotal) *
            100,
        )
      : 0;

  return (
    <div className="min-w-0 pb-8">
      {/* Header */}
      <header className="mb-6 sm:mb-7">
        <div className="flex min-w-0 flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
          <div className="min-w-0">
            <span className="block text-[8px] font-semibold tracking-[0.14em] text-black/30 sm:text-[9px]">
              FINANCIAL COMMAND CENTER
            </span>

            <h1 className="mt-2 text-[clamp(2rem,10vw,4.6rem)] font-bold leading-[0.9] tracking-[-0.065em]">
              مرکز مالی
            </h1>

            <p className="mt-3 max-w-[600px] text-[11px] leading-6 text-black/35 sm:text-sm sm:leading-7">
              درآمد، پرداخت‌ها و عملکرد مالی مولر را دقیق ببین.
            </p>
          </div>

          <div className="w-full shrink-0 xl:w-auto">
            <FinancePeriodTabs
              current={
                report.period
              }
            />
          </div>
        </div>
      </header>

      {/* Revenue hero */}
      <section
        className="
          relative min-w-0 overflow-hidden
          rounded-[1.8rem]
          bg-[#0a0a0c]
          p-5
          text-white
          shadow-[0_20px_70px_rgba(0,0,0,0.12)]
          sm:rounded-[2rem]
          sm:p-7
        "
      >
        <div
          aria-hidden
          className="
            pointer-events-none
            absolute -right-24 -top-24
            h-72 w-72
            rounded-full
            bg-[#c7a56b]/10
            blur-3xl
          "
        />

        <div className="relative grid min-w-0 gap-7 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-10">
          <div className="min-w-0">
            <div className="flex min-w-0 items-center gap-2">
              <span className="shrink-0 rounded-full bg-white/[0.06] px-3 py-1.5 text-[8px] text-white/35">
                {periodLabel}
              </span>

              <span className="min-w-0 truncate text-[7px] text-white/20 sm:text-[8px]">
                FINANCIAL OVERVIEW
              </span>
            </div>

            <span className="mt-7 block text-[8px] tracking-[0.08em] text-white/25 sm:text-[9px]">
              TOTAL REVENUE
            </span>

            <div className="mt-2 min-w-0">
              <strong className="block break-words text-[clamp(2.2rem,11vw,5.8rem)] font-bold leading-[0.9] tracking-[-0.075em]">
                {formatPrice(
                  report.revenue,
                )}
              </strong>

              <span className="mt-2 block text-[10px] text-white/25 sm:mr-1 sm:inline">
                تومان
              </span>
            </div>

            <div className="mt-5 flex min-w-0 flex-wrap items-center gap-2.5">
              <GrowthBadge
                value={
                  report.revenueGrowth
                }
              />

              <span className="text-[8px] text-white/25">
                نسبت به دوره قبل
              </span>
            </div>
          </div>

          <div className="grid min-w-0 grid-cols-2 gap-2.5">
            <div className="min-w-0 rounded-[1.25rem] border border-white/[0.07] bg-white/[0.035] p-4">
              <span className="block truncate text-[8px] text-white/25">
                دوره قبل
              </span>

              <strong className="mt-3 block break-words text-[clamp(1rem,5vw,1.55rem)] font-bold leading-tight tracking-[-0.04em]">
                {formatPrice(
                  report.previousRevenue,
                )}
              </strong>

              <span className="mt-1 block text-[7px] text-white/20">
                تومان
              </span>
            </div>

            <div className="min-w-0 rounded-[1.25rem] border border-white/[0.07] bg-white/[0.035] p-4">
              <span className="block truncate text-[8px] text-white/25">
                نوبت درآمدزا
              </span>

              <strong className="mt-3 block text-2xl font-bold tracking-[-0.04em]">
                {new Intl.NumberFormat(
                  "fa-IR",
                ).format(
                  report.revenueBookingCount,
                )}
              </strong>

              <div className="mt-2">
                <GrowthBadge
                  value={
                    report.bookingGrowth
                  }
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* KPI */}
      <section className="mt-4 grid min-w-0 grid-cols-2 gap-2.5 sm:gap-3 xl:grid-cols-4">
        <article className="min-w-0 overflow-hidden rounded-[1.4rem] bg-white p-4 shadow-[0_8px_30px_rgba(0,0,0,0.03)] sm:p-5">
          <div className="flex items-start justify-between gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-black/[0.045] sm:h-10 sm:w-10">
              <ReceiptText size={16} />
            </div>

            <span className="max-w-[80px] truncate text-[7px] text-black/25">
              متوسط
            </span>
          </div>

          <span className="mt-6 block text-[8px] text-black/30 sm:mt-7">
            میانگین مبلغ نوبت
          </span>

          <strong className="mt-1 block break-words text-[clamp(1.25rem,6vw,2rem)] font-bold leading-tight tracking-[-0.05em]">
            {formatPrice(
              report.averageTicket,
            )}
          </strong>

          <span className="mt-1 block text-[7px] text-black/25">
            تومان
          </span>

          <div className="mt-3">
            <GrowthBadge
              value={
                report.averageTicketGrowth
              }
            />
          </div>
        </article>

        <article className="min-w-0 overflow-hidden rounded-[1.4rem] bg-white p-4 shadow-[0_8px_30px_rgba(0,0,0,0.03)] sm:p-5">
          <div className="flex items-start justify-between gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-black/[0.045] sm:h-10 sm:w-10">
              <Wallet
                size={16}
              />
            </div>

            <span className="text-[7px] text-black/25">
              BOOKINGS
            </span>
          </div>

          <span className="mt-6 block text-[8px] text-black/30 sm:mt-7">
            کل نوبت‌ها
          </span>

          <strong className="mt-1 block text-2xl font-bold tracking-[-0.05em] sm:text-3xl">
            {new Intl.NumberFormat(
              "fa-IR",
            ).format(
              report.totalBookings,
            )}
          </strong>

          <span className="mt-1 block text-[7px] text-black/25">
            {report.revenueBookingCount} درآمدزا
          </span>
        </article>

        <article className="min-w-0 overflow-hidden rounded-[1.4rem] bg-white p-4 shadow-[0_8px_30px_rgba(0,0,0,0.03)] sm:p-5">
          <div className="flex items-start justify-between gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-black/[0.045] sm:h-10 sm:w-10">
              <Percent
                size={16}
              />
            </div>

            <span
              className={[
                "rounded-full px-2 py-1 text-[7px]",
                report.cancellationRate >
                10
                  ? "bg-red-50 text-red-700"
                  : "bg-emerald-50 text-emerald-700",
              ].join(" ")}
            >
              {report.cancellationRate >
              10
                ? "توجه"
                : "مطلوب"}
            </span>
          </div>

          <span className="mt-6 block text-[8px] text-black/30 sm:mt-7">
            نرخ لغو
          </span>

          <strong className="mt-1 block text-2xl font-bold tracking-[-0.05em] sm:text-3xl">
            {new Intl.NumberFormat(
              "fa-IR",
            ).format(
              report.cancellationRate,
            )}
            ٪
          </strong>

          <span className="mt-1 block text-[7px] text-black/25">
            دوره قبل:{" "}
            {new Intl.NumberFormat(
              "fa-IR",
            ).format(
              report.previousCancellationRate,
            )}
            ٪
          </span>
        </article>

        <article className="min-w-0 overflow-hidden rounded-[1.4rem] bg-[#c7a56b]/10 p-4 sm:p-5">
          <div className="flex items-start justify-between gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#c7a56b]/15 sm:h-10 sm:w-10">
              <TrendingUp
                size={16}
                className="text-[#80612f]"
              />
            </div>

            <span className="text-[7px] text-[#80612f]/55">
              PEAK
            </span>
          </div>

          <span className="mt-6 block text-[8px] text-[#80612f]/60 sm:mt-7">
            پربازده‌ترین ساعت
          </span>

          <strong className="mt-1 block text-2xl font-bold tracking-[-0.05em] sm:text-3xl">
            {strongestHour
              ? `${strongestHour.hour}:00`
              : "—"}
          </strong>

          <span className="mt-1 block text-[7px] text-[#80612f]/55">
            {strongestHour
              ? `${strongestHour.bookings} نوبت`
              : "اطلاعات کافی نیست"}
          </span>
        </article>
      </section>

      {/* Chart / payment health */}
      <section className="mt-4 grid min-w-0 gap-4 xl:grid-cols-[1.2fr_0.8fr] xl:gap-5">
        <FinancialChart
          days={
            report.dailyRevenue
          }
          maxRevenue={
            report.maxDailyRevenue
          }
        />

        <section className="min-w-0 overflow-hidden rounded-[1.6rem] bg-[#0a0a0c] p-4 text-white sm:rounded-[1.75rem] sm:p-6">
          <div className="flex min-w-0 items-start justify-between gap-4">
            <div className="min-w-0">
              <span className="text-[8px] tracking-[0.1em] text-white/25">
                PAYMENT HEALTH
              </span>

              <h2 className="mt-1 truncate text-lg font-bold sm:text-xl">
                سلامت پرداخت‌ها
              </h2>
            </div>

            <Wallet
              size={17}
              className="shrink-0 text-[#dec79f]"
            />
          </div>

          <div className="mt-6">
            <div className="flex h-2.5 overflow-hidden rounded-full bg-white/[0.05]">
              <div
                className="h-full bg-white transition-all duration-700"
                style={{
                  width: `${verifiedPercentage}%`,
                }}
              />

              <div
                className="h-full bg-[#c7a56b] transition-all duration-700"
                style={{
                  width: `${reviewPercentage}%`,
                }}
              />
            </div>
          </div>

          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-[7px] text-white/30">
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-white" />
              تأیید شده
            </span>

            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#c7a56b]" />
              در انتظار
            </span>
          </div>

          <div className="mt-6 space-y-2">
            <PaymentLine
              icon={
                <CheckCircle2 size={13} />
              }
              label="تأیید شده"
              count={
                report.verifiedCount
              }
              amount={
                report.verifiedAmount
              }
              tone="success"
            />

            <PaymentLine
              icon={
                <Clock3 size={13} />
              }
              label="در انتظار بررسی"
              count={
                report.reviewCount
              }
              amount={
                report.reviewAmount
              }
              tone="warning"
            />

            <PaymentLine
              icon={
                <XCircle size={13} />
              }
              label="رد شده"
              count={
                report.rejectedCount
              }
              amount={
                report.rejectedAmount
              }
              tone="danger"
            />
          </div>
        </section>
      </section>

      {/* Peak hours */}
      <section className="mt-4 min-w-0 overflow-hidden rounded-[1.6rem] bg-white p-4 shadow-[0_8px_30px_rgba(0,0,0,0.03)] sm:rounded-[1.75rem] sm:p-6">
        <div className="flex min-w-0 items-start justify-between gap-4">
          <div className="min-w-0">
            <span className="text-[8px] tracking-[0.1em] text-black/25">
              PEAK HOURS
            </span>

            <h2 className="mt-1 truncate text-lg font-bold sm:text-xl">
              ساعت‌های پربازده
            </h2>

            <p className="mt-1.5 text-[9px] leading-5 text-black/30">
              بر اساس نوبت‌های درآمدزا
            </p>
          </div>

          <TrendingUp
            size={17}
            className="shrink-0 text-black/20"
          />
        </div>

        {report.topHours.length ===
        0 ? (
          <div className="mt-5 rounded-[1.2rem] bg-[#f3f0ea] p-6 text-center">
            <p className="text-xs text-black/35">
              هنوز داده کافی وجود ندارد.
            </p>
          </div>
        ) : (
          <div className="mt-5 grid min-w-0 gap-2 sm:grid-cols-2 lg:grid-cols-5">
            {report.topHours.map(
              (item, index) => {
                const max =
                  report.topHours[0]
                    ?.revenue ?? 1;

                const width =
                  Math.max(
                    12,
                    Math.round(
                      (item.revenue /
                        max) *
                        100,
                    ),
                  );

                return (
                  <div
                    key={item.hour}
                    className="min-w-0 rounded-[1.2rem] bg-[#f3f0ea] p-3.5 sm:p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[8px] text-black/25">
                        #{index + 1}
                      </span>

                      <strong className="text-lg tracking-[-0.04em]">
                        {item.hour}:00
                      </strong>
                    </div>

                    <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-black/[0.07]">
                      <div
                        className="h-full rounded-full bg-black transition-all duration-700"
                        style={{
                          width: `${width}%`,
                        }}
                      />
                    </div>

                    <div className="mt-3 flex min-w-0 items-end justify-between gap-2">
                      <span className="shrink-0 text-[7px] text-black/35">
                        {item.bookings} نوبت
                      </span>

                      <strong className="min-w-0 truncate text-[8px]">
                        {formatPrice(
                          item.revenue,
                        )}
                      </strong>
                    </div>

                    <span className="mt-1 block text-[7px] text-black/20">
                      تومان
                    </span>
                  </div>
                );
              },
            )}
          </div>
        )}
      </section>

      {/* Daily report */}
      <section className="mt-4 min-w-0 overflow-hidden rounded-[1.6rem] bg-white p-4 shadow-[0_8px_30px_rgba(0,0,0,0.03)] sm:rounded-[1.75rem] sm:p-6">
        <div className="flex min-w-0 items-start justify-between gap-4">
          <div className="min-w-0">
            <span className="text-[8px] tracking-[0.1em] text-black/25">
              DAILY REPORT
            </span>

            <h2 className="mt-1 truncate text-lg font-bold sm:text-xl">
              گزارش روزانه
            </h2>
          </div>

          <Link
            href="/admin/financial"
            className="hidden shrink-0 items-center gap-1.5 text-[8px] text-black/35 sm:flex"
          >
            مشاهده کامل
            <ArrowLeft size={11} />
          </Link>
        </div>

        <div className="mt-5 space-y-2">
          {report.dailyRevenue.map(
            (day) => {
              const width =
                day.revenue === 0
                  ? 0
                  : Math.max(
                      3,
                      Math.round(
                        (day.revenue /
                          report.maxDailyRevenue) *
                          100,
                      ),
                    );

              return (
                <div
                  key={day.dateKey}
                  className="min-w-0 rounded-[1.15rem] bg-[#faf9f6] p-3 sm:p-4"
                >
                  <div className="flex min-w-0 items-center justify-between gap-3">
                    <div className="min-w-0">
                      <strong className="block truncate text-[10px] sm:text-xs">
                        {day.fullLabel}
                      </strong>

                      <span className="mt-1 block text-[7px] text-black/25">
                        {day.bookings} نوبت
                        {day.cancelled > 0 &&
                          ` · ${day.cancelled} لغو`}
                      </span>
                    </div>

                    <strong className="shrink-0 text-[9px] sm:text-[10px]">
                      {formatPrice(
                        day.revenue,
                      )}
                      <span className="mr-1 text-[7px] font-normal text-black/20">
                        تومان
                      </span>
                    </strong>
                  </div>

                  <div className="mt-3 h-1 overflow-hidden rounded-full bg-black/[0.05]">
                    <div
                      className="h-full rounded-full bg-black transition-all duration-700"
                      style={{
                        width: `${width}%`,
                      }}
                    />
                  </div>
                </div>
              );
            },
          )}
        </div>
      </section>
    </div>
  );
}

function PaymentLine({
  icon,
  label,
  count,
  amount,
  tone,
}: {
  icon: React.ReactNode;
  label: string;
  count: number;
  amount: number;
  tone:
    | "success"
    | "warning"
    | "danger";
}) {
  const iconClass =
    tone === "success"
      ? "bg-emerald-400/10 text-emerald-300"
      : tone === "warning"
        ? "bg-[#c7a56b]/10 text-[#dec79f]"
        : "bg-red-400/10 text-red-300";

  return (
    <div className="flex min-w-0 items-center justify-between gap-3 rounded-[1.05rem] border border-white/[0.06] bg-white/[0.025] p-3">
      <div className="flex min-w-0 items-center gap-2.5">
        <div
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${iconClass}`}
        >
          {icon}
        </div>

        <div className="min-w-0">
          <span className="block truncate text-[8px] text-white/60">
            {label}
          </span>

          <span className="mt-1 block text-[7px] text-white/20">
            {count} تراکنش
          </span>
        </div>
      </div>

      <strong className="shrink-0 text-[8px] text-white/65 sm:text-[9px]">
        {formatPrice(amount)}
        <span className="mr-1 text-[6px] font-normal text-white/20">
          تومان
        </span>
      </strong>
    </div>
  );
}