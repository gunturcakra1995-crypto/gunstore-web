import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
export function middleware(req: NextRequest) {
  const url = req.nextUrl;
  const bypass = url.searchParams.get("owner") === "gunstore123" || req.cookies.get("owner-bypass")?.value === "gunstore123";
  if (bypass) {
    const res = NextResponse.next();
    res.cookies.set("owner-bypass", "gunstore123", { path: "/" });
    return res;
  }
  if (url.pathname === "/maintenance") return NextResponse.next();
  return NextResponse.rewrite(new URL("/maintenance", req.url));
}
export const config = { matcher: ["/((?!_next|api|favicon.ico).*)"] };
