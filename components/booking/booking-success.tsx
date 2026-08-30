import Link from "next/link";
import {
  ArrowLeft,
  Check,
  Clock3,
} from "lucide-react";

type BookingSuccessProps = {
  dateLabel: string;
  time: string;
};

export function BookingSuccess({
  dateLabel,
  time,
}: BookingSuccessProps) {
  return (
    <div className="mx-auto max-w-xl py-4 sm:py-10">
      <div className="overflow-hidden rounded-[2rem] bg-[#0a0a0c] px-5 py-8 text-center text-white shadow-[0_30px_100px_rgba(0,0,0,0.17)] sm:px-9 sm:py-10">
        <div className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.045]">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-black">
            <Check size={22} />
          </div>

          <span className="absolute inset-0 rounded-full border border-[#c7a56b]/15" />
        </div>

        <span className="mt-7 block text-[9px] font-medium tracking-[0.2em] text-[#dec79f]">
          REQUEST RECEIVED
        </span>

        <h1 className="mt-4 text-[clamp(2rem,9vw,3rem)] font-bold leading-[1.05] tracking-[-0.05em]">
          درخواستت ثبت شد.
        </h1>

        <p className="mt-5 text-sm leading-8 text-white/42">
          نوبت و تراکنش شما با موفقیت ثبت شده و در حال بررسی است.
          پس از تأیید، نوبت شما قطعی خواهد شد.
        </p>

        <div className="mt-7 rounded-[1.5rem] border border-white/[0.08] bg-white/[0.035] p-5 text-right">
          <div className="flex items-center gap-3 border-b border-white/[0.07] pb-4">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/[0.06] text-[#dec79f]">
              <Clock3 size={14} />
            </div>

            <div>
              <span className="block text-[9px] text-white/25">
                زمان نوبت
              </span>

              <strong className="mt-1 block text-base">
                {time}
              </strong>
            </div>
          </div>

          <div className="pt-4">
            <span className="block text-[9px] text-white/25">
              تاریخ
            </span>

            <strong className="mt-1 block text-sm">
              {dateLabel}
            </strong>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-center gap-2 text-[9px] text-white/25">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#c7a56b]" />
          در انتظار بررسی تراکنش
        </div>

        <Link
          href="/"
          className="
            mt-7
            flex min-h-[52px]
            items-center justify-center gap-2
            rounded-full
            bg-white
            text-xs font-bold text-black
            transition
            active:scale-[0.98]
          "
        >
          بازگشت به صفحه اصلی
          <ArrowLeft size={15} />
        </Link>
      </div>
    </div>
  );
}