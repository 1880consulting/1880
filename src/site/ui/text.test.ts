import { describe, expect, it } from "vitest";
import { headline, label } from "./text";

describe("headline", () => {
  it("adds a terminal period", () => expect(headline("Contact Us")).toBe("Contact Us."));
  it("keeps existing punctuation", () => {
    expect(headline("About.")).toBe("About.");
    expect(headline("Why us?")).toBe("Why us?");
  });
});

describe("label", () => {
  it("drops the retired slashes", () => expect(label("// What we do")).toBe("What we do"));
  it("drops a trailing period", () => expect(label("Send Message.")).toBe("Send Message"));
});
