import Link from "next/link";
import {
  ArrowLeft,
  Check,
} from "lucide-react";
import { Reveal } from "@/components/shared/reveal";

const days = [
  {
    day: "شنبه",
    date: "۰۹",
    selected: true,
  },
  {
    day: "یکشنبه",
    date: "۱۰",
    selected: false,
  },
  {
    day: "دوشنبه",
    date: "۱۱",
    selected: false,
  },
  {
    day: "سه‌شنبه",
    date: "۱۲",
    selected: false,
  },
];

const times = [
  "۱۰:۰۰",
  "۱۰:۳۰",
  "۱۲:۰۰",
  "۱۵:۳۰",
  "۱۷:۰۰",
  "۱۸:۳۰",
];

export function AvailabilityPreview() {
  return (
    <section className="bg-white py-20 sm:py-28 lg:py-36">
      <div className="molr-container">
        <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:items-center lg:gap-24">
          <Reveal>
            <div>
              <span className="molr-eyebrow text-black/35">
                LIVE AVAILABILITY — 04
              </span>

              <h2 className="molr-section-title mt-4">
                انتخاب کن.
                <br />
                <span className="text-black/35">
                  تمام.
                </span>
              </h2>

              <p className="mt-6 max-w-md text-sm leading-8 text-black/45">
                فقط روز و ساعت مناسب را انتخاب کن. سیستم رزرو
                مولر زمان‌های آزاد را برای هفت روز آینده به تو
                نشان می‌دهد.
              </p>

              <Link
                href="/reserve"
                className="
                  mt-7 inline-flex min-h-13
                  items-center gap-2
                  rounded-full
                  bg-black px-6
                  text-sm font-bold text-white
                  transition-all duration-500
                  hover:-translate-y-1
                "
              >
                دیدن زمان‌های آزاد
                <ArrowLeft size={16} />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="rounded-[2rem] bg-[#f3f0ea] p-3 sm:p-5">
              <div className="rounded-[1.6rem] bg-white p-4 shadow-[0_20px_70px_rgba(0,0,0,0.06)] sm:p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[10px] text-black/30">
                      PICK A TIME
                    </span>

                    <h3 className="mt-1 text-lg font-bold">
                      زمان نوبت
                    </h3>
                  </div>

                  <span className="rounded-full bg-black/5 px-3 py-1.5 text-[9px] text-black/40">
                    ۷ روز
                  </span>
                </div>

                <div className="mt-6 flex gap-2 overflow-x-auto pb-1">
                  {days.map((item) => (
                    <div
                      key={item.date}
                      className={`
                        min-w-[76px] rounded-[1.1rem]
                        border p-3 text-center
                        ${
                          item.selected
                            ? "border-black bg-black text-white"
                            : "border-black/8 bg-white text-black"
                        }
                      `}
                    >
                      <span
                        className={`
                          block text-[9px]
                          ${
                            item.selected
                              ? "text-white/50"
                              : "text-black/32"
                          }
                        `}
                      >
                        {item.day}
                      </span>

                      <span className="mt-1 block text-lg font-bold">
                        {item.date}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-7 grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {times.map((time, index) => (
                    <div
                      key={time}
                      className={`
                        flex min-h-12 items-center
                        justify-between rounded-xl
                        border px-3.5 text-xs
                        ${
                          index === 3
                            ? "border-black bg-black text-white"
                            : "border-black/8 text-black/65"
                        }
                      `}
                    >
                      {time}

                      {index === 3 ? (
                        <Check size={13} />
                      ) : null}
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex items-center justify-between rounded-[1.2rem] bg-[#f3f0ea] px-4 py-3.5">
                  <span className="text-[10px] text-black/35">
                    وضعیت
                  </span>

                  <span className="flex items-center gap-1.5 text-[10px] font-medium text-emerald-700">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                    زمان‌های آزاد
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}