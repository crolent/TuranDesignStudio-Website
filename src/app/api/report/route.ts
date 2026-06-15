import { NextResponse } from "next/server";

/**
 * POST /api/report
 * Receives the free-report lead capture form submission.
 *
 * ──────────────────────────────────────────────────────────────
 *  TODO: CONNECT FORM DELIVERY (email / CRM)
 *  This route currently validates input and logs it server-side.
 *  Plug in your delivery method below. Examples:
 *
 *   1) Email (e.g. Resend / SendGrid / Postmark):
 *        await resend.emails.send({
 *          from: "leads@yourdomain.com",
 *          to: "you@yourdomain.com",
 *          subject: `New free-report request — ${data.company}`,
 *          text: JSON.stringify(data, null, 2),
 *        });
 *
 *   2) CRM (e.g. HubSpot / Salesforce / Pipedrive):
 *        await fetch("https://api.crm.example/contacts", {
 *          method: "POST",
 *          headers: { Authorization: `Bearer ${process.env.CRM_API_KEY}` },
 *          body: JSON.stringify({ ...data }),
 *        });
 *
 *  IMPORTANT: store all secrets in environment variables
 *  (e.g. .env.local) — never hardcode credentials here.
 * ──────────────────────────────────────────────────────────────
 */

type ReportPayload = {
  company?: string;
  name?: string;
  email?: string;
  phone?: string;
  note?: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let data: ReportPayload;

  try {
    data = (await request.json()) as ReportPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON body." },
      { status: 400 }
    );
  }

  // Server-side validation (mirrors the client).
  const errors: Record<string, string> = {};
  if (!data.company?.trim()) errors.company = "Required";
  if (!data.name?.trim()) errors.name = "Required";
  if (!data.email?.trim()) {
    errors.email = "Required";
  } else if (!EMAIL_RE.test(data.email)) {
    errors.email = "Invalid email";
  }
  if (!data.phone?.trim()) errors.phone = "Required";

  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, errors }, { status: 422 });
  }

  // TODO: Replace this log with real email/CRM delivery (see header above).
  console.log("[free-report] New lead:", {
    company: data.company,
    name: data.name,
    email: data.email,
    phone: data.phone,
    note: data.note ?? "",
    receivedAt: new Date().toISOString(),
  });

  return NextResponse.json({ ok: true });
}
