import { contact } from "@/data/site";
import {
  buildClientThankYouEmail,
  buildLeadNotificationEmail,
} from "@/lib/email-templates";

export interface ContactLead {
  name: string;
  email: string;
  company: string;
  service: string;
  message: string;
}

interface ResendPayload {
  from: string;
  to: string[];
  reply_to: string;
  subject: string;
  html: string;
  text: string;
}

function parseRecipients(value: string | undefined): string[] {
  const raw = value?.trim() || contact.email;

  return raw
    .split(",")
    .map((part) => part.trim())
    .filter((part) => part.length > 0);
}

async function sendResendEmail(apiKey: string, payload: ResendPayload): Promise<void> {
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(8000),
  });

  if (!response.ok) {
    const detail = await response.text();
    throw new Error(`Resend responded with ${response.status}: ${detail.slice(0, 300)}`);
  }
}

async function sendAndLog(
  apiKey: string,
  label: string,
  payload: ResendPayload
): Promise<void> {
  try {
    await sendResendEmail(apiKey, payload);
  } catch (error) {
    const detail = error instanceof Error ? error.message : "Unknown error";

    console.error(`Contact email failed (${label}):`, detail);
  }
}

export async function sendContactEmails(lead: ContactLead, siteUrl: string): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY?.trim();

  if (!apiKey) {
    console.warn("RESEND_API_KEY is not set; enquiry saved without email notifications.");

    return;
  }

  const from = process.env.CONTACT_FROM_EMAIL?.trim() || `Centryx <${contact.email}>`;
  const adminRecipients = parseRecipients(process.env.CONTACT_TO_EMAIL);
  const adminEmail = buildLeadNotificationEmail({ lead, siteUrl });
  const clientEmail = buildClientThankYouEmail({ lead, siteUrl, contact });

  await Promise.all([
    sendAndLog(apiKey, "lead notification", {
      from,
      to: adminRecipients,
      reply_to: lead.email,
      ...adminEmail,
    }),
    sendAndLog(apiKey, "client thank-you", {
      from,
      to: [lead.email],
      reply_to: adminRecipients[0] ?? contact.email,
      ...clientEmail,
    }),
  ]);
}
