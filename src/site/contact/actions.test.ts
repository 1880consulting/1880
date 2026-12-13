import { count } from "drizzle-orm";
import { beforeEach, describe, expect, it, vi } from "vitest";

// The action runs inside a request in the app; here the request is faked.
const request = vi.hoisted(() => ({ headers: new Headers() }));
const after = vi.hoisted(() => vi.fn());
vi.mock("next/headers", () => ({ headers: async () => request.headers }));
vi.mock("next/server", () => ({ after, connection: async () => {} }));

import { db, schema } from "@/lib/db";
import { setupTestDatabase } from "@/test/db";
import { sendInquiry } from "./actions";

setupTestDatabase();
beforeEach(() => {
  after.mockReset();
  request.headers = new Headers({ "x-forwarded-for": "203.0.113.7" });
});

function form(values: Record<string, string>) {
  const f = new FormData();
  for (const [k, v] of Object.entries(values)) f.set(k, v);
  return f;
}
const ada = { name: "Ada", email: "ada@example.com", message: "Hello" };
const saved = async () => (await db().select({ n: count() }).from(schema.inquiries))[0].n;

describe("sendInquiry", () => {
  it("saves a message and emails the team after answering", async () => {
    expect(await sendInquiry({ status: "idle" }, form(ada))).toEqual({ status: "sent" });
    expect(await saved()).toBe(1);
    expect(after).toHaveBeenCalledOnce();
  });

  it("quietly drops what bots send (the hidden field is filled)", async () => {
    expect(await sendInquiry({ status: "idle" }, form({ ...ada, website: "x" }))).toEqual({
      status: "sent",
    });
    expect(await saved()).toBe(0);
  });

  it("stops one address after 5 messages in 15 minutes, but not others", async () => {
    for (let i = 0; i < 5; i++)
      expect((await sendInquiry({ status: "idle" }, form(ada))).status).toBe("sent");
    const blocked = await sendInquiry({ status: "idle" }, form(ada));
    // The form then offers the email address, and keeps what they typed.
    expect(blocked).toMatchObject({ status: "unavailable", values: { name: "Ada" } });
    expect(await saved()).toBe(5);

    request.headers = new Headers({ "x-forwarded-for": "198.51.100.2" });
    expect((await sendInquiry({ status: "idle" }, form(ada))).status).toBe("sent");
    expect(await saved()).toBe(6);
  });

  it("doesn't count invalid submissions against the limit", async () => {
    for (let i = 0; i < 8; i++)
      expect((await sendInquiry({ status: "idle" }, form({ ...ada, email: "nope" }))).status).toBe(
        "invalid",
      );
    expect((await sendInquiry({ status: "idle" }, form(ada))).status).toBe("sent");
  });
});
