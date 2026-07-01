import { NextRequest, NextResponse } from "next/server";
import { currentSession } from "./lib/auth/current-session";
import { PRIVATE_ROUTES } from "./routes";

export async function proxy(request: NextRequest) {
  const session = await currentSession({ allData: false });

  if (PRIVATE_ROUTES.some((U) => request.url.includes(U))) {
    if (!session?.userId) {
      return NextResponse.redirect(new URL("/sign-in", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    // 1. Skip all Next.js internals and static assets (images, css, js, fonts)
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    // 2. Always run for API routes
    "/(api|trpc)(.*)",
    "/projects(.*)",
  ],
};
