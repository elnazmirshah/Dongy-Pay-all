import { redirect } from "next/navigation";

// Resolve deployment configuration at request time, not during the build.
export const dynamic = "force-dynamic";

export function GET() {
  const configured = process.env.DEMO_APP_URL?.trim();
  let destination: URL | undefined;
  if (configured) {
    try {
      const url = new URL(configured);
      const local = process.env.NODE_ENV !== "production" &&
        url.protocol === "http:" && ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
      if ((url.protocol === "https:" || local) && !url.username && !url.password) {
        destination = url;
      }
    } catch {
      // Invalid deployment config: keep the local example available.
    }
  }
  redirect(destination?.href ?? "/#demo");
}
