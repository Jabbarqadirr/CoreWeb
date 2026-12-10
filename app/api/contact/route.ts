import { Resend } from "resend";
import { business } from "@/data/content";
import { validateContact, type ContactInput } from "@/lib/contact";

/* Basic in-memory rate limit: 5 submissions per IP per 10 minutes.
   Resets when the server instance restarts. For heavy traffic, swap for Upstash or similar. */
const WINDOW_MS = 10 * 60 * 1000;
const LIMIT = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > LIMIT;
}

function escape(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

export async function POST(request: Request) {
  let body: Partial<ContactInput>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  // Honeypot filled: pretend it worked, send nothing.
  if (body.website) return Response.json({ ok: true });

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";
  if (rateLimited(ip)) return Response.json({ ok: false, error: "rate_limited" }, { status: 429 });

  const errors = validateContact(body);
  if (Object.keys(errors).length > 0) return Response.json({ ok: false, error: "validation", errors }, { status: 422 });

  const data = {
    name: body.name!.trim(),
    email: body.email!.trim(),
    phone: (body.phone ?? "").trim() || "Not given",
    service: body.service!,
    package: body.package!,
    message: body.message!.trim(),
  };

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[contact] RESEND_API_KEY not set. Message not sent, logged instead:", data);
      return Response.json({ ok: true, dev: true });
    }
    console.error("[contact] RESEND_API_KEY is missing.");
    return Response.json({ ok: false, error: "not_configured" }, { status: 500 });
  }

  const rows = [
    ["Name", data.name],
    ["Email", data.email],
    ["Phone", data.phone],
    ["Service", data.service],
    ["Package", data.package],
  ];
  const html = `
    <div style="font-family:system-ui,sans-serif;font-size:15px;line-height:1.5;color:#12110e">
      <h2 style="margin:0 0 16px">New enquiry from ${escape(data.name)}</h2>
      <table style="border-collapse:collapse">${rows
        .map(([k, v]) => `<tr><td style="padding:4px 16px 4px 0;color:#777">${k}</td><td style="padding:4px 0">${escape(v)}</td></tr>`)
        .join("")}</table>
      <p style="margin:20px 0 6px;color:#777">Message</p>
      <p style="margin:0;white-space:pre-wrap">${escape(data.message)}</p>
    </div>`;
  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\nMessage:\n${data.message}`;

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: process.env.CONTACT_FROM_EMAIL || "Core Web Website <onboarding@resend.dev>",
      to: (process.env.CONTACT_TO_EMAIL || business.email).split(",").map((s) => s.trim()),
      replyTo: data.email,
      subject: `New enquiry: ${data.service} (${data.package}) from ${data.name}`,
      html,
      text,
    });
    if (error) throw new Error(error.message);
    return Response.json({ ok: true });
  } catch (err) {
    console.error("[contact] send failed:", err);
    return Response.json({ ok: false, error: "send_failed" }, { status: 502 });
  }
}
