"use server";

import { after } from "next/server";
import { clientIp } from "@/cms/auth";
import { createInquiry, retryAlerts, sendAlert } from "@/cms/inquiries";
import { rateLimit } from "@/cms/rate-limit";
import { inquirySchema, type InquiryField, type InquiryState } from "@/lib/inquiry";

/**
 * How many messages one address may send: a person sends one, maybe two; a
 * script sending hundreds would fill the inbox and the team's email. Checked
 * in the database, so it holds across restarts.
 */
const INQUIRY_LIMITS = [
  { window: 15 * 60, limit: 5 },
  { window: 24 * 60 * 60, limit: 20 },
] as const;

export async function sendInquiry(_prev: InquiryState, form: FormData): Promise<InquiryState> {
  const raw = {
    name: String(form.get("name") ?? ""),
    email: String(form.get("email") ?? ""),
    message: String(form.get("message") ?? ""),
    website: String(form.get("website") ?? ""),
  };

  // Bots fill the hidden field. Look successful so they move on.
  if (raw.website) return { status: "sent" };

  const parsed = inquirySchema.safeParse(raw);
  const values = { name: raw.name, email: raw.email, message: raw.message };
  if (!parsed.success) {
    const errors: InquiryState["errors"] = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0] as InquiryField;
      errors[field] ??= issue.message;
    }
    return { status: "invalid", errors, values };
  }

  // Save first: once it's in the inbox, the lead is safe even if email fails.
  let id: string;
  try {
    // Too many from one address: the form says it didn't go through and
    // offers the email address instead, so a real person still reaches 1880.
    // (Not on a developer's computer, where every test comes from one address.)
    if (process.env.NODE_ENV !== "development") {
      const ip = await clientIp();
      for (const { window, limit } of INQUIRY_LIMITS) {
        const rl = await rateLimit(`inquiry:ip:${ip}:${window}`, limit, window);
        if (!rl.ok) {
          console.warn(`[contact] rate limited ${ip}`);
          return { status: "unavailable", values };
        }
      }
    }
    id = await createInquiry(parsed.data);
  } catch (err) {
    console.error("[contact] could not save inquiry", err);
    return { status: "unavailable", values };
  }

  // Email the team after the response is sent, then retry any earlier alerts
  // that failed. Errors here never reach the visitor: the inquiry is saved.
  after(async () => {
    try {
      await sendAlert(id);
      await retryAlerts();
    } catch (err) {
      console.error("[contact] alert email", err);
    }
  });

  return { status: "sent" };
}
