import { NextResponse } from "next/server";

interface ContactPayload {
  name: string;
  phone: string;
  email?: string;
  service?: string;
  customerType?: string;
  location?: string;
  message: string;
  /** Honeypot: real visitors never see or fill this field. */
  website?: string;
}

const LIMITS = { name: 120, phone: 40, email: 160, service: 80, customerType: 30, location: 160, message: 3000 };

// Best-effort per-instance rate limit (serverless instances do not share memory).
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((time) => now - time < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 500) {
    for (const [key, times] of hits) {
      if (times.every((time) => now - time >= WINDOW_MS)) hits.delete(key);
    }
  }
  return recent.length > MAX_PER_WINDOW;
}

function clean(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => `&#${char.charCodeAt(0)};`);
}

/** Sends the enquiry by email through Resend. Returns false if delivery is not configured or fails. */
async function deliver(payload: Required<Omit<ContactPayload, "website">>): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !to || !from) {
    console.error("[contact] Delivery is not configured: set RESEND_API_KEY, CONTACT_TO_EMAIL and CONTACT_FROM_EMAIL.");
    return false;
  }

  const rows: [string, string][] = [
    ["Name", payload.name],
    ["Phone", payload.phone],
    ["Email", payload.email || "(not given)"],
    ["Customer type", payload.customerType || "(not given)"],
    ["Service", payload.service || "(not given)"],
    ["Location", payload.location || "(not given)"],
    ["Message", payload.message],
  ];

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: payload.email || undefined,
        subject: `Website enquiry: ${payload.service || "general"} (${payload.name})`,
        text: rows.map(([label, value]) => `${label}: ${value}`).join("\n"),
        html: `<table>${rows
          .map(([label, value]) => `<tr><td><strong>${label}</strong></td><td>${escapeHtml(value).replace(/\n/g, "<br>")}</td></tr>`)
          .join("")}</table>`,
      }),
    });
    if (!response.ok) {
      console.error(`[contact] Email provider returned ${response.status}.`);
      return false;
    }
    return true;
  } catch {
    console.error("[contact] Email provider could not be reached.");
    return false;
  }
}

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }

  let raw: Record<string, unknown>;
  try {
    raw = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  // Honeypot filled in: pretend success, deliver nothing.
  if (clean(raw.website, 100)) return NextResponse.json({ ok: true });

  const payload = {
    name: clean(raw.name, LIMITS.name),
    phone: clean(raw.phone, LIMITS.phone),
    email: clean(raw.email, LIMITS.email),
    service: clean(raw.service, LIMITS.service),
    customerType: clean(raw.customerType, LIMITS.customerType),
    location: clean(raw.location, LIMITS.location),
    message: clean(raw.message, LIMITS.message),
  };

  if (!payload.name || !payload.phone || !payload.message) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }
  if (payload.email && !/^\S+@\S+\.\S+$/.test(payload.email)) {
    return NextResponse.json({ error: "Invalid email address" }, { status: 400 });
  }

  // Only report success when the enquiry was actually delivered.
  const delivered = await deliver(payload);
  if (!delivered) {
    return NextResponse.json({ error: "Enquiry could not be delivered" }, { status: 503 });
  }
  return NextResponse.json({ ok: true });
}
