import { describe, expect, it } from "vitest";
import { linkSchema } from "./shared";

describe("linkSchema", () => {
  it("accepts this site's pages and sections, web addresses and mailto", () => {
    for (const href of ["/#contact", "/work", "https://www.linkedin.com/x", "mailto:a@b.co"])
      expect(linkSchema.safeParse({ label: "Go", href }).success).toBe(true);
  });
  it("refuses script, data and protocol-relative links", () => {
    for (const href of ["javascript:alert(1)", "data:text/html,x", "//evil.example"])
      expect(linkSchema.safeParse({ label: "Go", href }).success).toBe(false);
  });
});
