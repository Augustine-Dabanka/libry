"use client";

import { useEffect } from "react";
import { play } from "@/lib/sound";

export default function SignupComplete({ name, onGo, cta }: { name: string; onGo: () => void; cta: string }) {
  useEffect(() => { play("success"); }, []);
  const first = name.trim().split(" ")[0] || "reader";

  return (
    <div className="sc-wrap" style={{ textAlign: "center", display: "grid", justifyItems: "center", gap: "1.1rem", padding: "1rem 0" }}>
      <div aria-hidden="true" style={{ width: 108, height: 108, borderRadius: "50%", display: "grid", placeItems: "center", position: "relative", background: "radial-gradient(circle, rgba(185,71,56,.2), rgba(185,71,56,.025) 68%, transparent 70%)", border: "1px solid rgba(185,71,56,.28)" }}>
        <span style={{ fontFamily: "var(--display, Georgia, serif)", fontSize: "3.4rem", color: "var(--gold)", lineHeight: 1 }}>✦</span>
        <span style={{ position: "absolute", inset: 9, border: "1px solid rgba(185,71,56,.18)", borderRadius: "50%" }} />
      </div>
      <p style={{ margin: 0, color: "var(--gold)", fontFamily: "var(--sans)", fontSize: ".65rem", fontWeight: 900, letterSpacing: ".18em" }}>WELCOME TO LYBRY</p>
      <h2 style={{ margin: 0, fontFamily: "var(--display, Georgia, serif)", fontWeight: 500, fontSize: "clamp(2rem, 6vw, 2.8rem)", lineHeight: 1, letterSpacing: "-.045em" }}>Your next chapter<br /><em style={{ color: "var(--gold)" }}>starts now, {first}.</em></h2>
      <p style={{ maxWidth: 390, margin: 0, color: "var(--muted)", fontFamily: "var(--sans)", fontSize: ".9rem", lineHeight: 1.7 }}>Your account is ready. Discover new worlds, follow the creators you love, and make a little space for stories.</p>
      <button type="button" className="btn btn-gold" onClick={onGo} style={{ minWidth: 190 }}>{cta}</button>
    </div>
  );
}
