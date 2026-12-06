import { site } from "@/config/site";

export function BrandMark({ size = "1em", color = "currentColor" }: {
  size?: number | string;
  color?: string;
}) {
  return (
    <svg viewBox="0 0 32 32" width={size} height={size} aria-hidden="true" focusable="false">
      <path
        fill={color}
        fillRule="evenodd"
        d="M7 4h11.3c.75 0 1.48.27 2.04.77l6.16 5.42c.64.56 1.01 1.37 1.01 2.22v2.05c0 .85-.37 1.66-1.01 2.22l-6.16 5.42c-.56.5-1.29.77-2.04.77H12v5.43c0 .66-.54 1.2-1.2 1.2H7c-.66 0-1.2-.54-1.2-1.2V5.2C5.8 4.54 6.34 4 7 4Zm5 6v7h5.1l4.4-3.5-4.4-3.5H12Z"
      />
    </svg>
  );
}

export function Logo({
  className = "",
  tone = "default",
}: {
  className?: string;
  tone?: "default" | "inverse";
}) {
  const word = tone === "inverse" ? "text-white" : "text-ink";
  const mark = tone === "inverse" ? "text-g-mint" : "text-accent";

  return (
    <span
      className={`inline-flex items-center gap-[0.3em] font-semibold tracking-[-0.045em] ${word} ${className}`}
    >
      <span className={`shrink-0 ${mark}`} aria-hidden="true"><BrandMark /></span>
      {site.name}
    </span>
  );
}
