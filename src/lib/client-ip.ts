/**
 * The visitor's IP address from request headers, for rate limits and the
 * activity log. Pure, so it's easy to test.
 *
 * Hostinger's front end sets X-Forwarded-For. A visitor can send their own
 * value too, so only something shaped like an IP address is used (anything
 * else counts as "unknown"): a long or odd value can't overflow a rate-limit
 * key, and junk can't be written to the activity log.
 */
export function clientIpFrom(h: Pick<Headers, "get">): string {
  for (const raw of [h.get("x-forwarded-for")?.split(",")[0], h.get("x-real-ip")]) {
    const ip = raw?.trim();
    if (ip && isIpShaped(ip)) return ip.toLowerCase();
  }
  return "unknown";
}

/** IPv4 or IPv6 characters only, at most 45 long (the longest IPv6 form). */
function isIpShaped(value: string): boolean {
  return value.length <= 45 && /^[0-9a-fA-F:.]+$/.test(value) && /[0-9a-fA-F]/.test(value);
}
