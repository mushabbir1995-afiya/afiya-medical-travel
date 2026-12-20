import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { countryByIso, countryCodeFromHeaders } from "@/lib/country-pages";

export function proxy(request: NextRequest) {
  if (request.nextUrl.searchParams.get("view") === "general") {
    return NextResponse.next();
  }
  const page = countryByIso(countryCodeFromHeaders(request.headers));
  if (!page) return NextResponse.next();
  const url = request.nextUrl.clone();
  url.pathname = `/countries/${page.slug}`;
  url.search = "";
  return NextResponse.redirect(url);
}

export const config = {
  matcher: "/start",
};
