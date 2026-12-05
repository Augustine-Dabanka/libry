"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export type BgKind = "none" | "shapes" | "books" | "clouds";

// Decorative ambient artwork uses CSS geometry only. Interface icons belong
// to the shared Lucide icon component; no emoji or Unicode glyphs are rendered.
export default function BackgroundFX() {
  const [kind, setKind] = useState<BgKind>("none");
  const pathname = usePathname();

  useEffect(() => {
    const read = () => {
      try {
        const saved = localStorage.getItem("libry-bg");
        setKind(saved === "shapes" || saved === "books" || saved === "clouds" ? saved : "none");
      } catch {
        setKind("none");
      }
    };

    read();
    window.addEventListener("libry:bg", read);
    window.addEventListener("storage", read);

    return () => {
      window.removeEventListener("libry:bg", read);
      window.removeEventListener("storage", read);
    };
  }, []);

  if (kind === "none" || pathname?.startsWith("/reader")) return null;

  const items = Array.from({ length: 8 }, (_, index) => ({
    index,
    left: (index * 47 + 9) % 100,
    size: 22 + ((index * 11) % 26),
    duration: 20 + ((index * 7) % 14),
    delay: -((index * 5) % 18),
  }));

  return (
    <div aria-hidden="true" className={`bgfx bgfx--${kind}`}>
      {items.map((item) => (
        <span
          key={item.index}
          className="bgfx-item"
          style={{
            left: `${item.left}%`,
            width: `${item.size}px`,
            height: `${item.size}px`,
            animationDuration: `${item.duration}s`,
            animationDelay: `${item.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
