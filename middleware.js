import { NextResponse } from "next/server";
import { jwtVerify } from "jose";

async function verifyToken(token) {
  try {
    const secret = new TextEncoder().encode(process.env.JWT_SECRET);

    await jwtVerify(token, secret);

    return true;
  } catch (error) {
    return false;
  }
}

export async function middleware(request) {
  const { pathname } = request.nextUrl;

  // Protect all admin pages
  if (pathname.startsWith("/admin")) {
    const token = request.cookies.get("token")?.value;

    // No token
    if (!token) {
      return NextResponse.redirect(
        new URL("/login", request.url)
      );
    }

    // Invalid token
    const valid = await verifyToken(token);

    if (!valid) {
      const response = NextResponse.redirect(
        new URL("/login", request.url)
      );

      // Remove invalid token
      response.cookies.delete("token");

      return response;
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};