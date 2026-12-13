import { describe, expect, it } from "vitest";
import { clientIpFrom } from "./client-ip";

const h = (values: Record<string, string>) => new Headers(values);

describe("clientIpFrom", () => {
  it("takes the first X-Forwarded-For address", () => {
    expect(clientIpFrom(h({ "x-forwarded-for": "203.0.113.7, 10.0.0.1" }))).toBe("203.0.113.7");
    expect(clientIpFrom(h({ "x-forwarded-for": "2001:DB8::1" }))).toBe("2001:db8::1");
  });

  it("falls back to X-Real-IP, then unknown", () => {
    expect(clientIpFrom(h({ "x-real-ip": "198.51.100.2" }))).toBe("198.51.100.2");
    expect(clientIpFrom(h({}))).toBe("unknown");
  });

  it("ignores values that aren't shaped like an IP address", () => {
    // Too long for a rate-limit key, or junk for the activity log.
    expect(clientIpFrom(h({ "x-forwarded-for": "1".repeat(500) }))).toBe("unknown");
    expect(clientIpFrom(h({ "x-forwarded-for": "evil<script>" }))).toBe("unknown");
    expect(clientIpFrom(h({ "x-forwarded-for": "...:::" }))).toBe("unknown");
    expect(clientIpFrom(h({ "x-forwarded-for": "junk", "x-real-ip": "198.51.100.2" }))).toBe(
      "198.51.100.2",
    );
  });
});
