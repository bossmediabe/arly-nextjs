import Link from "next/link";
import clsx from "clsx";

export function Logo({
  dark = false,
  showTagline = true,
  className,
}: {
  dark?: boolean;
  showTagline?: boolean;
  className?: string;
}) {
  return (
    <Link
      href="/"
      className={clsx("inline-flex flex-col leading-none select-none", className)}
      aria-label="Arly Construct — home"
    >
      <span
        style={{ fontFamily: "var(--font-inria-serif)" }}
        className={clsx(
          "tracking-[0.06em] text-xl sm:text-2xl",
          dark ? "text-white" : "text-ink"
        )}
      >
        ARLY CONSTRUCT
      </span>
      {showTagline && (
        <span
          className={clsx(
            "text-[10px] sm:text-xs tracking-[0.25em] mt-1",
            dark ? "text-text-light" : "text-ink-mid"
          )}
        >
          YOUR VISION OUR EXPERTISE
        </span>
      )}
    </Link>
  );
}
