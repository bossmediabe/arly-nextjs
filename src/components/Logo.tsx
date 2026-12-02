import Link from "next/link";
import clsx from "clsx";

export function Logo({ dark = false, className }: { dark?: boolean; className?: string }) {
  return (
    <Link
      href="/"
      className={clsx("inline-flex flex-col leading-none select-none", className)}
      aria-label="Arly Construct — home"
    >
      <span
        className={clsx(
          "font-semibold tracking-[0.08em] text-xl sm:text-2xl",
          dark ? "text-white" : "text-ink"
        )}
      >
        ARLY CONSTRUCT
      </span>
      <span
        className={clsx(
          "text-[10px] sm:text-xs tracking-[0.25em] mt-1",
          dark ? "text-text-light" : "text-ink-mid"
        )}
      >
        YOUR VISION OUR EXPERTISE
      </span>
    </Link>
  );
}
