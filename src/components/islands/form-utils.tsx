import { useRef, useState } from "react";
import { Paperclip, X, Upload } from "lucide-react";
import { ATTACHMENT_ACCEPT, MAX_ATTACHMENT_BYTES, MAX_ATTACHMENT_FILES, formatFileSize, isAllowedAttachment } from "@/lib/attachments";
import type { UI } from "@/i18n/ui";

export type FormStatus = { state: "idle" | "sending" | "ok" | "error"; message?: string };

/** Re-encode large photos (max 2000px, JPEG) so uploads stay small; other files pass through unchanged. */
async function shrinkPhoto(file: File): Promise<File> {
  if (!/^image\/(jpeg|png|webp)$/.test(file.type) || file.size < 600 * 1024) return file;
  try {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, 2000 / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob | null>((res) => canvas.toBlob(res, "image/jpeg", 0.82));
    if (!blob || blob.size >= file.size) return file;
    return new File([blob], file.name.replace(/\.(png|webp|jpe?g)$/i, "") + ".jpg", { type: "image/jpeg" });
  } catch {
    return file;
  }
}

export async function submitForm(fd: FormData, t: UI["form"]): Promise<FormStatus> {
  try {
    const files = fd.getAll("files").filter((f): f is File => f instanceof File && f.size > 0);
    if (files.length) {
      fd.delete("files");
      for (const f of await Promise.all(files.map(shrinkPhoto))) fd.append("files", f);
    }
    const res = await fetch("/api/contact", { method: "POST", body: fd });
    if (res.ok) return { state: "ok" };
    const { error } = (await res.json().catch(() => ({}))) as { error?: string };
    const map: Record<string, string> = { file_too_large: t.tooLarge, file_type: t.badType, too_many_files: t.tooMany };
    return { state: "error", message: (error && map[error]) || t.error };
  } catch {
    return { state: "error", message: t.network };
  }
}

/** Drag-and-drop file picker with the same limits as the server (src/lib/attachments.ts). */
export function FileDrop({ t, files, setFiles }: { t: UI["form"]; files: File[]; setFiles: (f: File[]) => void }) {
  const input = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [drag, setDrag] = useState(false);

  const add = (list: FileList | null) => {
    if (!list) return;
    const next = [...files, ...Array.from(list)];
    if (next.some((f) => !isAllowedAttachment(f.name))) return setError(t.badType);
    if (next.length > MAX_ATTACHMENT_FILES) return setError(t.tooMany);
    if (next.reduce((s, f) => s + f.size, 0) > MAX_ATTACHMENT_BYTES) return setError(t.tooLarge);
    setError(null);
    setFiles(next);
  };

  return (
    <div>
      <span className="field-label">{t.files}</span>
      <button
        type="button"
        onClick={() => input.current?.click()}
        onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
        onDragLeave={() => setDrag(false)}
        onDrop={(e) => { e.preventDefault(); setDrag(false); add(e.dataTransfer.files); }}
        className={`flex w-full flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed px-4 py-6 text-center text-[14px] text-muted transition ${drag ? "border-brass bg-brass-soft" : "border-line bg-white hover:border-ink/40"}`}
      >
        <Upload className="size-5 text-brass" />
        {t.filesHint}
      </button>
      <input ref={input} type="file" multiple accept={ATTACHMENT_ACCEPT} className="hidden" onChange={(e) => { add(e.target.files); e.target.value = ""; }} />
      {files.length > 0 && (
        <ul className="mt-2 space-y-1.5">
          {files.map((f, i) => (
            <li key={i} className="flex items-center gap-2 rounded-lg bg-sand px-3 py-2 text-[13.5px]">
              <Paperclip className="size-4 shrink-0 text-muted" />
              <span className="truncate">{f.name}</span>
              <span className="ml-auto shrink-0 text-muted">{formatFileSize(f.size)}</span>
              <button type="button" aria-label={t.remove} onClick={() => setFiles(files.filter((_, j) => j !== i))} className="rounded p-0.5 hover:bg-white">
                <X className="size-4" />
              </button>
            </li>
          ))}
        </ul>
      )}
      {error && <p className="mt-2 text-[13px] text-warn">{error}</p>}
    </div>
  );
}

/** Invisible field bots fill in; the API drops submissions that have it. */
export const Honeypot = () => (
  <input type="text" name="website" tabIndex={-1} autoComplete="off" className="absolute -left-[9999px] h-0 w-0 opacity-0" aria-hidden="true" />
);
