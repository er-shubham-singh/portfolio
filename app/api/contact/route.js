import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { PROFILE } from "@/data/profile";
import { checkRateLimit } from "@/lib/rateLimit";
import { escapeHtml, validateContactInput } from "@/lib/validation";

function getClientIp(request) {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  return request.headers.get("x-real-ip") || "unknown";
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  // Honeypot spam protection: silently accept bot submissions
  if (typeof body?.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  const clientIp = getClientIp(request);
  const rateCheck = checkRateLimit(clientIp);
  if (!rateCheck.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error: "Too many messages sent. Please wait a few minutes or reach out on WhatsApp.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(rateCheck.retryAfterSeconds) },
      }
    );
  }

  const { valid, errors, data } = validateContactInput(body);
  if (!valid) {
    return NextResponse.json(
      { ok: false, error: "Please check the highlighted fields.", errors },
      { status: 400 }
    );
  }

  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const smtpHost = process.env.SMTP_HOST || "smtp.gmail.com";
  const smtpPort = Number(process.env.SMTP_PORT || 465);
  const toEmail = process.env.CONTACT_TO_EMAIL || PROFILE.email;
  const fromEmail = process.env.CONTACT_FROM_EMAIL || smtpUser || PROFILE.email;

  if (!smtpUser || !smtpPass) {
    if (process.env.NODE_ENV !== "production") {
      return NextResponse.json({
        ok: true,
        delivered: false,
        message:
          "Message validated in local preview mode. Add SMTP_USER and SMTP_PASS in .env.local to send live emails.",
      });
    }
    return NextResponse.json(
      {
        ok: false,
        error:
          "Email service is not configured yet. Please email or message on WhatsApp directly.",
      },
      { status: 503 }
    );
  }

  try {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    await transporter.sendMail({
      from: `"Portfolio Inquiry" <${fromEmail}>`,
      to: toEmail,
      replyTo: data.email,
      subject: `[Portfolio] ${data.projectType} — ${data.name}`,
      text: [
        `Name: ${data.name}`,
        `Email: ${data.email}`,
        `Project Type: ${data.projectType}`,
        `Budget Range: ${data.budgetRange}`,
        "",
        "Message:",
        data.message,
      ].join("\n"),
      html: `
        <div style="font-family:system-ui,sans-serif;max-width:600px;padding:24px;border:1px solid #e2e8f0;border-radius:12px;">
          <h2 style="margin:0 0 16px;color:#0f172a;">New Project Inquiry</h2>
          <p style="margin:6px 0;"><strong>Name:</strong> ${escapeHtml(data.name)}</p>
          <p style="margin:6px 0;"><strong>Email:</strong> ${escapeHtml(data.email)}</p>
          <p style="margin:6px 0;"><strong>Project Type:</strong> ${escapeHtml(data.projectType)}</p>
          <p style="margin:6px 0;"><strong>Budget Range:</strong> ${escapeHtml(data.budgetRange)}</p>
          <hr style="margin:16px 0;border:none;border-top:1px solid #e2e8f0;" />
          <p style="white-space:pre-line;color:#334155;">${escapeHtml(data.message)}</p>
        </div>
      `,
    });

    return NextResponse.json({
      ok: true,
      delivered: true,
      message: "Thanks! Your inquiry is in my inbox — I reply within 24 hours.",
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: "Unable to send email right now. Please try WhatsApp or direct email.",
      },
      { status: 500 }
    );
  }
}
