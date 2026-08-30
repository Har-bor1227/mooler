import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  Clock3,
} from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-[#08080a] text-white">
      {/* Desktop image */}
      <div className="absolute inset-0 hidden md:block">
        <Image
          src="/images/hero-desktop.webp"
          alt="فضای مدرن مولر"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* Mobile image */}
      <div className="absolute inset-0 md:hidden">
        <Image
          src="/images/hero-mobile.webp"
          alt="فضای مدرن مولر"
          fill
          priority
          sizes="100vw"
          className="
            object-cover
            object-[58%_center]
          "
        />
      </div>

      {/* Cinematic overlays */}
      <div className="absolute inset-0 bg-black/30" />

      <div
        className="
          absolute inset-0
          bg-[linear-gradient(180deg,rgba(5,5,7,0.18)_0%,rgba(5,5,7,0.18)_42%,rgba(5,5,7,0.9)_100%)]
        "
      />

      <div
        className="
          absolute inset-0
          bg-[radial-gradient(circle_at_75%_25%,rgba(199,165,107,0.18),transparent_22rem)]
        "
      />

      <div className="absolute -left-20 top-1/3 h-64 w-64 rounded-full bg-[#c7a56b]/10 blur-3xl" />

      {/* Content */}
      <div className="relative z-10 flex min-h-[100svh] items-end">
        <div className="molr-container w-full pb-28 pt-32 sm:pb-16 lg:pb-20">
          <div className="max-w-[850px]">
            <div className="molr-hero-reveal flex items-center gap-3 text-[10px] uppercase tracking-[0.2em] text-white/55">
              <span className="h-px w-7 bg-[#dec79f]" />
              Molr Barber Studio
            </div>

            <h1
              className="
                molr-hero-title
                mt-5
                max-w-[780px]
                text-[clamp(3.6rem,14vw,8.5rem)]
                font-bold
                leading-[0.88]
                tracking-[-0.065em]
              "
            >
              جایی برای
              <br />
              <span className="text-white/52">
                بهتر دیده شدن.
              </span>
            </h1>

            <p
              className="
                molr-hero-copy
                mt-6 max-w-[560px]
                text-[13px] leading-8
                text-white/58
                sm:text-base
              "
            >
              اصلاح دقیق، فضای آرام و تجربه‌ای که برای تو
              طراحی شده. نوبتت را آنلاین انتخاب کن و با خیال
              راحت بیا.
            </p>

            <div className="molr-hero-actions mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/reserve"
                className="
                  group
                  inline-flex min-h-14
                  items-center justify-center gap-2
                  rounded-full
                  bg-white px-7
                  text-sm font-bold text-black
                  shadow-[0_20px_50px_rgba(0,0,0,0.2)]
                  transition-all duration-500
                  hover:-translate-y-1
                "
              >
                رزرو نوبت
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-black text-white transition-transform duration-500 group-hover:-translate-x-1">
                  <ArrowLeft size={14} />
                </span>
              </Link>

              <Link
                href="#experience"
                className="
                  glass-dark
                  inline-flex min-h-14
                  items-center justify-center
                  rounded-full px-7
                  text-sm font-medium text-white/80
                  transition-all duration-500
                  hover:bg-white/12
                "
              >
                تجربه مولر
              </Link>
            </div>

            <div className="molr-hero-meta mt-7 flex items-center gap-4 text-[11px] text-white/42">
              <div className="flex items-center gap-2">
                <Clock3 size={13} />
                رزرو در کمتر از ۱ دقیقه
              </div>

              <span className="h-1 w-1 rounded-full bg-white/20" />

              <span>۷ روز آینده</span>
            </div>
          </div>

          {/* Bottom hero marker */}
          <div className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 items-center gap-3 text-[9px] tracking-[0.2em] text-white/25 sm:flex">
            <span>SCROLL</span>
            <span className="h-px w-10 bg-white/20" />
          </div>
        </div>
      </div>
    </section>
  );
}