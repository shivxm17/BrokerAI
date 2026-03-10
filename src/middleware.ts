import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token;
    const path = req.nextUrl.pathname;

    // Optional: Protect certain routes based on subscription status
    // For now, MVP just protects /dashboard based on login (which withAuth handles).
    // If we wanted to block /dashboard/features for unpaid users:
    /*
    if (path.startsWith("/dashboard") && token?.subscriptionStatus !== "active" && token?.subscriptionStatus !== "trialing") {
        return NextResponse.redirect(new URL("/dashboard/billing", req.url));
    }
    */

    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token }) => !!token,
    },
    pages: {
      signIn: "/login",
    },
  },
);

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/api/activities/:path*",
    "/api/leads/:path*",
    "/api/properties/:path*",
  ],
};
