import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { AdminSidebar } from "@/components/admin/admin-sidebar";
import { AdminMobileNav } from "@/components/admin/admin-mobile-nav";
import { logoutAdmin } from "@/app/admin/actions";

export function AdminShell({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="min-h-svh bg-[#f3f0ea]">
      <header className="sticky top-0 z-40 border-b border-black/[0.06] bg-[#f3f0ea]/90 backdrop-blur-xl">
        <div className="mx-auto flex min-h-[68px] max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div>
            <span className="block text-sm font-bold">
              پنل مدیریت
            </span>

            <span className="block text-[8px] tracking-[0.16em] text-black/30">
              MOLR ADMIN
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/"
              className="hidden min-h-10 items-center gap-1.5 rounded-full border border-black/8 bg-white/60 px-4 text-xs text-black/55 transition hover:bg-white sm:inline-flex"
            >
              مشاهده سایت
              <ArrowLeft size={13} />
            </Link>

            <form action={logoutAdmin}>
              <button
                type="submit"
                className="
                  flex min-h-10
                  items-center justify-center
                  rounded-full
                  bg-black
                  px-4
                  text-xs font-bold text-white
                  transition
                  hover:-translate-y-0.5
                "
              >
                خروج
              </button>
            </form>
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-[1440px] gap-5 px-4 pb-24 pt-5 sm:px-6 lg:px-8 lg:pb-10">
        <AdminSidebar />

        <main className="min-w-0 flex-1">
          {children}
        </main>
      </div>

      <AdminMobileNav />
    </div>
  );
}