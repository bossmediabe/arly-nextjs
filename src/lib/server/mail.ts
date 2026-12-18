import nodemailer from "nodemailer";

export function escapeHtml(value: string) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

export interface MailInput {
  subject: string;
  replyTo?: string;
  rows: Array<[label: string, value: string]>;
  attachments?: File[];
}

/**
 * Sends a submission to the company inbox. Same SMTP setup as the v2 site:
 * SMTP_HOST, SMTP_PORT (465 = TLS, 587 = STARTTLS), SMTP_USER, SMTP_PASS, CONTACT_TO.
 * Without SMTP config the submission is logged and treated as sent (handy in development).
 */
export async function sendSubmission({ subject, replyTo, rows, attachments = [] }: MailInput) {
  const env = import.meta.env;
  const to = String(env.CONTACT_TO ?? process.env.CONTACT_TO ?? "info@arlyconstruct.be")
    .split(",")
    .map((a) => a.trim())
    .filter(Boolean);

  const html = `<h2 style="font-family:Georgia,serif">${escapeHtml(subject)}</h2>
  <table cellpadding="6" style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px">
  ${rows
    .filter(([, v]) => v)
    .map(
      ([k, v]) =>
        `<tr><td style="vertical-align:top;color:#6a6e74;white-space:nowrap"><strong>${escapeHtml(k)}</strong></td><td>${escapeHtml(v).replace(/\n/g, "<br/>")}</td></tr>`,
    )
    .join("")}
  </table>
  ${attachments.length ? `<p>Bijlagen: ${attachments.map((f) => escapeHtml(f.name)).join(", ")}</p>` : ""}`;

  const host = process.env.SMTP_HOST ?? env.SMTP_HOST;
  const user = process.env.SMTP_USER ?? env.SMTP_USER;
  const pass = process.env.SMTP_PASS ?? env.SMTP_PASS;

  if (!host || !user || !pass) {
    console.warn("[mail] SMTP not configured; submission not emailed:", subject, Object.fromEntries(rows), attachments.map((f) => `${f.name} (${Math.round(f.size / 1024)} kB)`));
    return;
  }
  const port = Number(process.env.SMTP_PORT ?? env.SMTP_PORT ?? 465);
  const transporter = nodemailer.createTransport({ host, port, secure: port === 465, auth: { user, pass } });
  await transporter.sendMail({
    from: `"ARLY Construct website" <${user}>`,
    to,
    replyTo,
    subject,
    html,
    attachments: await Promise.all(
      attachments.map(async (f) => ({ filename: f.name, content: Buffer.from(await f.arrayBuffer()), contentType: f.type || undefined })),
    ),
  });
}
