"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import {
  ADMIN_SESSION_COOKIE,
} from "@/lib/auth/admin-session";

export async function logoutAdmin() {
  const cookieStore =
    await cookies();

  cookieStore.set({
    name: ADMIN_SESSION_COOKIE,
    value: "",
    httpOnly: true,
    secure:
      process.env.NODE_ENV ===
      "production",
    sameSite: "lax",
    path: "/admin",
    maxAge: 0,
  });

  redirect("/admin/login");
}