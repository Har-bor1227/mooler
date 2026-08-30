"use client";

import Link from "next/link";
import {
  ArrowLeft,
  Menu,
  Phone,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";

const links = [
  { label: "خدمات", href: "#services" },
  { label: "مولر", href: "#experience" },
  { label: "گالری", href: "#gallery" },
  { label: "تماس", href: "#contact" },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };

    onScroll();

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    return () =>
      window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header
        className={`
          safe-top fixed inset-x-0 top-0 z-50
          transition-all duration-500
          ${scrolled ? "pt-2 sm:pt-3" : "pt-3 sm:pt-5"}
        `}
      >
        <div className="molr-container">
          <div
            className={`
              flex min-h-[4rem] items-center justify-between
              rounded-[1.35rem]
              px-3 py-2
              text-white
              transition-all duration-500
              ${
                scrolled
                  ? "glass-dark-strong shadow-[0_12px_40px_rgba(0,0,0,0.2)]"
                  : "bg-black/10"
              }
            `}
          >
            {/* Logo */}
            <Link
              href="/"
              className="flex items-center gap-3"
              aria-label="مولر"
            >
              <span
                className="
                  relative flex h-10 w-10 shrink-0
                  items-center justify-center
                  overflow-hidden rounded-full
                  border border-white/15
                  bg-white/[0.07]
                "
              >
                <span className="text-sm font-bold tracking-[0.08em]">
                  M
                </span>

                <span
                  className="
                    absolute inset-0
                    rounded-full
                    border border-[#dec79f]/30
                    opacity-60
                  "
                />
              </span>

              <span className="hidden sm:block">
                <span className="block text-sm font-bold">
                  مولر
                </span>

                <span className="mt-0.5 block text-[8px] tracking-[0.18em] text-white/40">
                  BARBER STUDIO
                </span>
              </span>
            </Link>

            {/* Desktop navigation */}
            <nav className="hidden items-center gap-8 lg:flex">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="
                    relative text-sm text-white/55
                    transition-colors duration-300
                    hover:text-white
                  "
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Desktop actions */}
            <div className="hidden items-center gap-2 lg:flex">
              <a
                href="#contact"
                aria-label="تماس"
                className="
                  flex h-11 w-11 items-center justify-center
                  rounded-full border border-white/10
                  bg-white/[0.06]
                  transition-all duration-300
                  hover:bg-white/12
                "
              >
                <Phone size={16} />
              </a>

              <Link
                href="/reserve"
                className="
                  inline-flex min-h-11 items-center gap-2
                  rounded-full bg-white px-5
                  text-sm font-bold text-black
                  transition-all duration-300
                  hover:-translate-y-0.5
                  hover:shadow-[0_10px_30px_rgba(255,255,255,0.12)]
                "
              >
                رزرو نوبت
                <ArrowLeft size={15} />
              </Link>
            </div>

            {/* Mobile actions */}
            <div className="flex items-center gap-2 lg:hidden">
              <Link
                href="/reserve"
                className="
                  inline-flex h-10 items-center
                  gap-1.5 rounded-full
                  bg-white px-4
                  text-xs font-bold text-black
                "
              >
                رزرو
                <ArrowLeft size={13} />
              </Link>

              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                aria-label="باز کردن منو"
                className="
                  flex h-10 w-10 items-center justify-center
                  rounded-full
                  border border-white/10
                  bg-white/[0.06]
                "
              >
                <Menu size={19} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile navigation */}
      <div
        className={`
          fixed inset-0 z-[100] lg:hidden
          ${
            menuOpen
              ? "pointer-events-auto"
              : "pointer-events-none"
          }
        `}
      >
        <button
          type="button"
          aria-label="بستن منو"
          onClick={closeMenu}
          className={`
            absolute inset-0 bg-black/60
            transition-opacity duration-500
            ${menuOpen ? "opacity-100" : "opacity-0"}
          `}
        />

        <aside
          className={`
            safe-top safe-bottom
            absolute inset-y-0 right-0
            flex w-[min(88%,390px)] flex-col
            bg-[#0a0a0c] px-5 py-5 text-white
            transition-transform duration-500
            ease-[cubic-bezier(.22,1,.36,1)]
            ${
              menuOpen
                ? "translate-x-0"
                : "translate-x-full"
            }
          `}
        >
          <div className="flex items-center justify-between">
            <div>
              <span className="block text-lg font-bold">
                مولر
              </span>

              <span className="text-[8px] tracking-[0.2em] text-white/30">
                BARBER STUDIO
              </span>
            </div>

            <button
              type="button"
              onClick={closeMenu}
              aria-label="بستن"
              className="
                flex h-11 w-11 items-center justify-center
                rounded-full
                border border-white/10
                bg-white/[0.05]
              "
            >
              <X size={20} />
            </button>
          </div>

          <nav className="mt-12">
            {links.map((link, index) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="
                  flex min-h-[4.75rem]
                  items-center justify-between
                  border-b border-white/8
                  text-2xl font-medium
                  text-white/80
                "
              >
                <span>{link.label}</span>

                <span className="text-xs text-white/20">
                  0{index + 1}
                </span>
              </Link>
            ))}
          </nav>

          <div className="mt-auto">
            <div className="rounded-[1.6rem] border border-white/8 bg-white/[0.045] p-5">
              <span className="text-xs text-[#dec79f]">
                YOUR NEXT LOOK
              </span>

              <h2 className="mt-3 text-2xl font-bold leading-8">
                وقتشه نوبتت رو بگیری.
              </h2>

              <Link
                href="/reserve"
                onClick={closeMenu}
                className="
                  mt-6 flex min-h-13
                  items-center justify-center gap-2
                  rounded-full bg-white
                  text-sm font-bold text-black
                "
              >
                رزرو نوبت
                <ArrowLeft size={16} />
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}