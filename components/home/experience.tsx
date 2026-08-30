import Image from "next/image";
import { Reveal } from "@/components/shared/reveal";

export function Experience() {
  return (
    <section
      id="experience"
      className="overflow-hidden bg-[#0a0a0c] py-20 text-white sm:py-28 lg:py-36"
    >
      <div className="molr-container">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <Reveal>
            <div className="lg:sticky lg:top-32 lg:self-start">
              <span className="molr-eyebrow text-white/30">
                THE MOLR EXPERIENCE — 02
              </span>

              <h2 className="molr-section-title mt-5 max-w-lg">
                برای
                <br />
                <span className="text-white/45">
                  خودت،
                </span>
                <br />
                زمان بگذار.
              </h2>

              <p className="mt-6 max-w-md text-sm leading-8 text-white/45">
                مولر قرار نیست فقط جایی باشد که موهایت را اصلاح
                می‌کنی. قرار است چند دقیقه از شلوغی روز فاصله
                بگیری و با ظاهر بهتر برگردی.
              </p>

              <div className="mt-8 flex gap-8">
                <div>
                  <span className="block text-3xl font-bold">
                    01
                  </span>
                  <span className="mt-1 block text-[10px] text-white/30">
                    رزرو ساده
                  </span>
                </div>

                <div>
                  <span className="block text-3xl font-bold">
                    02
                  </span>
                  <span className="mt-1 block text-[10px] text-white/30">
                    زمان‌بندی دقیق
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="relative overflow-hidden rounded-[2rem]">
              <div className="relative aspect-[0.82] sm:aspect-[0.9] lg:aspect-[0.78]">
                <Image
                  src="/images/experience.webp"
                  alt="فضای داخلی و تجربه مولر"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/5" />

                <div className="absolute bottom-5 left-5 right-5 sm:bottom-7 sm:left-7 sm:right-7">
                  <div className="glass-dark rounded-[1.4rem] p-5 sm:p-6">
                    <span className="text-[9px] tracking-[0.18em] text-white/30">
                      MOLR PHILOSOPHY
                    </span>

                    <p className="mt-3 max-w-sm text-base font-medium leading-8 text-white/85 sm:text-lg">
                      کیفیت واقعی، از جایی شروع می‌شود که
                      جزئیات دیگر دیده نمی‌شوند.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}