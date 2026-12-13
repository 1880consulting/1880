import { count } from "drizzle-orm";
import { beforeEach, describe, expect, it, vi } from "vitest";

// The portal's sign-in link request (src/app/(portal)/portal/actions.ts). Kept
// here because portal pages may not import the database (see isolation.test.ts).
// The action runs inside a request in the app; here the request is faked, and
// work scheduled with after() is held until the test runs it.
const later = vi.hoisted(() => [] as (() => Promise<void>)[]);
const send = vi.hoisted(() => vi.fn());
vi.mock("next/server", () => ({
  after: (fn: () => Promise<void>) => later.push(fn),
  connection: async () => {},
}));
vi.mock("next/headers", () => ({
  headers: async () =>
    new Headers({ host: "hub.localhost:3000", "x-forwarded-for": "203.0.113.7" }),
  cookies: async () => ({ get: () => undefined, set: () => {} }),
}));
vi.mock("@/cms/mail", () => ({ sendMail: send }));

import { db, schema } from "@/lib/db";
import { requestClientLink } from "@/app/(portal)/portal/actions";
import { addPerson, createTenant } from "./manage";
import { setupTestDatabase } from "@/test/db";

setupTestDatabase();
beforeEach(() => {
  later.length = 0;
  send.mockReset();
  send.mockResolvedValue({ ok: true, id: "m1" });
});

const ask = (email: string) => {
  const f = new FormData();
  f.set("email", email);
  return requestClientLink({ status: "idle" }, f);
};
const tokens = async () => (await db().select({ n: count() }).from(schema.clientTokens))[0].n;

describe("requestClientLink", () => {
  it("answers the same, and as fast, whether or not the address has access", async () => {
    const acme = await createTenant({ name: "Acme", slug: "acme" });
    await addPerson(acme, { email: "ada@acme.test", name: "Ada" }, "staff");

    const known = await ask("ada@acme.test");
    const unknown = await ask("nobody@acme.test");
    expect(known).toEqual({ status: "sent", email: "ada@acme.test" });
    expect(unknown).toEqual({ status: "sent", email: "nobody@acme.test" });
    // Nothing slow happened before the answer: no link made, no email sent.
    expect(send).not.toHaveBeenCalled();
    expect(await tokens()).toBe(0);

    // Afterwards, only the person with access gets a link.
    expect(later).toHaveLength(1);
    await later[0]();
    expect(send).toHaveBeenCalledOnce();
    expect(send.mock.calls[0][0].to).toEqual(["ada@acme.test"]);
    expect(send.mock.calls[0][0].text).toContain("http://hub.localhost:3000/auth?token=");
    expect(await tokens()).toBe(1);
  });

  it("never throws from the background work", async () => {
    const acme = await createTenant({ name: "Acme", slug: "acme" });
    await addPerson(acme, { email: "ada@acme.test", name: "Ada" }, "staff");
    await ask("ada@acme.test");
    send.mockRejectedValue(new Error("network down"));
    const error = vi.spyOn(console, "error").mockImplementation(() => {});
    await expect(later[0]()).resolves.toBeUndefined();
    expect(error).toHaveBeenCalled();
    error.mockRestore();
  });
});
