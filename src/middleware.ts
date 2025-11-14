import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
export function middleware(request: NextRequest) {
  const role = request.cookies?.get("role")?.value
  

  const token = request.cookies.get("session")?.value;
// const token = request.local
  console.log("middleware toke", token);
  const { pathname } = request.nextUrl;
  if (pathname.startsWith("/admin") && !token) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  if (pathname.startsWith("/admin/addproduct")) {
    if (role !== "Admin") {
    return NextResponse.redirect(new URL("/admin/products", request.url));
    }
  }


  return NextResponse.next();
}
export const config = { matcher: ["/admin/:path*"] };

