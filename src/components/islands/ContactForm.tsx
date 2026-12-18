import { useState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import type { UI } from "@/i18n/ui";
import type { HomeContent } from "@/data/types";
import type { Lang } from "@/i18n/config";
import { FileDrop, Honeypot, submitForm, type FormStatus } from "./form-utils";

interface Props { lang: Lang; t: HomeContent["contact"]["form"]; tf: UI["form"]; tone?: "light" | "dark" }

/** General contact form (texts from the v2 content), with photo/document attachments. */
export default function ContactForm({ lang, t, tf }: Props) {
  const [files, setFiles] = useState<File[]>([]);
  const [status, setStatus] = useState<FormStatus>({ state: "idle" });

  async function onSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    fd.set("kind", "contact");
    fd.set("lang", lang);
    files.forEach((f) => fd.append("files", f));
    setStatus({ state: "sending" });
    const s = await submitForm(fd, tf);
    setStatus(s);
    if (s.state === "ok") setFiles([]);
  }

  if (status.state === "ok") {
    return (
      <div className="flex flex-col items-center gap-3 py-12 text-center">
        <CheckCircle2 className="size-12 text-ok" />
        <p className="text-[17px] font-medium">{t.successMessage}</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="relative grid gap-4 sm:grid-cols-2">
      <Honeypot />
      <label className="sm:col-span-2">
        <span className="field-label">{t.name}</span>
        <input name="name" required className="field" placeholder={t.namePlaceholder} autoComplete="name" />
      </label>
      <label>
        <span className="field-label">{t.email}</span>
        <input name="email" type="email" required className="field" placeholder={t.emailPlaceholder} autoComplete="email" />
      </label>
      <label>
        <span className="field-label">{t.phone}</span>
        <input name="phone" type="tel" className="field" placeholder={t.phonePlaceholder} autoComplete="tel" />
      </label>
      <label className="sm:col-span-2">
        <span className="field-label">{t.message}</span>
        <textarea name="message" required rows={5} className="field resize-y" placeholder={t.messagePlaceholder} />
      </label>
      <div className="sm:col-span-2"><FileDrop t={tf} files={files} setFiles={setFiles} /></div>
      {status.state === "error" && <p className="text-[14px] text-warn sm:col-span-2">{status.message ?? t.errorMessage}</p>}
      <button type="submit" disabled={status.state === "sending"} className="btn-ink sm:col-span-2 sm:justify-self-start">
        {status.state === "sending" ? <Loader2 className="size-5 animate-spin" /> : <><Send className="size-4" />{t.submit}</>}
      </button>
    </form>
  );
}
