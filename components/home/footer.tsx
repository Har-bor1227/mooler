import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpLeft,
  MapPin,
  Phone,
} from "lucide-react";

export function Footer() {
  return (
    <footer
      id="contact"
      className="bg-[#f3f0ea] px-4 pb-5 pt-14 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-[1280px]">
        <div className="grid gap-10 border-b border-black/8 pb-10 md:grid-cols-2 lg:grid-cols-[1.4fr_0.7fr_0.8fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-black text-sm font-bold text-white">
                M
              </span>

              <div>
                <div className="text-lg font-bold">
                  مولر
                </div>

                <div className="text-[8px] tracking-[0.2em] text-black/30">
                  BARBER STUDIO
                </div>
              </div>
            </div>

            <p className="mt-5 max-w-sm text-sm leading-8 text-black/42">
              تجربه‌ای ساده، دقیق و مدرن برای زمانی که می‌خواهی
              بهتر دیده شوی.
            </p>
          </div>

          <div>
            <span className="text-[10px] font-bold text-black/30">
              NAVIGATION
            </span>

            <nav className="mt-4 flex flex-col gap-3 text-sm">
              <Link
                href="#services"
                className="text-black/55 transition hover:text-black"
              >
                خدمات
              </Link>

              <Link
                href="#experience"
                className="text-black/55 transition hover:text-black"
              >
                تجربه مولر
              </Link>

              <Link
                href="#gallery"
                className="text-black/55 transition hover:text-black"
              >
                گالری
              </Link>

              <Link
                href="/reserve"
                className="flex items-center gap-1.5 text-black/70"
              >
                رزرو نوبت
                <ArrowLeft size={13} />
              </Link>
            </nav>
          </div>

          <div>
            <span className="text-[10px] font-bold text-black/30">
              CONTACT
            </span>

            <div className="mt-4 space-y-4">
              <a
                href="tel:"
                className="flex items-center gap-2 text-sm text-black/55"
              >
                <Phone size={15} />
                تماس با مولر
              </a>

              <div className="flex items-start gap-2 text-sm text-black/55">
                <MapPin
                  size={15}
                  className="mt-0.5 shrink-0"
                />

                <span>
                  آدرس آرایشگاه
                  <br />
                  <span className="text-black/30">
                    بعداً اینجا قرار می‌گیرد
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-5 text-[10px] text-black/25 sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {new Date().getFullYear()} MOLR
          </span>

          <Link
            href="#"
            className="inline-flex items-center gap-1.5 transition hover:text-black"
          >
            بازگشت به بالا
            <ArrowUpLeft size={12} />
          </Link>
        </div>
      </div>
    </footer>
  );
}