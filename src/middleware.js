import { NextResponse } from "next/server";
import { verifyAdminToken } from "@/lib/auth";

export async function middleware(req) {
  const { pathname } = req.nextUrl;

  if (pathname === "/admin/login" || pathname === "/admin/login/") {
    const response = NextResponse.next();
    response.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
    return response;
  }

  const token = req.cookies.get("ff_admin_token")?.value;
  const payload = token ? await verifyAdminToken(token) : null;

  if (!payload || payload.role !== "admin") {
    const loginUrl = new URL("/admin/login", req.url);
    const response = NextResponse.redirect(loginUrl);
    response.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
    return response;
  }

  const response = NextResponse.next();
  response.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
  return response;
}

export const config = {
  matcher: ["/admin/:path*"]
};
