"use client";

import Link from "next/link";
import {
  BarChart3,
  ClipboardList,
  Clock3,
  MoreHorizontal,
} from "lucide-react";

const items = [
  {
    href: "/admin/dashboard",
    label: "خانه",
    icon: BarChart3,
  },
  {
    href: "/admin/bookings",
    label: "نوبت‌ها",
    icon: ClipboardList,
  },
  {
    href: "/admin/schedule",
    label: "برنامه",
    icon: Clock3,
  },
];

export function AdminMobileNav() {
  return (
    <nav
      className="
        fixed inset-x-0 bottom-0
        z-50 lg:hidden
        border-t border-black/[0.07]
        bg-white/90
        px-3 pb-[calc(0.65rem+env(safe-area-inset-bottom))]
        pt-2
        backdrop-blur-xl
      "
    >
      <div className="mx-auto grid max-w-[600px] grid-cols-4 gap-1">
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className="
                flex min-h-12
                flex-col items-center justify-center
                gap-1
                rounded-xl
                text-[9px]
                text-black/40
              "
            >
              <Icon size={17} />
              {item.label}
            </Link>
          );
        })}

        <button
          type="button"
          className="
            flex min-h-12
            flex-col items-center justify-center
            gap-1
            rounded-xl
            text-[9px]
            text-black/40
          "
        >
          <MoreHorizontal size={17} />
          بیشتر
        </button>
      </div>
    </nav>
  );
}