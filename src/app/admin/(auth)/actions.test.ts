import { count } from "drizzle-orm";
import { beforeEach, describe, expect, it, vi } from "vitest";

// The action runs inside a request in the app; here the request is faked, and
// work scheduled with after() is held until the test runs it.
const later = vi.hoisted(() => [] as (() => Promise<void>)[]);
const send = vi.hoisted(() => vi.fn());
vi.mock("next/server", () => ({
  after: (fn: () => Promise<void>) => later.push(fn),
  connection: async () => {},
}));
vi.mock("next/headers", () => ({
  headers: async () => new Headers({ host: "localhost:3000", "x-forwarded-for": "203.0.113.7" }),
  cookies: async () => ({ get: () => undefined, set: () => {} }),
}));
vi.mock("@/cms/mail", () => ({ sendMail: send }));

import { createStaff, setPassword } from "@/cms/staff/service";
import { db, schema } from "@/lib/db";
import { setupTestDatabase } from "@/test/db";
import { requestPasswordReset, requestSignInLink } from "./actions";

setupTestDatabase();
beforeEach(() => {
  later.length = 0;
  send.mockReset();
  send.mockResolvedValue({ ok: true, id: "m1" });
});

const form = (email: string) => {
  const f = new FormData();
  f.set("email", email);
  return f;
};
const tokens = async () => (await db().select({ n: count() }).from(schema.staffTokens))[0].n;

describe("emailed Studio links", () => {
  it("answer the same, and as fast, whether or not the address has an account", async () => {
    const id = await createStaff({ email: "ada@1880.test", name: "Ada", role: "editor" });
    await setPassword(id, "a long enough password");

    for (const request of [requestSignInLink, requestPasswordReset]) {
      later.length = 0;
      expect(await request({ status: "idle" }, form("ada@1880.test"))).toEqual({
        status: "sent",
        email: "ada@1880.test",
      });
      expect(await request({ status: "idle" }, form("nobody@1880.test"))).toEqual({
        status: "sent",
        email: "nobody@1880.test",
      });
      // Nothing slow happened before the answer.
      expect(send).not.toHaveBeenCalled();
      expect(later).toHaveLength(1);
      await later[0]();
      expect(send).toHaveBeenCalledOnce();
      expect(send.mock.calls[0][0].to).toEqual(["ada@1880.test"]);
      send.mockClear();
    }
    expect(await tokens()).toBe(2); // one sign-in link, one reset link
  });
});
