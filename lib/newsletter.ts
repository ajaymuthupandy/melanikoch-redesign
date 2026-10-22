"use server";

import { createHash } from "node:crypto";
import { email as contactEmail } from "./content";

export type SignupState = { status: "idle" | "success" | "error"; message: string };

type Subscriber = { email: string; firstName: string; lastName: string };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Provider is picked from whichever env vars are set (see .env.local.example).
async function subscribe(s: Subscriber): Promise<boolean> {
  const { MAILCHIMP_API_KEY, MAILCHIMP_AUDIENCE_ID, BREVO_API_KEY, BREVO_LIST_ID, NEWSLETTER_WEBHOOK_URL } =
    process.env;

  if (MAILCHIMP_API_KEY && MAILCHIMP_AUDIENCE_ID) {
    const dc = MAILCHIMP_API_KEY.split("-").pop();
    const hash = createHash("md5").update(s.email.toLowerCase()).digest("hex");
    const res = await fetch(`https://${dc}.api.mailchimp.com/3.0/lists/${MAILCHIMP_AUDIENCE_ID}/members/${hash}`, {
      method: "PUT",
      headers: {
        Authorization: `Basic ${Buffer.from(`any:${MAILCHIMP_API_KEY}`).toString("base64")}`,
        "Content-Type": "application/json",
      },
      // "pending" sends Mailchimp's double opt-in confirmation email (GDPR / Swiss DSG friendly)
      body: JSON.stringify({
        email_address: s.email,
        status_if_new: "pending",
        merge_fields: { FNAME: s.firstName, LNAME: s.lastName },
      }),
    });
    return res.ok;
  }

  if (BREVO_API_KEY && BREVO_LIST_ID) {
    const res = await fetch("https://api.brevo.com/v3/contacts", {
      method: "POST",
      headers: { "api-key": BREVO_API_KEY, "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        email: s.email,
        attributes: { FIRSTNAME: s.firstName, LASTNAME: s.lastName },
        listIds: [Number(BREVO_LIST_ID)],
        updateEnabled: true,
      }),
    });
    return res.ok;
  }

  if (NEWSLETTER_WEBHOOK_URL) {
    const res = await fetch(NEWSLETTER_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(s),
    });
    return res.ok;
  }

  console.error("Newsletter sign-up received but no provider is configured (see .env.local.example).");
  return false;
}

export async function signUp(_prev: SignupState, formData: FormData): Promise<SignupState> {
  // Honeypot: real visitors never see or fill this field
  if (formData.get("company")) return { status: "success", message: "" };

  const email = String(formData.get("email") ?? "").trim();
  if (!EMAIL_RE.test(email)) {
    return { status: "error", message: "Please enter a valid email address." };
  }

  try {
    const ok = await subscribe({
      email,
      firstName: String(formData.get("fname") ?? "").trim(),
      lastName: String(formData.get("lname") ?? "").trim(),
    });
    if (ok) return { status: "success", message: "" };
  } catch (err) {
    console.error("Newsletter sign-up failed", err);
  }
  return {
    status: "error",
    message: `Sorry, that didn't work. Please try again or email ${contactEmail}.`,
  };
}
