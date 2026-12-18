import { useEffect, useRef, useState, type ReactNode } from "react";
import { MessageCircle, Send, X, HardHat, Phone } from "lucide-react";
import type { UI } from "@/i18n/ui";
import { localizePath, type Lang } from "@/i18n/config";
import { company } from "@/data/company";
import { WhatsappIcon } from "@/components/icons/SocialIcons";

/** The floating coach chat stays available on every page, even while its tool page is not yet released. */
const coachLive = true;

interface Props {
  lang: Lang;
  t: UI["chat"];
  variant: "floating" | "page";
}

interface Msg {
  role: "user" | "assistant";
  content: string;
}

const PHONE_HREF = "tel:+32465777481";

/** Minimal, safe markdown: **bold**, lists, line breaks and internal /paths as links (localized). */
function renderRich(text: string, lang: Lang): ReactNode[] {
  const lines = text.split("\n");
  const out: ReactNode[] = [];
  let list: ReactNode[] = [];
  const flush = () => {
    if (list.length) out.push(<ul key={`ul${out.length}`} className="my-1.5 list-disc space-y-1 pl-5">{list}</ul>);
    list = [];
  };
  const inline = (s: string, key: string) => {
    const parts = s.split(/(\*\*[^*]+\*\*|(?<![\w/])\/[a-z0-9][a-z0-9\-/]*(?:#[a-z0-9-]+)?)/gi);
    return parts.map((p, i) => {
      if (/^\*\*[^*]+\*\*$/.test(p)) return <strong key={key + i}>{p.slice(2, -2)}</strong>;
      if (/^\/[a-z0-9]/i.test(p)) {
        const clean = p.replace(/[).,]+$/, "");
        return (
          <a key={key + i} href={localizePath(clean, lang)} className="font-semibold text-brass underline underline-offset-2">
            {clean}
          </a>
        );
      }
      return p;
    });
  };
  lines.forEach((line, i) => {
    const m = line.match(/^\s*(?:[-*•]|\d+\.)\s+(.*)/);
    if (m) list.push(<li key={i}>{inline(m[1], `l${i}`)}</li>);
    else {
      flush();
      if (line.trim()) out.push(<p key={i} className="mb-1.5 last:mb-0">{inline(line, `p${i}`)}</p>);
    }
  });
  flush();
  return out;
}

export default function AdvisorChat({ lang, t, variant }: Props) {
  const [open, setOpen] = useState(variant === "page");
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [shown, setShown] = useState(variant === "page");
  const [bottom, setBottom] = useState<number | null>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: "smooth" });
  }, [messages, busy]);

  useEffect(() => {
    if (open && variant === "floating") setTimeout(() => inputRef.current?.focus(), 50);
  }, [open, variant]);

  // Floating button appears after the first screen so it never covers the hero quote form.
  useEffect(() => {
    if (variant !== "floating") return;
    // Near the page end, rise so the buttons always sit above the footer's bottom line.
    const h = () => {
      setShown(window.scrollY > 520);
      const line = document.getElementById("footer-bottom");
      const base = window.innerWidth >= 768 ? 24 : 88;
      const need = line ? window.innerHeight - line.getBoundingClientRect().top + 16 : 0;
      setBottom(Math.max(base, Math.round(need)));
    };
    h();
    window.addEventListener("scroll", h, { passive: true });
    window.addEventListener("resize", h);
    return () => { window.removeEventListener("scroll", h); window.removeEventListener("resize", h); };
  }, [variant]);

  // Other components can open the floating chat: window.dispatchEvent(new Event("arly-open-chat"))
  useEffect(() => {
    if (variant !== "floating") return;
    const h = () => setOpen(true);
    window.addEventListener("arly-open-chat", h);
    return () => window.removeEventListener("arly-open-chat", h);
  }, [variant]);

  async function send(text: string) {
    const q = text.trim();
    if (!q || busy) return;
    setInput("");
    setNotice(null);
    const next: Msg[] = [...messages, { role: "user", content: q }];
    setMessages([...next, { role: "assistant", content: "" }]);
    setBusy(true);
    try {
      const res = await fetch("/api/advisor", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ messages: next, lang }),
      });
      if (!res.ok || !res.body) {
        setMessages(next);
        setNotice(res.status === 503 ? t.unavailable : t.error);
        return;
      }
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let acc = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        acc += decoder.decode(value, { stream: true });
        const visible = acc.replace(/\n*\[\[(error|refusal)\]\]\s*$/, "");
        setMessages([...next, { role: "assistant", content: visible }]);
      }
      if (/\[\[(error|refusal)\]\]/.test(acc)) setNotice(t.error);
      if (!acc.replace(/\[\[(error|refusal)\]\]/g, "").trim()) setMessages(next);
    } catch {
      setMessages(next);
      setNotice(t.error);
    } finally {
      setBusy(false);
    }
  }

  const panel = (
    <div
      className={
        variant === "page"
          ? "flex h-[640px] max-h-[75vh] flex-col overflow-hidden rounded-[1.5rem] border border-line bg-paper shadow-[var(--shadow-soft)]"
          : "flex h-[min(600px,calc(100dvh-140px))] w-[min(400px,calc(100vw-24px))] flex-col overflow-hidden rounded-[1.5rem] border border-line bg-paper shadow-[var(--shadow-lift)]"
      }
      role="dialog"
      aria-label={t.title}
    >
      <div className="flex items-center gap-3 bg-ink px-5 py-4 text-white">
        <span className="inline-flex size-10 items-center justify-center rounded-full bg-brass/90">
          <HardHat className="size-5" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-display text-[18px] leading-tight">{t.title}</p>
          <p className="flex items-center gap-1.5 text-[12.5px] text-white/60">
            <span className="size-2 shrink-0 rounded-full bg-[#3fbf6e] shadow-[0_0_0_3px_rgb(63_191_110/0.25)]" aria-hidden="true" />
            <span className="shrink-0 whitespace-nowrap font-semibold text-white/85">{t.available}</span>
            <span aria-hidden="true" className="max-sm:hidden">·</span>
            <span className="min-w-0 truncate max-sm:hidden">{t.subtitle}</span>
          </p>
        </div>
        {variant === "floating" && (
          <button type="button" onClick={() => setOpen(false)} aria-label="Close" className="rounded-full p-2 hover:bg-white/10">
            <X className="size-5" />
          </button>
        )}
      </div>

      <div ref={scroller} className="flex-1 space-y-3 overflow-y-auto px-4 py-5 text-[15px] leading-relaxed" aria-live="polite">
        <div className="max-w-[88%] rounded-2xl rounded-tl-md bg-sand px-4 py-3">{t.welcome}</div>
        {messages.length === 0 && (
          <div className="flex flex-wrap gap-2 pt-1">
            {t.suggestions.map((s) => (
              <button key={s} type="button" onClick={() => send(s)} className="rounded-full border border-line bg-white px-3.5 py-2 text-left text-[13.5px] transition hover:border-ink">
                {s}
              </button>
            ))}
          </div>
        )}
        {messages.map((m, i) =>
          m.role === "user" ? (
            <div key={i} className="ml-auto max-w-[85%] rounded-2xl rounded-tr-md bg-ink px-4 py-3 text-white">
              {m.content}
            </div>
          ) : (
            <div key={i} className="max-w-[90%] rounded-2xl rounded-tl-md bg-sand px-4 py-3">
              {m.content ? (
                renderRich(m.content, lang)
              ) : (
                <span className="inline-flex gap-1" aria-label="…">
                  <span className="size-2 animate-bounce rounded-full bg-muted [animation-delay:-0.2s]" />
                  <span className="size-2 animate-bounce rounded-full bg-muted [animation-delay:-0.1s]" />
                  <span className="size-2 animate-bounce rounded-full bg-muted" />
                </span>
              )}
            </div>
          ),
        )}
        {notice && (
          <div className="rounded-2xl border border-warn/30 bg-warn/5 px-4 py-3 text-[14px]">
            {notice}{" "}
            <a href={PHONE_HREF} className="inline-flex items-center gap-1 font-semibold text-brass">
              <Phone className="size-3.5" />
              {t.talkHuman}
            </a>
          </div>
        )}
      </div>

      <form
        className="border-t border-line bg-white p-3"
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
      >
        <div className="flex items-end gap-2">
          <textarea
            ref={inputRef}
            rows={1}
            value={input}
            maxLength={1500}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                send(input);
              }
            }}
            placeholder={t.placeholder}
            aria-label={t.placeholder}
            className="max-h-32 min-h-[46px] flex-1 resize-none rounded-xl border border-line px-4 py-3 text-[15px] outline-none focus:border-brass"
          />
          <button type="submit" disabled={busy || !input.trim()} aria-label={t.send} className="inline-flex size-[46px] items-center justify-center rounded-xl bg-brass text-white disabled:opacity-50">
            <Send className="size-5" />
          </button>
        </div>
        <p className="mt-2 px-1 text-[11.5px] leading-snug text-muted">{t.disclaimer}</p>
      </form>
    </div>
  );

  if (variant === "page") return panel;

  return (
    <div
      className="fixed bottom-[88px] right-3 z-50 flex flex-col items-end gap-3 transition-[bottom] duration-300 ease-out md:bottom-6 md:right-6"
      style={bottom !== null ? { bottom } : undefined}
      data-floating
    >
      {open && panel}
      {!open && shown && (
        <a
          href={company.whatsappHref}
          target="_blank"
          rel="noopener"
          aria-label={`WhatsApp ${company.whatsapp}`}
          title={`WhatsApp ${company.whatsapp}`}
          className="float-in hidden size-[52px] items-center justify-center rounded-full bg-[#25D366] text-white shadow-[var(--shadow-lift)] ring-4 ring-white/70 transition duration-300 hover:-translate-y-0.5 hover:scale-105 md:inline-flex"
        >
          <WhatsappIcon size={24} />
        </a>
      )}
      {!open && shown && coachLive && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="float-in group inline-flex items-center gap-2.5 rounded-full bg-ink py-2.5 pl-2.5 pr-5 text-[14px] font-semibold text-white shadow-[var(--shadow-lift)] ring-1 ring-white/15 transition duration-300 hover:-translate-y-0.5 hover:bg-ink-3"
        >
          <span className="inline-flex size-9 items-center justify-center rounded-full bg-brass">
            <MessageCircle className="size-[18px]" />
          </span>
          <span className="hidden sm:inline">{t.open}</span>
          <span className="sm:hidden">{t.short}</span>
          <span className="rounded-full bg-white/12 px-2 py-0.5 text-[11px] font-bold tracking-wide text-[#e2b9ad]" title={t.available}>24/7</span>
        </button>
      )}
    </div>
  );
}
