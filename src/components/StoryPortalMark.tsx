"use client";

export default function StoryPortalMark({ look = 0, cover = false, peek = false, happy = false }: { look?: number; cover?: boolean; peek?: boolean; happy?: boolean }) {
  const drift = Math.max(-1, Math.min(1, look)) * 5;
  return (
    <svg className="login-koala" width="140" height="88" viewBox="0 0 140 88" aria-hidden="true">
      <defs>
        <radialGradient id="story-mark-glow"><stop offset="0" stopColor="#E58A78" stopOpacity=".55" /><stop offset="1" stopColor="#B94738" stopOpacity="0" /></radialGradient>
        <linearGradient id="story-mark-core" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#F2B9A5" /><stop offset=".52" stopColor="#B94738" /><stop offset="1" stopColor="#63342F" /></linearGradient>
      </defs>
      <ellipse cx="70" cy="50" rx="62" ry="39" fill="url(#story-mark-glow)" />
      <g style={{ transform: `translateX(${drift}px)`, transition: "transform .32s cubic-bezier(.34,1.56,.64,1)" }}>
        <path d="M70 7 C96 7 115 27 115 53 L115 76 L25 76 L25 53 C25 27 44 7 70 7Z" fill="none" stroke="#E7A08C" strokeOpacity=".5" strokeWidth="1.3" />
        <path d="M70 15 C90 15 105 31 105 53 L105 69 L35 69 L35 53 C35 31 50 15 70 15Z" fill="url(#story-mark-core)" fillOpacity=".24" stroke="#E7A08C" strokeOpacity=".42" />
        <path d="M70 26 C84 26 94 38 94 53 L94 63 L46 63 L46 53 C46 38 56 26 70 26Z" fill="#E8A18D" fillOpacity=".16" />
        <path d="M70 28 L70 62 M49 45 Q70 31 91 45" stroke="#F3D3C5" strokeOpacity=".6" strokeWidth="1.2" fill="none" />
        <circle cx="70" cy="44" r="5" fill="#F5D8C9" />
        <path d="M70 34 L72.5 41.5 L80 44 L72.5 46.5 L70 54 L67.5 46.5 L60 44 L67.5 41.5Z" fill="#F5D8C9" />
      </g>
      <circle cx="21" cy="25" r="2" fill="#E58A78" opacity={cover ? ".2" : ".9"} />
      <circle cx="119" cy="21" r="2.5" fill="#E58A78" opacity={peek ? ".9" : ".55"} />
      <circle cx="105" cy="79" r="1.8" fill="#E58A78" opacity={happy ? "1" : ".5"} />
    </svg>
  );
}
