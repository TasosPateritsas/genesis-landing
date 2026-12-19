import { NextResponse } from "next/server";
import { sendMail } from "@/lib/mail";

const MIN_FILL_MS = 3000;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const CATEGORIES: Record<string, string> = {
  app: "App Development",
  agents: "AI Agents",
  workflows: "AI Workflows",
  shop: "Websites & Eshops",
  other: "Other",
};

const hits = new Map<string, number[]>();

function text(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function clientIp(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  return forwarded?.split(",")[0]?.trim() || "local";
}

function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((time) => now - time < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  return false;
}

export async function POST(request: Request) {
  let body: {
    firstName?: string;
    lastName?: string;
    email?: string;
    category?: string;
    otherNeed?: string;
    description?: string;
    company_website?: string;
    startedAt?: number;
  };

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  if (typeof body.company_website === "string" && body.company_website.trim()) {
    return NextResponse.json({ ok: true });
  }

  const startedAt = Number(body.startedAt);
  if (!Number.isFinite(startedAt) || Date.now() - startedAt < MIN_FILL_MS) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  if (limited(clientIp(request))) {
    return NextResponse.json({ ok: false }, { status: 429 });
  }

  const firstName = text(body.firstName, 100);
  const lastName = text(body.lastName, 100);
  const email = text(body.email, 254);
  const category = typeof body.category === "string" && body.category in CATEGORIES ? body.category : "";
  const otherNeed = text(body.otherNeed, 500);
  const description = text(body.description, 5000);

  if (!firstName || !lastName || !EMAIL_RE.test(email) || !category || !description) {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  const categoryLabel = category === "other" && otherNeed ? `Other: ${otherNeed}` : CATEGORIES[category];

  try {
    await sendMail({
      subject: `New enquiry from ${firstName} ${lastName}: ${CATEGORIES[category]}`,
      replyTo: email,
      text: [
        "New message from the contact form on padsolv.com.",
        "",
        `Name: ${firstName} ${lastName}`,
        `Email: ${email}`,
        `Category: ${categoryLabel}`,
        "",
        "Message:",
        description,
        "",
        "Reply to this email to answer them directly.",
      ].join("\n"),
    });
  } catch (error) {
    // Log the reason only, never the visitor's details.
    console.error("contact: could not send the notification", error instanceof Error ? error.message : error);
    return NextResponse.json({ ok: false, error: "send_failed" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
