import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export function GET(request: Request) {
  const configured = process.env.DEMO_APP_URL?.trim();
  if (configured) {
    try {
      const url = new URL(configured);
      const local = process.env.NODE_ENV !== "production" &&
        url.protocol === "http:" && ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
      if ((url.protocol === "https:" || local) && !url.username && !url.password &&
          url.origin !== new URL(request.url).origin) {
        return NextResponse.redirect(url, { status: 307, headers: { "Cache-Control": "no-store" } });
      }
    } catch {
      // Do not redirect to an invalid URL.
    }
  }
  return new NextResponse("The independent DongyPay demo is not connected yet. Please return to the website.", {
    status: 503,
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
  });
}
