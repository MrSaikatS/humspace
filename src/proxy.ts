import { getSessionCookie } from "better-auth/cookies";
import { NextResponse, type NextRequest } from "next/server";

// Sends visitors without a session cookie to the login page early. This is not
// a security check, because anyone can make a cookie. `verifySession` is.
export const proxy = (request: NextRequest) => {
  if (!getSessionCookie(request)) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return NextResponse.next();
};

export const config = {
  // Everything except the home page, API routes, the login page, and files.
  matcher: ["/((?!$|api/|login|_next/static|_next/image|.*\\.).*)"],
};
