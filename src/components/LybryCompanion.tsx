"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, BookOpen, Compass, PenLine, X } from "lucide-react";
import { usePathname } from "next/navigation";
import styles from "./LybryCompanion.module.css";

const GUIDE = [
  { href: "/discover", label: "Discover stories", detail: "Find your next world", Icon: Compass },
  { href: "/my-library", label: "Your library", detail: "Pick up where you left off", Icon: BookOpen },
  { href: "/creator", label: "Create something", detail: "Bring an idea to life", Icon: PenLine },
];

function CompanionFigure({ active }: { active: boolean }) {
  return (
    <svg className={styles.figure} viewBox="0 0 160 176" role="img" aria-label="LYBRY's story companion">
      <defs>
        <linearGradient id="companion-body" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#E9C8A8" />
          <stop offset=".55" stopColor="#B99BCB" />
          <stop offset="1" stopColor="#7488B8" />
        </linearGradient>
        <linearGradient id="companion-face" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFF1D9" />
          <stop offset="1" stopColor="#E9C8A8" />
        </linearGradient>
        <radialGradient id="companion-mark">
          <stop offset="0" stopColor="#FFF5C7" />
          <stop offset="1" stopColor="#D98D78" />
        </radialGradient>
      </defs>
      <g className={styles.orbit}>
        <path d="M21 73 C-2 20 57 -5 103 14 C150 33 160 94 130 130" fill="none" stroke="#D98D78" strokeWidth="1.5" strokeDasharray="2 7" opacity=".75" />
        <circle cx="24" cy="43" r="4" fill="#E4B76D" />
        <path d="M133 29 l4 9 9 4 -9 4 -4 9 -4 -9 -9 -4 9 -4z" fill="#D98D78" />
      </g>
      <g className={styles.floatBody}>
        <path d="M54 72 C35 82 29 112 39 140 C46 159 67 168 84 164 C110 159 126 139 120 111 C115 87 101 74 84 70Z" fill="url(#companion-body)" stroke="#544D67" strokeWidth="2" />
        <path d="M54 93 C37 80 27 88 29 106 C31 121 42 128 52 119" fill="url(#companion-body)" stroke="#544D67" strokeWidth="2" strokeLinecap="round" />
        <path d="M109 92 C127 79 139 88 135 106 C132 121 121 127 111 118" fill="url(#companion-body)" stroke="#544D67" strokeWidth="2" strokeLinecap="round" />
        <path d="M57 137 C48 150 51 164 65 166 M100 137 C111 150 107 163 94 166" fill="none" stroke="#544D67" strokeWidth="7" strokeLinecap="round" />
        <path d="M57 53 C51 29 63 13 83 12 C104 11 116 29 108 55 C104 71 94 82 80 82 C66 81 60 69 57 53Z" fill="url(#companion-face)" stroke="#544D67" strokeWidth="2" />
        <path d="M61 34 C69 10 100 7 111 31 C99 25 91 26 83 31 C76 36 68 38 61 34Z" fill="#343448" />
        <path d="M75 19 C82 4 98 5 103 17" fill="none" stroke="#E4B76D" strokeWidth="5" strokeLinecap="round" />
        <path d="M76 52 Q80 48 84 52 M93 52 Q97 48 101 52" fill="none" stroke="#343448" strokeWidth="3" strokeLinecap="round" />
        <path d={active ? "M80 64 Q89 74 99 63" : "M82 65 Q90 69 97 64"} fill="none" stroke="#8C5361" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M80 91 l7 9 7 -9 M87 100 l0 13" fill="none" stroke="#FFF1D9" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="87" cy="126" r="8" fill="url(#companion-mark)" />
        <path d="M87 119 l2.5 7 -2.5 7 -2.5 -7z" fill="#FFF6D8" />
        <circle cx="45" cy="75" r="3" fill="#F8D58E" />
        <circle cx="119" cy="68" r="4" fill="#F8D58E" />
      </g>
    </svg>
  );
}

export default function LybryCompanion() {
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);
  const [hello, setHello] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const hidden = pathname.startsWith("/reader/") || pathname.startsWith("/book/") || pathname.startsWith("/b/") || pathname.startsWith("/checkout");
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    const onPointer = (event: PointerEvent) => { if (wrap.current && !wrap.current.contains(event.target as Node)) setOpen(false); };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer);
    return () => { window.removeEventListener("keydown", onKey); window.removeEventListener("pointerdown", onPointer); };
  }, [open]);
  useEffect(() => {
    const timer = window.setTimeout(() => setHello(true), 1800);
    return () => window.clearTimeout(timer);
  }, []);
  if (hidden) return null;

  return (
    <div ref={wrap} className={styles.root}>
      {open && (
        <section className={styles.panel} role="dialog" aria-label="LYBRY story companion">
          <div className={styles.panelHead}>
            <div className={styles.portrait}><CompanionFigure active /></div>
            <div className={styles.intro}>
              <span className={styles.eyebrow}>A LITTLE GUIDE TO LYBRY</span>
              <h2>Where shall we wander?</h2>
              <p>I'll help you find your way around. No rush. Stories are better explored slowly.</p>
            </div>
            <button className={styles.close} type="button" onClick={() => setOpen(false)} aria-label="Close companion"><X size={18} /></button>
          </div>
          <div className={styles.links}>
            {GUIDE.map(({ href, label, detail, Icon }) => (
              <a href={href} key={href} className={styles.link}>
                <span className={styles.linkIcon}><Icon size={18} strokeWidth={1.8} /></span>
                <span><strong>{label}</strong><small>{detail}</small></span>
                <ArrowUpRight size={16} className={styles.arrow} />
              </a>
            ))}
          </div>
          <a href="/docs" className={styles.help}>Need a hand? Visit the LYBRY guide <ArrowUpRight size={14} /></a>
        </section>
      )}
      <button
        type="button"
        className={styles.trigger}
        aria-label={open ? "Close LYBRY companion" : "Meet your LYBRY companion"}
        aria-expanded={open}
        onClick={() => { setOpen((value) => !value); setHello(false); }}
      >
        <span className={styles.triggerAura} />
        <CompanionFigure active={open} />
        <span className={styles.pulse} />
      </button>
      {hello && !open && <span className={styles.hint}>Need a guide? <span aria-hidden="true">↗</span></span>}
    </div>
  );
}
