import type { ReactNode } from "react";

import { AdminShell } from "@/components/admin/admin-shell";

export default function AdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div dir="rtl">
      <AdminShell>
        {children}
      </AdminShell>
    </div>
  );
}