import Link from "next/link";
import {
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

type BookingHeaderProps = {
  stepLabel: string;
};

export function BookingHeader({
  stepLabel,
}: BookingHeaderProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-black/[0.06] bg-[#f3f0ea]/90 backdrop-blur-xl">
      <div className="mx-auto w-full max-w-[1180px] px-4 sm:px-6 lg:px-8">
        <div className="flex min-h-[68px] items-center justify-between gap-4">
          <Link
            href="/"
            className="flex min-w-0 items-center gap-2.5"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-black text-[11px] font-bold text-white">
              M
            </span>

            <div className="min-w-0">
              <span className="block text-sm font-bold">
                مولر
              </span>

              <span className="block truncate text-[7px] tracking-[0.2em] text-black/30">
                BARBER STUDIO
              </span>
            </div>
          </Link>

          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 text-[10px] text-black/30 sm:flex">
              <ShieldCheck size={14} />
              رزرو امن
            </div>

            <div className="h-4 w-px bg-black/10 sm:block" />

            <span className="text-[10px] font-medium text-black/35">
              {stepLabel}
            </span>

            <Link
              href="/"
              aria-label="بازگشت به سایت"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-black/[0.05]"
            >
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}