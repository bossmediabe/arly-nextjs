import type { APIRoute } from "astro";
import { clientIp, rateLimit } from "@/lib/server/rate-limit";

export const prerender = false;

/**
 * Tool 1 — AI redesign of a visitor's photo.
 * Claude does not generate images, so this calls an image-editing API. It speaks the OpenAI-style
 * `/v1/images/edits` multipart protocol (OpenAI gpt-image-2 and compatible gateways). Configure:
 *   AI_IMAGE_API_KEY   (required — without it the tool runs in demo mode)
 *   AI_IMAGE_ENDPOINT  (default https://api.openai.com/v1/images/edits)
 *   AI_IMAGE_MODEL     (default gpt-image-2)
 *   AI_DESIGN_DAILY_LIMIT (per visitor per day, default 3 — the "AI quota" from the presentation)
 */
const STYLES: Record<string, string> = {
  japandi:
    "natural Japandi style: light oak, warm white and sand tones, linen textures, natural stone, soft indirect lighting, calm minimal furniture",
  "warm-premium":
    "warm premium style: rich walnut or smoked oak, travertine or warm natural stone, brushed brass details, layered warm lighting with LED coves, refined upholstered furniture",
  "modern-minimal":
    "modern minimalist style: matte white and soft grey surfaces, handleless joinery, large-format porcelain floor, black metal accents, recessed lighting",
  landelijk:
    "contemporary Belgian country style: limewashed walls, wide-plank oak floor, natural stone, black steel window details, rustic beams kept, cosy warm lighting",
};

const ROOMS: Record<string, string> = {
  living: "living room",
  kitchen: "kitchen",
  bathroom: "bathroom",
  bedroom: "bedroom",
  attic: "attic room",
  hall: "hallway and staircase",
  exterior: "house exterior façade",
};

function buildPrompt(room: string, style: string, notes: string) {
  return [
    `Photorealistic renovation concept of this exact ${ROOMS[room] ?? "room"}, as a professional interior photograph.`,
    `Apply a ${STYLES[style] ?? STYLES.japandi}.`,
    "STRICTLY KEEP the existing architecture: the same walls, the same window and door positions and sizes, the same ceiling height, the same camera position, perspective and room proportions.",
    "You MAY change: flooring, wall finishes and paint, ceiling finish, lighting, furniture, kitchen/bathroom fittings and window frames.",
    "Do NOT add new openings, rooms, windows, doors, stairs or structural elements. Do not change the view outside the windows. No text, no watermark, no people.",
    notes ? `Client wishes: ${notes.slice(0, 300)}` : "",
  ]
    .filter(Boolean)
    .join(" ");
}

const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });

export const POST: APIRoute = async ({ request, clientAddress }) => {
  const key = process.env.AI_IMAGE_API_KEY;
  if (!key) return json({ error: "unavailable" }, 503);

  const limit = Number(process.env.AI_DESIGN_DAILY_LIMIT ?? 3);
  if (!rateLimit(`ai-design:${clientIp(request, clientAddress)}`, limit, 24 * 60 * 60_000)) return json({ error: "quota" }, 429);

  try {
    const form = await request.formData();
    const image = form.get("image");
    const room = String(form.get("room") ?? "living");
    const style = String(form.get("style") ?? "japandi");
    const notes = String(form.get("notes") ?? "");
    if (!(image instanceof File) || image.size === 0) return json({ error: "no_image" }, 400);
    if (image.size > 8 * 1024 * 1024 || !/^image\/(jpeg|png|webp)$/.test(image.type)) return json({ error: "bad_image" }, 400);

    const upstream = new FormData();
    upstream.append("model", process.env.AI_IMAGE_MODEL || "gpt-image-2");
    upstream.append("image", image, image.name || "room.jpg");
    upstream.append("prompt", buildPrompt(room, style, notes));
    upstream.append("size", "auto");
    upstream.append("n", "1");

    const res = await fetch(process.env.AI_IMAGE_ENDPOINT || "https://api.openai.com/v1/images/edits", {
      method: "POST",
      headers: { authorization: `Bearer ${key}` },
      body: upstream,
      signal: AbortSignal.timeout(170_000),
    });
    if (!res.ok) {
      console.error("[ai-design] upstream error", res.status, (await res.text()).slice(0, 500));
      return json({ error: "upstream" }, 502);
    }
    const data = (await res.json()) as { data?: Array<{ b64_json?: string; url?: string }> };
    const out = data.data?.[0];
    const src = out?.b64_json ? `data:image/png;base64,${out.b64_json}` : out?.url;
    if (!src) return json({ error: "upstream" }, 502);
    return json({ image: src });
  } catch (error) {
    console.error("[ai-design] failed", error);
    return json({ error: "server" }, 500);
  }
};
