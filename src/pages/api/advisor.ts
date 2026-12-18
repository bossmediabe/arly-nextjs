import type { APIRoute } from "astro";
import Anthropic from "@anthropic-ai/sdk";
import { advisorSystemPrompt } from "@/lib/server/advisor-knowledge";
import { clientIp, rateLimit } from "@/lib/server/rate-limit";

export const prerender = false;

const MODEL = process.env.ADVISOR_MODEL || "claude-opus-5-5";
const MAX_TURNS = 16;
const MAX_CHARS = 1500;

let client: Anthropic | null = null;
const getClient = () => (client ??= new Anthropic()); // reads ANTHROPIC_API_KEY

const hasCredentials = () => Boolean(process.env.ANTHROPIC_API_KEY || process.env.ANTHROPIC_AUTH_TOKEN);

/** Streams the advisor's answer as plain text. Body: { messages: [{ role, content }], lang } */
export const POST: APIRoute = async ({ request, clientAddress }) => {
  if (!hasCredentials()) return new Response(JSON.stringify({ error: "unavailable" }), { status: 503 });
  if (!rateLimit(`advisor:${clientIp(request, clientAddress)}`, 30, 60 * 60_000)) {
    return new Response(JSON.stringify({ error: "rate_limited" }), { status: 429 });
  }

  let body: { messages?: Array<{ role: string; content: string }>; lang?: string };
  try {
    body = await request.json();
  } catch {
    return new Response(JSON.stringify({ error: "bad_request" }), { status: 400 });
  }

  // Sanitize: alternate user/assistant, start with user, clamp length and history.
  const history: Anthropic.Beta.BetaMessageParam[] = [];
  for (const m of (body.messages ?? []).slice(-MAX_TURNS)) {
    if ((m.role !== "user" && m.role !== "assistant") || typeof m.content !== "string" || !m.content.trim()) continue;
    if (!history.length && m.role !== "user") continue;
    if (history.length && history[history.length - 1].role === m.role) continue;
    history.push({ role: m.role, content: m.content.slice(0, MAX_CHARS) });
  }
  if (!history.length || history[history.length - 1].role !== "user") {
    return new Response(JSON.stringify({ error: "bad_request" }), { status: 400 });
  }

  const lang = ["nl", "fr", "en"].includes(body.lang ?? "") ? body.lang : "nl";

  const stream = getClient().beta.messages.stream({
    model: MODEL,
    max_tokens: 2000,
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default",
    output_config: { effort: "low" }, // chat route: quick, short answers
    // The system prompt is identical on every request, so it is cached (prefix match).
    system: [{ type: "text", text: advisorSystemPrompt(), cache_control: { type: "ephemeral", ttl: "1h" } }],
    messages: [
      ...history.slice(0, -1),
      {
        role: "user",
        content: `${(history[history.length - 1].content as string)}\n\n(Site language: ${lang} — fallback only; answer in the language of my message above)`,
      },
    ],
  });

  const encoder = new TextEncoder();
  const readable = new ReadableStream<Uint8Array>({
    async start(controller) {
      try {
        for await (const event of stream) {
          if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
            controller.enqueue(encoder.encode(event.delta.text));
          }
        }
        const final = await stream.finalMessage();
        if (final.stop_reason === "refusal") controller.enqueue(encoder.encode("\n\n[[refusal]]"));
      } catch (error) {
        if (error instanceof Anthropic.RateLimitError) console.warn("[advisor] rate limited by API");
        else if (error instanceof Anthropic.APIError) console.error(`[advisor] API error ${error.status}:`, error.message);
        else console.error("[advisor] stream failed", error);
        controller.enqueue(encoder.encode("\n\n[[error]]"));
      } finally {
        controller.close();
      }
    },
    cancel() {
      stream.abort();
    },
  });

  return new Response(readable, {
    headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store", "x-accel-buffering": "no" },
  });
};
