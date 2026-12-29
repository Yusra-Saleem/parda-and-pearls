import React from "react";

interface BrandMarkProps {
  variant?: "dark" | "light";
  compact?: boolean;
  size?: "header" | "footer" | "drawer";
  className?: string;
}

/**
 * Renders the exact sharpened HD Parda & Pearls Abayas logo.
 * - Header / Drawer: horizontal split (design | gold divider | text)
 * - Footer: full stacked original emblem + wordmark
 */
export function BrandMark({
  variant = "dark",
  compact = false,
  size = "header",
  className = "",
}: BrandMarkProps) {
  if (size === "footer") {
    const src =
      variant === "light"
        ? "/images/logo-dark-transparent.png"
        : "/images/logo-light-transparent.png";
    return (
      <img
        src={src}
        alt="Parda & Pearls Abayas"
        className={`hd-logo h-[88px] md:h-[104px] w-auto object-contain select-none ${className}`}
      />
    );
  }

  const iconSrc =
    variant === "light" ? "/images/logo-dark-icon.png" : "/images/logo-light-icon.png";
  const textSrc =
    variant === "light" ? "/images/logo-dark-text.png" : "/images/logo-light-text.png";

  const iconHeight = compact
    ? "h-[24px] sm:h-[34px] md:h-[38px]"
    : "h-[26px] sm:h-[38px] md:h-[44px]";
  const textHeight = compact
    ? "h-[19px] sm:h-[28px] md:h-[32px]"
    : "h-[21px] sm:h-[32px] md:h-[36px]";
  const dividerHeight = compact ? "h-5 sm:h-6 md:h-7" : "h-5 sm:h-7 md:h-8";

  return (
    <span
      className={`inline-flex items-center gap-2 sm:gap-3.5 md:gap-4 select-none shrink-0 ${className}`}
    >
      <img
        src={iconSrc}
        alt=""
        aria-hidden="true"
        className={`hd-logo ${iconHeight} w-auto object-contain transition-all duration-300`}
      />
      <span
        aria-hidden="true"
        className={`hidden sm:inline-block w-px ${dividerHeight} bg-champagne-border/65 transition-all duration-300`}
      />
      <img
        src={textSrc}
        alt="Parda & Pearls Abayas"
        className={`hd-logo ${textHeight} w-auto object-contain transition-all duration-300`}
      />
    </span>
  );
}
