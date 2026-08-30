const labels: Record<
  string,
  string
> = {
  PENDING_PAYMENT:
    "در انتظار پرداخت",
  PAYMENT_REVIEW:
    "در انتظار بررسی",
  CONFIRMED:
    "تأیید شده",
  REJECTED:
    "رد شده",
  CANCELLED:
    "لغو شده",
  COMPLETED:
    "تکمیل شده",
};

export function BookingStatusBadge({
  status,
}: {
  status: string;
}) {
  const tone =
    status === "CONFIRMED" ||
    status === "COMPLETED"
      ? "bg-emerald-50 text-emerald-700 border-emerald-200"
      : status === "PAYMENT_REVIEW"
        ? "bg-amber-50 text-amber-700 border-amber-200"
        : status === "REJECTED" ||
            status === "CANCELLED"
          ? "bg-red-50 text-red-700 border-red-200"
          : "bg-black/[0.04] text-black/45 border-black/[0.07]";

  return (
    <span
      className={`
        inline-flex
        min-h-7
        items-center
        rounded-full
        border
        px-2.5
        text-[9px]
        font-medium
        ${tone}
      `}
    >
      {labels[status] ?? status}
    </span>
  );
}