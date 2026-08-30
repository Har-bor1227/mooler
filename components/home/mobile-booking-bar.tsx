import Link from "next/link";
import { ArrowLeft, CalendarDays } from "lucide-react";

export function MobileBookingBar() {
  return (
    <div
      className="
        safe-bottom
        fixed inset-x-0 bottom-0 z-40
        border-t border-black/8
        bg-white/88
        px-3 py-2.5
        backdrop-blur-xl
        lg:hidden
      "
    >
      <Link
        href="/reserve"
        className="
          flex min-h-12 items-center
          justify-between
          rounded-full
          bg-black
          px-4
          text-white
          shadow-[0_10px_30px_rgba(0,0,0,0.18)]
        "
      >
        <span className="flex items-center gap-2 text-xs font-semibold">
          <CalendarDays size={15} />
          رزرو نوبت
        </span>

        <span className="flex items-center gap-1 text-[10px] text-white/60">
          انتخاب روز و ساعت
          <ArrowLeft size={13} />
        </span>
      </Link>
    </div>
  );
}