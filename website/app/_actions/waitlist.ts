"use server";

import { createClient } from "@supabase/supabase-js";
import { z } from "zod";
import { headers } from "next/headers";
import { createHmac } from "node:crypto";
import { isIP } from "node:net";
import { normalizeDutchPhone } from "@/lib/phone";

const Schema = z.object({
  restaurant: z.string().trim().min(1).max(200),
  email: z.string().trim().toLowerCase().email().max(254),
  phone: z.string().trim().max(30).refine(v => !v || !!normalizeDutchPhone(v)).default(""),
  city: z.string().trim().max(120).default(""),
  locale: z.enum(["en", "nl"]).default("en"),
  website: z.string().max(200).default(""),
});
export type SubmitResult = { ok: true } | { ok: false; reason: "validation" | "duplicate" | "rate_limited" | "server" | "preview" };

export async function submitWaitlist(raw: unknown): Promise<SubmitResult> {
  const parsed = Schema.safeParse(raw);
  if (!parsed.success) return { ok: false, reason: "validation" };
  if (parsed.data.website) return { ok: false, reason: "validation" };
  if (process.env.WAITLIST_PUBLIC_ENABLED !== "true") return { ok: false, reason: "preview" };
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const salt = process.env.WAITLIST_IP_SALT;
  if (!url || !key || !salt || salt.length < 32) {
    console.error("waitlist_config_missing");
    return { ok: false, reason: "server" };
  }
  try {
    const h = await headers();
    // Set only to a header that the trusted ingress overwrites. Never trust arbitrary XFF.
    const headerName = process.env.WAITLIST_TRUSTED_IP_HEADER;
    const candidate = headerName ? h.get(headerName)?.trim() : undefined;
    const ip = candidate && isIP(candidate) ? candidate : null;
    const hash = (value: string) => createHmac("sha256", salt).update(value).digest("hex");
    const db = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
    const limits = [ { key: "global", cap: 300 }, { key: `email:${hash(parsed.data.email)}`, cap: 5 } ];
    if (ip) limits.push({ key: `ip:${hash(ip)}`, cap: 15 });
    for (const limit of limits) {
      const { data, error } = await db.rpc("consume_waitlist_limit", { p_key: limit.key, p_limit: limit.cap });
      if (error) { console.error("waitlist_rate_limit_error", error.code); return { ok: false, reason: "server" }; }
      if (data !== true) return { ok: false, reason: "rate_limited" };
    }
    const { error } = await db.from("waitlist").insert({
      restaurant: parsed.data.restaurant, email: parsed.data.email,
      phone: normalizeDutchPhone(parsed.data.phone), city: parsed.data.city || null,
      locale: parsed.data.locale, source: "landing", ip_hash: null, user_agent: null,
    });
    if (error) {
      // Deliberately do not disclose whether an address is registered.
      if (error.code === "23505") return { ok: true };
      console.error("waitlist_insert_error", error.code);
      return { ok: false, reason: "server" };
    }
    console.info("waitlist_conversion");
    return { ok: true };
  } catch {
    console.error("waitlist_unexpected_error");
    return { ok: false, reason: "server" };
  }
}
