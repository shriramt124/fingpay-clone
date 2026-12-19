import { NextResponse, type NextRequest } from "next/server";
import { verifyToken } from "@/lib/auth/token";

const SESSION_COOKIE = "fp_admin_session";

/**
 * Early redirect only: checks the cookie's signature and expiry (no database).
 * Every admin page and server action still calls requireAdmin(), which also checks
 * that the admin still exists, so this is never the only check.
 */
export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isLogin = pathname === "/admin/login";

  if (!isLogin) {
    const token = request.cookies.get(SESSION_COOKIE)?.value;
    const secret = process.env.SESSION_SECRET;
    const valid = token && secret ? await verifyToken(token, secret) : null;
    if (!valid) {
      const response = NextResponse.redirect(new URL("/admin/login", request.url));
      if (token) response.cookies.delete(SESSION_COOKIE);
      return response;
    }
  }

  const response = NextResponse.next();
  response.headers.set("X-Robots-Tag", "noindex, nofollow");
  response.headers.set("Cache-Control", "private, no-store");
  return response;
}

export const config = { matcher: ["/admin", "/admin/:path*"] };
