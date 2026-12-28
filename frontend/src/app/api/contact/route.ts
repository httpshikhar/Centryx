import { NextResponse } from "next/server";
import { MongoClient } from "mongodb";
import { z } from "zod";
import { contact as contactDetails, services } from "@/data/site";

export const runtime = "nodejs";

const allowedServices = new Set<string>([...services.map((service) => service.name), "not-sure"]);

const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100),
  email: z.string().trim().email("Please enter a valid email address.").max(254),
  company: z.string().trim().max(120).optional().default(""),
  service: z
    .string()
    .trim()
    .refine((value) => allowedServices.has(value), { message: "Choose a valid service." }),
  message: z
    .string()
    .trim()
    .min(10, "Please add a little more detail about the project.")
    .max(4000),
  website: z.string().max(200).optional().default(""),
});

type ContactSubmission = z.infer<typeof contactSchema>;

// shortcut: per-instance in-memory rate limit; move to a shared store if abuse appears across many serverless instances.
const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const rateBuckets = new Map<string, number[]>();

function isRateLimited(key: string): boolean {
  const now = Date.now();

  const recent = (rateBuckets.get(key) ?? []).filter(
    (timestamp) => now - timestamp < RATE_LIMIT_WINDOW_MS
  );

  if (recent.length >= RATE_LIMIT_MAX) {
    return true;
  }

  recent.push(now);
  rateBuckets.set(key, recent);

  return false;
}

let mongoClientPromise: Promise<MongoClient> | null = null;

function getMongoClient(uri: string): Promise<MongoClient> {
  if (mongoClientPromise === null) {
    mongoClientPromise = new MongoClient(uri, { serverSelectionTimeoutMS: 5000 })
      .connect()
      .catch((error) => {
        // Do not cache a failed connection: retry on the next submission.
        mongoClientPromise = null;
        throw error;
      });
  }

  return mongoClientPromise;
}

async function sendNotification(data: ContactSubmission): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    return;
  }

  const to = process.env.CONTACT_TO_EMAIL || contactDetails.email;
  const from = process.env.CONTACT_FROM_EMAIL || "Centryx Website <onboarding@resend.dev>";

  const text = [
    "New project enquiry from the Centryx website",
    "",
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Company: ${data.company || "—"}`,
    `Service: ${data.service}`,
    "",
    "Message:",
    data.message,
  ].join("\n");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: data.email,
        subject: `New website enquiry from ${data.name}`,
        text,
      }),
    });

    if (!response.ok) {
      console.error("Contact email notification failed with status", response.status);
    }
  } catch (error) {
    // The enquiry is already stored in MongoDB; a failed notification should not fail the request.
    console.error("Contact email notification failed", error);
  }
}

export async function POST(request: Request) {
  const forwardedFor = request.headers.get("x-forwarded-for");
  const clientKey = forwardedFor?.split(",")[0]?.trim() || "unknown";

  if (isRateLimited(clientKey)) {
    return NextResponse.json(
      { ok: false, error: "Too many enquiries from this connection. Please try again later." },
      { status: 429, headers: { "Retry-After": "600" } }
    );
  }

  let payload: object | null = null;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request body." },
      { status: 400 }
    );
  }

  const parsed = contactSchema.safeParse(payload);

  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please check the form fields and try again.",
        fields: parsed.error.issues.map((issue) => ({
          field: issue.path.join("."),
          message: issue.message,
        })),
      },
      { status: 400 }
    );
  }

  const data = parsed.data;

  // Honeypot filled: pretend success so bots do not learn the field was detected.
  if (data.website) {
    return NextResponse.json({ ok: true }, { status: 200 });
  }

  const uri = process.env.MONGODB_URI;

  if (!uri) {
    console.error("MONGODB_URI is not set; contact form submissions cannot be stored.");

    return NextResponse.json(
      {
        ok: false,
        error: "The enquiry form is temporarily unavailable. Please email or call us instead.",
      },
      { status: 503 }
    );
  }

  try {
    const client = await getMongoClient(uri);
    const database = process.env.MONGODB_DB || "centryx";

    await client.db(database).collection("contact_submissions").insertOne({
      name: data.name,
      email: data.email,
      company: data.company,
      service: data.service,
      message: data.message,
      source: "website",
      createdAt: new Date(),
    });
  } catch (error) {
    console.error("Failed to store contact enquiry in MongoDB", error);

    return NextResponse.json(
      {
        ok: false,
        error: "We could not save your enquiry right now. Please email or call us instead.",
      },
      { status: 500 }
    );
  }

  await sendNotification(data);

  return NextResponse.json({ ok: true }, { status: 201 });
}
