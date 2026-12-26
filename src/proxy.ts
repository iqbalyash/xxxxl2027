import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getBrandBySlug } from "@/data/brands";
import { getRegionBySlug } from "@/data/regions";

export function proxy(request: NextRequest) {
  const [, section, slug] = request.nextUrl.pathname.split("/");

  if (section === "brand" && (!slug || !getBrandBySlug(slug))) {
    return new NextResponse("Not Found", { status: 404 });
  }

  if (section === "region" && (!slug || !getRegionBySlug(slug))) {
    return new NextResponse("Not Found", { status: 404 });
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/brand/:slug", "/region/:slug"],
};
