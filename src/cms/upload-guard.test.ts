import { describe, expect, it } from "vitest";
import { uploadRefusal } from "./upload-guard";

const h = (values: Record<string, string>) => new Headers(values);
const studio = { host: "1880.io", origin: "https://1880.io" };

describe("uploadRefusal", () => {
  it("lets Studio's own pages upload", () => {
    expect(uploadRefusal(h(studio), { SITE_ROLE: "public" })).toBeNull();
    expect(uploadRefusal(h({ host: "localhost:3000", origin: "http://localhost:3000" }), {})).toBe(
      null,
    );
  });

  it("is Not found where Studio isn't served", () => {
    // The hub deployment (SITE_ROLE=portal) doesn't serve Studio at all.
    expect(uploadRefusal(h(studio), { SITE_ROLE: "portal" })).toBe("not-found");
    // Nor does the portal's host, whatever the role.
    const hub = { host: "hub.1880.io", origin: "https://hub.1880.io" };
    expect(uploadRefusal(h(hub), { SITE_ROLE: "all" })).toBe("not-found");
    expect(
      uploadRefusal(h({ ...hub, host: "portal.1880.io", origin: "https://portal.1880.io" }), {
        PORTAL_SUBDOMAIN: "portal",
      }),
    ).toBe("not-found");
  });

  it("refuses requests from anywhere else", () => {
    expect(uploadRefusal(h({ host: "1880.io" }), {})).toBe("forbidden");
    expect(uploadRefusal(h({ host: "1880.io", origin: "https://evil.example" }), {})).toBe(
      "forbidden",
    );
    // A sandboxed frame sends "null"; that used to throw (a 500) instead of refusing.
    expect(uploadRefusal(h({ host: "1880.io", origin: "null" }), {})).toBe("forbidden");
    expect(uploadRefusal(h({ origin: "https://1880.io" }), {})).toBe("forbidden");
  });
});
