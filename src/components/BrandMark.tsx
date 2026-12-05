import type { CSSProperties } from "react";

type BrandMarkProps = {
  size?: number;
  markOnly?: boolean;
  className?: string;
};

/**
 * LYBRY custom wordmark.
 * The letterforms are drawn as vector paths so the mark stays crisp and does
 * not depend on whichever fonts happen to be installed on the device.
 */
export default function BrandMark({ size = 38, markOnly = false, className = "" }: BrandMarkProps) {
  const style = { "--lybry-mark-size": `${size}px` } as CSSProperties;

  return (
    <span
      className={`lybry-brand${markOnly ? " lybry-brand--mark-only" : ""} ${className}`.trim()}
      style={style}
      role="img"
      aria-label="LYBRY"
    >
      {markOnly ? (
        <svg className="lybry-brand__mark" width={size} height={size} viewBox="0 0 100 100" aria-hidden="true" focusable="false">
          <path d="M15 12V88H49M48 12L83 50L48 88M83 50V88" fill="none" stroke="currentColor" strokeWidth="9" strokeLinecap="square" strokeLinejoin="round" />
          <path d="M83 50V88" fill="none" stroke="var(--gold, #D15A49)" strokeWidth="9" strokeLinecap="square" />
        </svg>
      ) : (
        <svg className="lybry-brand__mark lybry-brand__wordmark" width={size * 3.75} height={size} viewBox="0 0 420 112" aria-hidden="true" focusable="false">
          <g fill="none" stroke="currentColor" strokeWidth="10" strokeLinecap="square" strokeLinejoin="round">
            <path d="M14 12V94H66" />
            <path d="M91 12L121 48L151 12M121 48V94" />
            <path d="M174 12V94M174 12H205C231 12 231 46 205 48H174M205 48C236 48 236 94 205 94H174" />
            <path d="M254 94V12H284C310 12 310 48 284 48H254M284 48L316 94" />
            <path d="M341 12L371 48L401 12" />
          </g>
          <path d="M371 48V94" fill="none" stroke="var(--gold, #D15A49)" strokeWidth="10" strokeLinecap="square" />
        </svg>
      )}
    </span>
  );
}
