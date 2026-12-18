// Shared by the contact form (client-side check) and /api/contact (server-side check).

// The files are sent as email attachments through Microsoft 365, which caps a
// whole message at ~35MB. Base64 encoding adds ~37%, so 20MB is the largest
// combined size that still fits safely.
export const MAX_ATTACHMENT_MB = 20;
export const MAX_ATTACHMENT_BYTES = MAX_ATTACHMENT_MB * 1024 * 1024;
export const MAX_ATTACHMENT_FILES = 10;

// Checked by extension rather than MIME type: browsers often send an empty or
// generic type for HEIC photos, iPhone videos and Office files.
const IMAGE_EXTENSIONS = ["jpg", "jpeg", "png", "webp", "gif", "heic", "heif"];
const DOCUMENT_EXTENSIONS = ["pdf", "doc", "docx", "xls", "xlsx", "ppt", "pptx", "odt", "ods", "rtf", "txt", "csv"];
const VIDEO_EXTENSIONS = ["mp4", "mov", "m4v", "webm", "3gp", "avi"];

export const ALLOWED_ATTACHMENT_EXTENSIONS = [...IMAGE_EXTENSIONS, ...DOCUMENT_EXTENSIONS, ...VIDEO_EXTENSIONS];

export const ATTACHMENT_ACCEPT = [
  "image/*",
  "video/*",
  ...ALLOWED_ATTACHMENT_EXTENSIONS.map((e) => `.${e}`),
].join(",");

export function isAllowedAttachment(fileName: string) {
  const ext = fileName.split(".").pop()?.toLowerCase() ?? "";
  return ALLOWED_ATTACHMENT_EXTENSIONS.includes(ext);
}

export function formatFileSize(bytes: number) {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

/** Error codes the API returns so the form can show a localized message. */
export type FormErrorCode = "missing_fields" | "file_too_large" | "file_type" | "too_many_files" | "rate_limited" | "server";
