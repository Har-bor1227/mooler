"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import {
  ADMIN_SESSION_COOKIE,
  createAdminSession,
  isValidAdminCredentials,
} from "@/lib/auth/admin-session";

type LoginResult = {
  ok: boolean;
  message?: string;
};

export async function loginAdmin(
  _previousState: LoginResult,
  formData: FormData,
): Promise<LoginResult> {
  const username =
    String(
      formData.get("username") ?? "",
    ).trim();

  const password =
    String(
      formData.get("password") ?? "",
    );

  if (!username || !password) {
    return {
      ok: false,
      message:
        "نام کاربری و رمز عبور را وارد کنید.",
    };
  }

  if (
    !isValidAdminCredentials(
      username,
      password,
    )
  ) {
    return {
      ok: false,
      message:
        "نام کاربری یا رمز عبور اشتباه است.",
    };
  }

  const cookieStore = await cookies();

  cookieStore.set({
    name: ADMIN_SESSION_COOKIE,
    value: createAdminSession(),
    httpOnly: true,
    secure:
      process.env.NODE_ENV ===
      "production",
    sameSite: "lax",
    path: "/admin",
    maxAge: 60 * 60 * 24 * 7,
  });

  redirect("/admin/dashboard");
}