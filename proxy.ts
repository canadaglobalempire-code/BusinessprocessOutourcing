import { NextResponse, type NextRequest } from "next/server";

// Leftover WordPress URLs Search Console still crawls: wp-* files, xmlrpc.php,
// RSS feeds and dated post permalinks (e.g. the default /2020/08/24/hello-world/).
// This site has no date-based routes, so none of them can be a live page —
// answer 410 Gone so Google drops them faster.
const GONE = /^\/(wp-[^/]*(\/.*)?|xmlrpc\.php|feed(\/.*)?|comments\/feed(\/.*)?|\d{4}\/\d{2}(\/.*)?)$/i;

export function proxy(request: NextRequest) {
  if (GONE.test(request.nextUrl.pathname)) {
    return new NextResponse(null, { status: 410 });
  }
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/(wp-.*)",
    "/xmlrpc.php",
    "/feed/:path*",
    "/comments/feed/:path*",
    "/:year(\\d{4})/:month(\\d{2})/:path*",
  ],
};
