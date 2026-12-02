import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

interface ContactPayload {
  name: string;
  email: string;
  phone?: string;
  message: string;
  locale?: string;
  fileUrl?: string;
  fileName?: string;
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: NextRequest) {
  try {
    const payload = (await request.json()) as ContactPayload;
    const { name, email, phone, message, locale, fileUrl, fileName } = payload;

    if (!name?.trim() || !email?.trim() || !message?.trim()) {
      return NextResponse.json(
        { error: "Missing required fields." },
        { status: 400 }
      );
    }

    const toAddresses = (process.env.CONTACT_TO ?? "info@arlyconstruct.be")
      .split(",")
      .map((a) => a.trim())
      .filter(Boolean);

    const html = `
      <h2>New contact form submission (${escapeHtml(locale ?? "nl")})</h2>
      <p><strong>Name:</strong> ${escapeHtml(name)}</p>
      <p><strong>Email:</strong> ${escapeHtml(email)}</p>
      <p><strong>Phone:</strong> ${escapeHtml(phone || "—")}</p>
      <p><strong>Message:</strong><br/>${escapeHtml(message).replace(/\n/g, "<br/>")}</p>
      ${
        fileUrl
          ? `<p><strong>Attachment:</strong> <a href="${fileUrl}">${escapeHtml(
              fileName ?? "file"
            )}</a></p>`
          : ""
      }
    `;

    if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT ?? 465),
        secure: Number(process.env.SMTP_PORT ?? 465) === 465,
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });

      await transporter.sendMail({
        from: `"Arly Construct Website" <${process.env.SMTP_USER}>`,
        to: toAddresses,
        replyTo: email,
        subject: `New website enquiry from ${name}`,
        html,
      });
    } else {
      console.warn("[contact] SMTP not configured; submission not emailed", {
        name,
        email,
        phone,
        message,
        fileUrl,
      });
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[contact] submission failed", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
