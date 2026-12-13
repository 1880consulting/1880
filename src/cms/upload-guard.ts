import { parsePortalSubdomain, parseSiteRole, roleServes, surfaceForHost } from "@/lib/routing";

/**
 * First checks for Studio's upload addresses (/admin/media/upload and
 * /admin/documents/upload). They skip proxy.ts (so large bodies aren't
 * buffered twice), which means they repeat its rules here. Pure, so it's
 * easy to test.
 *
 * - "not-found": a deployment that doesn't serve Studio (SITE_ROLE=portal),
 *   or the portal's host. Studio lives on 1880.io only.
 * - "forbidden": the request didn't come from a Studio page on this same
 *   host (another site can't make a signed-in browser upload).
 * - null: go ahead (the route still checks the session).
 */
export function uploadRefusal(
  headers: Pick<Headers, "get">,
  env: Record<string, string | undefined> = process.env,
): "not-found" | "forbidden" | null {
  const host = headers.get("host");
  if (!roleServes(parseSiteRole(env.SITE_ROLE), "public")) return "not-found";
  const hostname = host?.split(":")[0] ?? "";
  if (surfaceForHost(hostname, parsePortalSubdomain(env.PORTAL_SUBDOMAIN)) === "portal")
    return "not-found";
  const origin = headers.get("origin");
  if (!origin || !host) return "forbidden";
  try {
    // A sandboxed frame sends "null", which isn't an address at all.
    return new URL(origin).host === host ? null : "forbidden";
  } catch {
    return "forbidden";
  }
}
