import { NextResponse, NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const token = req.cookies.get("token")?.value;
  const url = req.nextUrl.pathname;

  // If user is logged in and visits any auth page
  if (token && url.startsWith("/auth")) {
    return NextResponse.redirect(new URL("/", req.url));
  }

  // Protect private routes
  const protectedRoutes = ["/account", "/checkout", "/cart"];
  const isProtected = protectedRoutes.some((route) => url.startsWith(route));

  if (!token && isProtected) {
    return NextResponse.redirect(new URL("/auth/signin", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/auth/:path*", // block access if logged in
    "/account/:path*",
    "/checkout",
    "/cart",
  ],
};
