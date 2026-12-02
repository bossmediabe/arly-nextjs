"use client";

import { useRef, useState } from "react";
import { useLocale } from "next-intl";
import { upload } from "@vercel/blob/client";
import { Paperclip, X } from "lucide-react";
import { InstagramIcon, YoutubeIcon } from "@/components/icons/SocialIcons";
import type { HomeContent } from "@/content/types";

const MAX_FILE_BYTES = 40 * 1024 * 1024; // 40MB

type Status = "idle" | "submitting" | "success" | "error";

export function Contact({ content }: { content: HomeContent["contact"] }) {
  const locale = useLocale();
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const selected = e.target.files?.[0] ?? null;
    if (selected && selected.size > MAX_FILE_BYTES) {
      setFileError(content.form.fileHint);
      setFile(null);
      e.target.value = "";
      return;
    }
    setFileError(null);
    setFile(selected);
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!formRef.current) return;

    setStatus("submitting");
    setErrorMessage(null);

    const formValues = new FormData(formRef.current);

    try {
      // Large files go straight from the browser to Blob storage (bypasses the
      // ~4.5MB serverless request-body limit); only the resulting URL is sent on.
      let fileUrl: string | undefined;
      let fileName: string | undefined;
      if (file) {
        const blob = await upload(file.name, file, {
          access: "public",
          handleUploadUrl: "/api/contact/upload",
        });
        fileUrl = blob.url;
        fileName = file.name;
      }

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formValues.get("name"),
          email: formValues.get("email"),
          phone: formValues.get("phone"),
          message: formValues.get("message"),
          locale,
          fileUrl,
          fileName,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setStatus("error");
        setErrorMessage(data.error ?? "Something went wrong.");
        return;
      }
      setStatus("success");
      formRef.current.reset();
      setFile(null);
    } catch {
      setStatus("error");
      setErrorMessage("Network error. Please try again.");
    }
  }

  return (
    <section id="contact" className="bg-ink text-white">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-10 py-16 sm:py-24 grid lg:grid-cols-2 gap-12">
        <div className="flex flex-col gap-6">
          <span className="inline-flex self-start rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold">
            {content.badge}
          </span>
          <h2 className="text-3xl sm:text-4xl font-semibold text-balance">{content.title}</h2>
          <p className="text-text-light max-w-md">{content.description}</p>

          <div className="flex flex-col gap-5 mt-4">
            <div className="flex items-center justify-between gap-4 max-w-sm">
              <span className="font-semibold">{content.emailLabel}</span>
              <a
                href="mailto:info@arlyconstruct.be"
                className="text-text-light hover:text-white transition-colors"
              >
                info@arlyconstruct.be
              </a>
            </div>
            <div className="flex items-center justify-between gap-4 max-w-sm">
              <span className="font-semibold">{content.phoneLabel}</span>
              <a
                href="tel:+32465777481"
                className="text-text-light hover:text-white transition-colors"
              >
                +32 465 77 74 81
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-3 mt-2">
            <span className="font-semibold">{content.followUsLabel}</span>
            <div className="flex items-center gap-4">
              <a
                href="https://www.instagram.com/arly_construct/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20"
              >
                <InstagramIcon size={18} />
              </a>
              <a
                href="https://www.youtube.com/watch?v=mGqWlRorv34"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-ink"
              >
                <YoutubeIcon size={18} />
              </a>
            </div>
          </div>
        </div>

        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="rounded-2xl bg-white text-ink p-6 sm:p-8 flex flex-col gap-5"
        >
          <label className="flex flex-col gap-2 text-sm">
            {content.form.name}
            <input
              name="name"
              required
              className="rounded-lg border border-border-mid px-4 py-3 min-h-[44px] outline-none focus:border-ink"
              placeholder="John Smith"
            />
          </label>

          <label className="flex flex-col gap-2 text-sm">
            {content.form.email}
            <input
              type="email"
              name="email"
              required
              className="rounded-lg border border-border-mid px-4 py-3 min-h-[44px] outline-none focus:border-ink"
              placeholder="johnsmith@gmail.com"
            />
          </label>

          <label className="flex flex-col gap-2 text-sm">
            {content.form.phone}
            <input
              type="tel"
              name="phone"
              className="rounded-lg border border-border-mid px-4 py-3 min-h-[44px] outline-none focus:border-ink"
              placeholder="+44 789 123456"
            />
          </label>

          <label className="flex flex-col gap-2 text-sm">
            {content.form.message}
            <textarea
              name="message"
              required
              rows={4}
              className="rounded-lg border border-border-mid px-4 py-3 outline-none focus:border-ink resize-y"
              placeholder={content.form.messagePlaceholder}
            />
          </label>

          {/* The file upload field Framer's native forms could never offer. */}
          <div className="flex flex-col gap-2 text-sm">
            <span>{content.form.fileLabel}</span>
            {!file ? (
              <label className="flex items-center gap-2 rounded-lg border border-dashed border-border-mid px-4 py-3 min-h-[44px] cursor-pointer text-ink-mid hover:border-ink-mid transition-colors">
                <Paperclip size={16} />
                <span>{content.form.fileHint}</span>
                <input
                  type="file"
                  className="hidden"
                  accept="image/*,application/pdf"
                  onChange={handleFileChange}
                />
              </label>
            ) : (
              <div className="flex items-center justify-between gap-3 rounded-lg border border-border-mid px-4 py-3 min-h-[44px]">
                <span className="truncate text-ink-mid">{file.name}</span>
                <button
                  type="button"
                  onClick={() => setFile(null)}
                  aria-label="Remove file"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full hover:bg-bg-mid shrink-0"
                >
                  <X size={16} />
                </button>
              </div>
            )}
            {fileError && <span className="text-error text-xs">{fileError}</span>}
          </div>

          <button
            type="submit"
            disabled={status === "submitting"}
            className="mt-2 rounded-full bg-ink hover:bg-ink/90 transition-colors text-white font-semibold px-6 py-4 min-h-[44px] disabled:opacity-60"
          >
            {status === "submitting" ? "…" : content.form.submit}
          </button>

          {status === "success" && (
            <p className="text-sm text-center text-accent-hover font-medium">
              Thank you — we received your message.
            </p>
          )}
          {status === "error" && (
            <p className="text-sm text-center text-error font-medium">{errorMessage}</p>
          )}
        </form>
      </div>
    </section>
  );
}
