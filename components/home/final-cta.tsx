import Link from "next/link";
import {
  ArrowLeft,
} from "lucide-react";

export function FinalCta() {
  return (
    <section className="bg-[#f3f0ea] px-3 pb-3 sm:px-5 sm:pb-5 lg:px-6 lg:pb-6">
      <div className="relative overflow-hidden rounded-[2rem] bg-[#0a0a0c] px-5 py-16 text-white sm:px-10 sm:py-24 lg:px-16 lg:py-32">
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#c7a56b]/15 blur-3xl" />

        <div className="absolute -bottom-32 -left-24 h-72 w-72 rounded-full bg-white/[0.025] blur-3xl" />

        <div className="relative mx-auto max-w-4xl text-center">
          <span className="molr-eyebrow text-white/28">
            YOUR CHAIR IS WAITING
          </span>

          <h2 className="mt-5 text-[clamp(2.8rem,9vw,7rem)] font-bold leading-[0.92] tracking-[-0.06em]">
            نوبت بعدی،
            <br />
            <span className="text-white/42">
              اینجاست.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-lg text-sm leading-8 text-white/42">
            روز و ساعت موردنظرت را انتخاب کن و تجربه مولر را
            شروع کن.
          </p>

          <Link
            href="/reserve"
            className="
              group
              mt-8 inline-flex min-h-14
              items-center gap-2
              rounded-full
              bg-white px-7
              text-sm font-bold text-black
              transition-all duration-500
              hover:-translate-y-1
            "
          >
            رزرو نوبت
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-black text-white transition-transform duration-500 group-hover:-translate-x-1">
              <ArrowLeft size={14} />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}