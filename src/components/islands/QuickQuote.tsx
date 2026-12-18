import { useRef, useState } from "react";
import { ArrowRight, CheckCircle2, Loader2, Paperclip, X } from "lucide-react";
import type { UI } from "@/i18n/ui";
import { localizePath, type Lang } from "@/i18n/config";
import { ATTACHMENT_ACCEPT, MAX_ATTACHMENT_BYTES, MAX_ATTACHMENT_FILES, isAllowedAttachment } from "@/lib/attachments";
import { Honeypot, submitForm, type FormStatus } from "./form-utils";

interface Props { lang: Lang; t: UI["quick"]; tf: UI["form"]; initialWork?: string }

/**
 * Short quote form in the hero: the main conversion point of the home page.
 * Kept compact (sizes follow the viewport height) so it fits the first screen next to the intro film.
 */
export default function QuickQuote({ lang, t, tf, initialWork }: Props) {
  const [work, setWork] = useState<string>(initialWork ?? t.workOptions[0]);
  const [files, setFiles] = useState<File[]>([]);
  const [fileError, setFileError] = useState<string | null>(null);
  const [status, setStatus] = useState<FormStatus>({ state: "idle" });
  const picker = useRef<HTMLInputElement>(null);

  const addFiles = (list: FileList | null) => {
    if (!list) return;
    const next = [...files, ...Array.from(list)];
    if (next.some((f) => !isAllowedAttachment(f.name))) return setFileError(tf.badType);
    if (next.length > MAX_ATTACHMENT_FILES) return setFileError(tf.tooMany);
    if (next.reduce((s, f) => s + f.size, 0) > MAX_ATTACHMENT_BYTES) return setFileError(tf.tooLarge);
    setFileError(null);
    setFiles(next);
  };

  async function onSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    if (!String(fd.get("name")).trim() || (!String(fd.get("phone")).trim() && !String(fd.get("email")).trim())) {
      setStatus({ state: "error", message: t.required });
      return;
    }
    fd.set("kind", "quick-quote");
    fd.set("work", work);
    fd.set("lang", lang);
    files.forEach((f) => fd.append("files", f));
    setStatus({ state: "sending" });
    setStatus(await submitForm(fd, tf));
  }

  if (status.state === "ok") {
    return (
      <div className="flex flex-col items-center gap-3 py-10 text-center">
        <CheckCircle2 className="size-12 text-ok" />
        <p className="max-w-xs text-[17px] font-medium">{t.success}</p>
      </div>
    );
  }

  const field = "field !py-[clamp(0.5rem,1.25vh,0.75rem)] !text-[14.5px]";

  return (
    <form onSubmit={onSubmit} className="relative space-y-[clamp(0.6rem,1.6vh,1rem)]" noValidate>
      <Honeypot />
      <fieldset>
        <legend className="field-label">{t.work}</legend>
        <div className="flex flex-wrap gap-1.5">
          {t.workOptions.map((w) => (
            <button key={w} type="button" aria-pressed={work === w} onClick={() => setWork(w)} className="chip !px-3 !py-[clamp(0.2rem,0.6vh,0.375rem)] text-[13px]">
              {w}
            </button>
          ))}
        </div>
      </fieldset>
      <div className="grid gap-2.5 sm:grid-cols-2">
        <label>
          <span className="sr-only">{t.name}</span>
          <input name="name" className={field} placeholder={`${t.name} *`} autoComplete="name" required />
        </label>
        <label>
          <span className="sr-only">{t.phone}</span>
          <input name="phone" type="tel" className={field} placeholder={`${t.phone} *`} autoComplete="tel" />
        </label>
        <label>
          <span className="sr-only">{t.email}</span>
          <input name="email" type="email" className={field} placeholder={t.email} autoComplete="email" />
        </label>
        <label>
          <span className="sr-only">{t.postcode}</span>
          <input name="postcode" inputMode="numeric" className={field} placeholder={t.postcode} autoComplete="postal-code" maxLength={6} />
        </label>
      </div>

      {/* Compact attachment picker: photos/plans help us estimate faster. */}
      <div>
        <button
          type="button"
          onClick={() => picker.current?.click()}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => { e.preventDefault(); addFiles(e.dataTransfer.files); }}
          className="flex w-full items-center gap-2.5 rounded-xl border border-dashed border-line bg-white px-4 py-[clamp(0.5rem,1.25vh,0.75rem)] text-left text-[14px] text-muted transition hover:border-brass hover:text-ink"
        >
          <Paperclip className="size-4 shrink-0 text-brass" />
          <span className="truncate">{tf.files}</span>
          {files.length > 0 && <span className="ml-auto shrink-0 rounded-full bg-ink px-2 py-0.5 text-[12px] font-semibold text-white">{files.length}</span>}
        </button>
        <input ref={picker} type="file" multiple accept={ATTACHMENT_ACCEPT} className="hidden" onChange={(e) => { addFiles(e.target.files); e.target.value = ""; }} />
        {files.length > 0 && (
          <ul className="mt-1.5 flex flex-wrap gap-1.5">
            {files.map((f, i) => (
              <li key={i} className="inline-flex max-w-full items-center gap-1 rounded-full bg-sand py-1 pl-3 pr-1 text-[12.5px]">
                <span className="max-w-[150px] truncate">{f.name}</span>
                <button type="button" aria-label={tf.remove} onClick={() => setFiles(files.filter((_, j) => j !== i))} className="rounded-full p-0.5 hover:bg-white">
                  <X className="size-3.5" />
                </button>
              </li>
            ))}
          </ul>
        )}
        {fileError && <p className="mt-1.5 text-[13px] text-warn">{fileError}</p>}
      </div>

      {status.state === "error" && <p className="text-[13.5px] text-warn">{status.message}</p>}
      <button type="submit" className="btn-brass w-full !py-[clamp(0.75rem,1.8vh,1rem)] text-[16px]" disabled={status.state === "sending"}>
        {status.state === "sending" ? <Loader2 className="size-5 animate-spin" /> : <>{t.submit}<ArrowRight className="size-5" /></>}
      </button>
      <div className="flex flex-col gap-1 text-center text-[12.5px] text-muted">
        <a href={localizePath("/offerte", lang)} className="font-semibold text-ink underline decoration-brass underline-offset-4">{t.more}</a>
        <span className="[@media(max-height:760px)]:hidden">{t.privacy}</span>
      </div>
    </form>
  );
}
