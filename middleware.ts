import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

function incomingHost(request: NextRequest) {
  return [
    request.headers.get("host"),
    request.headers.get("x-forwarded-host"),
    request.headers.get("x-original-host"),
    request.headers.get("cf-worker"),
    request.headers.get("referer"),
  ]
    .join(" ")
    .toLowerCase();
}

export function middleware(request: NextRequest) {
  const host = incomingHost(request);
  if (host.includes("holy-pink") || host.includes("nova-flow.holy-pink")) {
    return new NextResponse("This preview link has been retired.", {
      status: 410,
      headers: { "content-type": "text/plain; charset=utf-8" },
    });
  }
}

export const config = {
  matcher: "/:path*",
};
