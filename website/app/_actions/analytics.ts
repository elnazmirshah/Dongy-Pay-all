"use server";
// Optional first-party operational events: no visitor identifiers or user content.
const paths = new Set(["/", "/pricing", "/pricing/card-fees", "/privacy", "/terms"]);
export async function recordPageView(path: string) {
  if (process.env.ANALYTICS_ENABLED !== "true" || !paths.has(path)) return;
  console.info("dongy_page_view", path);
}
