import type { APIRoute } from "astro";
import { MAX_ATTACHMENT_BYTES, MAX_ATTACHMENT_FILES, isAllowedAttachment, type FormErrorCode } from "@/lib/attachments";
import { sendSubmission } from "@/lib/server/mail";
import { clientIp, rateLimit } from "@/lib/server/rate-limit";

export const prerender = false;

const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });
const fail = (error: FormErrorCode, status: number) => json({ error }, status);
const text = (f: FormData, k: string) => (typeof f.get(k) === "string" ? String(f.get(k)).trim().slice(0, 5000) : "");

/** Handles both the contact form and the quote forms (quick hero form, 4-step wizard, "send my project"). */
export const POST: APIRoute = async ({ request, clientAddress }) => {
  try {
    if (!rateLimit(`form:${clientIp(request, clientAddress)}`, 8, 10 * 60_000)) return fail("rate_limited", 429);
    const form = await request.formData();
    if (text(form, "website")) return json({ ok: true }); // honeypot: silently drop bots

    const kind = text(form, "kind") || "contact"; // contact | quick-quote | quote | project
    const name = text(form, "name");
    const email = text(form, "email");
    const phone = text(form, "phone");
    const message = text(form, "message");
    const lang = text(form, "lang") || "nl";

    if (!name || (!email && !phone)) return fail("missing_fields", 400);
    if (kind === "contact" && (!email || !message)) return fail("missing_fields", 400);

    const files = form.getAll("files").filter((f): f is File => f instanceof File && f.size > 0);
    if (files.length > MAX_ATTACHMENT_FILES) return fail("too_many_files", 400);
    if (files.some((f) => !isAllowedAttachment(f.name))) return fail("file_type", 415);
    if (files.reduce((s, f) => s + f.size, 0) > MAX_ATTACHMENT_BYTES) return fail("file_too_large", 413);

    const subjects: Record<string, string> = {
      contact: `Nieuw bericht via de website van ${name}`,
      "quick-quote": `Snelle offerteaanvraag: ${text(form, "work") || "renovatie"} — ${name}`,
      quote: `Offerteaanvraag: ${text(form, "works") || "renovatie"} — ${name}`,
      project: `Renovatieproject ontvangen van ${name}`,
    };

    const fields: Array<[string, string]> = [
      ["Type", kind],
      ["Taal", lang],
      ["Naam", name],
      ["E-mail", email],
      ["Telefoon", phone],
      ["Voorkeur contact", text(form, "contactPref")],
      ["Werken", text(form, "works") || text(form, "work")],
      ["Type woning", text(form, "propertyType")],
      ["Bouwjaar", text(form, "buildYear")],
      ["Oppervlakte (m²)", text(form, "area")],
      ["Postcode", text(form, "postcode")],
      ["Gemeente", text(form, "city")],
      ["Start", text(form, "timing")],
      ["Budget", text(form, "budget")],
      ["Plaatsbezoek gewenst", text(form, "visit")],
      ["Bericht", message],
      ["Renovatieproject", text(form, "project")],
    ];

    await sendSubmission({ subject: subjects[kind] ?? subjects.contact, replyTo: email || undefined, rows: fields, attachments: files });
    return json({ ok: true });
  } catch (error) {
    console.error("[contact] submission failed", error);
    return fail("server", 500);
  }
};
