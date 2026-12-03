import type { CSSProperties } from "react";

type BrandMarkProps = {
  size?: number;
  markOnly?: boolean;
  className?: string;
};

/** LYBRY's signature serif L and terracotta full stop. */
export default function BrandMark({ size = 38, markOnly = false, className = "" }: BrandMarkProps) {
  const style = { "--lybry-mark-size": `${size}px` } as CSSProperties;
  return (
    <span
      className={`lybry-brand${markOnly ? " lybry-brand--mark-only" : ""} ${className}`.trim()}
      style={style}
      role="img"
      aria-label={markOnly ? "LYBRY" : undefined}
    >
      <svg
        className="lybry-brand__mark"
        width={size}
        height={size}
        viewBox="0 0 100 100"
        aria-hidden="true"
        focusable="false"
      >
        <path
          d="M13 9H48V17H39V79H70C79 79 84 73 87 63H94L91 91H13V83H22V17H13V9Z"
          fill="currentColor"
        />
        <circle cx="91" cy="82" r="7.2" fill="var(--gold, #B9573E)" />
      </svg>
      {!markOnly ? <span className="lybry-brand__word">LYBRY</span> : null}
    </span>
  );
}
