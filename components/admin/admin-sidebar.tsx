import Link from "next/link";
import {
  BarChart3,
  CalendarDays,
  ClipboardList,
  Clock3,
  Settings,
  WalletCards,
} from "lucide-react";

const items = [
  {
    href: "/admin/dashboard",
    label: "داشبورد",
    icon: BarChart3,
  },
  {
    href: "/admin/bookings",
    label: "نوبت‌ها",
    icon: ClipboardList,
  },
  {
    href: "/admin/schedule",
    label: "برنامه کاری",
    icon: Clock3,
  },
  {
    href: "/admin/services",
    label: "خدمات",
    icon: CalendarDays,
  },
  {
    href: "/admin/financial",
    label: "مالی",
    icon: WalletCards,
  },
  {
    href: "/admin/settings",
    label: "تنظیمات",
    icon: Settings,
  },
];

export function AdminSidebar() {
  return (
    <aside className="hidden w-[250px] shrink-0 lg:block">
      <div className="sticky top-5">
        <div className="rounded-[1.75rem] bg-[#0a0a0c] p-4 text-white">
          <div className="flex items-center gap-3 px-2 py-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-xs font-bold text-black">
              M
            </div>

            <div>
              <div className="text-sm font-bold">
                مولر
              </div>

              <div className="text-[8px] tracking-[0.18em] text-white/30">
                ADMIN PANEL
              </div>
            </div>
          </div>

          <nav className="mt-4 space-y-1">
            {items.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="
                    flex min-h-11
                    items-center gap-3
                    rounded-xl
                    px-3
                    text-xs text-white/50
                    transition-all duration-200
                    hover:bg-white/[0.06]
                    hover:text-white
                  "
                >
                  <Icon size={16} />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>
    </aside>
  );
}