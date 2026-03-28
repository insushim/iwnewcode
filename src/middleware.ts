import { type NextRequest, NextResponse } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";

const PROTECTED_ROUTES = [
  "/dashboard",
  "/learn",
  "/challenges",
  "/playground",
  "/projects",
  "/rpg",
  "/profile",
  "/settings",
  "/leaderboard",
];

const PUBLIC_ROUTES = ["/", "/login", "/signup", "/pricing"];

function isPublicRoute(pathname: string): boolean {
  if (PUBLIC_ROUTES.includes(pathname)) return true;
  if (pathname.startsWith("/certificates/")) return true;
  return false;
}

function isProtectedRoute(pathname: string): boolean {
  if (isPublicRoute(pathname)) return false;

  // /tracks/*/* pattern (e.g. /tracks/python/lesson-1)
  const trackSegments = pathname.split("/").filter(Boolean);
  if (trackSegments[0] === "tracks" && trackSegments.length >= 3) {
    return true;
  }

  return PROTECTED_ROUTES.some(
    (route) => pathname === route || pathname.startsWith(route + "/"),
  );
}

export async function middleware(request: NextRequest) {
  // Skip auth check if Supabase is not configured
  if (
    !process.env.NEXT_PUBLIC_SUPABASE_URL ||
    !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  ) {
    return NextResponse.next();
  }

  try {
    const { supabaseResponse, user } = await updateSession(request);

    if (isProtectedRoute(request.nextUrl.pathname) && !user) {
      const url = request.nextUrl.clone();
      url.pathname = "/login";
      url.searchParams.set("redirectTo", request.nextUrl.pathname);
      return NextResponse.redirect(url);
    }

    if (
      user &&
      (request.nextUrl.pathname === "/login" ||
        request.nextUrl.pathname === "/signup")
    ) {
      const url = request.nextUrl.clone();
      url.pathname = "/dashboard";
      return NextResponse.redirect(url);
    }

    return supabaseResponse;
  } catch {
    return NextResponse.next();
  }
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)",
  ],
};
