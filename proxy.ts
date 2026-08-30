import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import {
  ADMIN_SESSION_COOKIE,
  verifyAdminSession,
} from "@/lib/auth/admin-session";

export function proxy(
  request: NextRequest,
) {
  const pathname =
    request.nextUrl.pathname;

  if (
    pathname === "/admin/login" ||
    !pathname.startsWith("/admin")
  ) {
    return NextResponse.next();
  }

  const session =
    request.cookies.get(
      ADMIN_SESSION_COOKIE,
    )?.value;

  if (!verifyAdminSession(session)) {
    const loginUrl = new URL(
      "/admin/login",
      request.url,
    );

    loginUrl.searchParams.set(
      "next",
      pathname,
    );

    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/admin/:path*",
  ],
};