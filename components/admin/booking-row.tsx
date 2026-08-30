import {
  Clock3,
  Phone,
} from "lucide-react";

type BookingRowProps = {
  firstName: string;
  lastName: string;
  phone: string;
  startTime: string;
  price: number;
  status: string;
  trackingCode?: string;
};

function formatPrice(value: number) {
  return new Intl.NumberFormat(
    "fa-IR",
  ).format(value);
}

const statusLabels: Record<
  string,
  string
> = {
  PAYMENT_REVIEW: "در انتظار بررسی",
  CONFIRMED: "تأیید شده",
  REJECTED: "رد شده",
  CANCELLED: "لغو شده",
  COMPLETED: "تکمیل شده",
  PENDING_PAYMENT: "در انتظار پرداخت",
};

export function BookingRow({
  firstName,
  lastName,
  phone,
  startTime,
  price,
  status,
  trackingCode,
}: BookingRowProps) {
  return (
    <article className="rounded-[1.4rem] border border-black/[0.06] bg-white p-4">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-sm font-bold">
            {firstName} {lastName}
          </h3>

          <div className="mt-2 flex flex-wrap items-center gap-3 text-[10px] text-black/35">
            <span className="flex items-center gap-1.5">
              <Phone size={12} />
              {phone}
            </span>

            <span className="flex items-center gap-1.5">
              <Clock3 size={12} />
              {startTime}
            </span>
          </div>
        </div>

        <span className="rounded-full bg-[#f3f0ea] px-3 py-1.5 text-[9px] text-black/45">
          {statusLabels[status] ??
            status}
        </span>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-black/[0.06] pt-4">
        <div>
          <span className="block text-[8px] text-black/25">
            مبلغ
          </span>

          <strong className="mt-1 block text-sm">
            {formatPrice(price)} تومان
          </strong>
        </div>

        {trackingCode && (
          <div className="text-left">
            <span className="block text-[8px] text-black/25">
              کد پیگیری
            </span>

            <strong
              dir="ltr"
              className="mt-1 block text-xs tracking-wide"
            >
              {trackingCode}
            </strong>
          </div>
        )}
      </div>
    </article>
  );
}