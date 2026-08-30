import Link from "next/link";
import {
  ArrowLeft,
  Clock3,
} from "lucide-react";
import { Reveal } from "@/components/shared/reveal";

const services = [
  {
    number: "01",
    title: "اصلاح مو",
    description:
      "فرم دقیق، متناسب با صورت و استایل شخصی تو.",
    time: "۳۰ دقیقه",
  },
  {
    number: "02",
    title: "اصلاح ریش",
    description:
      "خطوط تمیز و فرم‌دهی دقیق برای یک ظاهر مرتب.",
    time: "۲۰ دقیقه",
  },
  {
    number: "03",
    title: "مو + ریش",
    description:
      "وقتی می‌خواهی همه جزئیات ظاهر با هم هماهنگ باشند.",
    time: "۵۰ دقیقه",
  },
];

export function Services() {
  return (
    <section
      id="services"
      className="bg-[#f3f0ea] py-20 sm:py-28 lg:py-36"
    >
      <div className="molr-container">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <span className="molr-eyebrow text-black/35">
                SERVICES — 01
              </span>

              <h2 className="molr-section-title mt-4 max-w-2xl">
                سادگی،
                <br />
                وقتی همه‌چیز
                <span className="text-black/35"> دقیق است.</span>
              </h2>
            </div>

            <p className="max-w-md text-sm leading-8 text-black/48">
              خدمات مولر کوتاه، شفاف و مشخص‌اند؛ بدون انتخاب‌های
              گیج‌کننده. فقط چیزی که واقعاً لازم داری.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 sm:mt-14">
          {services.map((service, index) => (
            <Reveal
              key={service.number}
              delay={index * 80}
            >
              <Link
                href="/reserve"
                className="
                  group
                  grid min-h-[132px]
                  grid-cols-[48px_1fr_auto]
                  items-center
                  gap-4
                  border-t border-black/10
                  py-6
                  sm:min-h-[160px]
                  sm:grid-cols-[80px_1fr_auto]
                  sm:gap-7
                  sm:py-8
                  lg:grid-cols-[90px_1fr_260px_auto]
                "
              >
                <span className="text-xs text-black/25 sm:text-sm">
                  {service.number}
                </span>

                <div>
                  <h3 className="text-[1.45rem] font-bold tracking-[-0.035em] sm:text-2xl lg:text-3xl">
                    {service.title}
                  </h3>

                  <p className="mt-2 max-w-xl text-xs leading-7 text-black/42 sm:text-sm">
                    {service.description}
                  </p>
                </div>

                <div className="hidden items-center gap-2 text-xs text-black/35 lg:flex">
                  <Clock3 size={14} />
                  {service.time}
                </div>

                <span
                  className="
                    flex h-11 w-11 items-center justify-center
                    rounded-full
                    border border-black/10
                    transition-all duration-500
                    group-hover:bg-black
                    group-hover:text-white
                    group-hover:-translate-x-1
                  "
                >
                  <ArrowLeft size={16} />
                </span>
              </Link>
            </Reveal>
          ))}

          <div className="border-t border-black/10" />
        </div>

        <Reveal delay={220}>
          <div className="mt-6 flex items-center justify-between text-xs text-black/35">
            <span>قیمت و زمان دقیق هنگام رزرو نمایش داده می‌شود.</span>

            <Link
              href="/reserve"
              className="hidden items-center gap-1.5 font-medium text-black sm:flex"
            >
              شروع رزرو
              <ArrowLeft size={13} />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}