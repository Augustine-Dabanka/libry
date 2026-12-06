"use client";

import { useState } from "react";
import { BookOpen, Bookmark, CheckCircle2, ShoppingBag } from "lucide-react";
import { formatPrice, bookCover, genCover } from "@/lib/types";

export type LibBook = {
  id: number | string;
  title: string;
  author: string | null;
  type: string | null;
  price: number | null;
  cover_url?: string | null;
  pct?: number;
};

type Tab = "reading" | "completed" | "wishlist" | "purchased";

function Cover({ book }: { book: LibBook }) {
  const src = bookCover(book) || genCover(book.title, book.author);
  return (
    <div style={{ width: 76, height: 112, flex: "0 0 76px", overflow: "hidden", borderRadius: 8, background: "var(--charcoal)", border: "1px solid var(--border)" }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={`Cover of ${book.title}`} loading="lazy" decoding="async" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
    </div>
  );
}

function BookCard({ book, mode }: { book: LibBook; mode: "reading" | "completed" | "saved" }) {
  const pct = Math.max(0, Math.min(100, book.pct ?? 0));
  const href = mode === "saved" ? `/book/${book.id}` : `/reader/${book.id}`;
  const action = mode === "completed" ? "Read again" : mode === "saved" ? "View story" : "Continue reading";
  return (
    <article className="book-card" style={{ display: "flex", gap: "1rem", padding: "1rem", cursor: "default", minWidth: 0 }}>
      <a href={href} aria-label={`${action}: ${book.title}`} style={{ display: "block", flex: "0 0 auto" }}><Cover book={book} /></a>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", minWidth: 0, flex: 1, gap: ".35rem" }}>
        <a href={`/book/${book.id}`} style={{ textDecoration: "none", color: "var(--ivory)" }}>
          <h3 style={{ fontFamily: "var(--serif)", fontSize: "1.08rem", lineHeight: 1.2, margin: 0 }}>{book.title}</h3>
        </a>
        <span style={{ color: "var(--muted)", fontFamily: "var(--sans)", fontSize: ".8rem" }}>{book.author || "Independent creator"}</span>
        <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: ".4rem", marginTop: ".1rem" }}>
          <span className="price">{formatPrice(book.price)}</span>
          {book.type ? <span className="badge">{book.type}</span> : null}
        </div>
        {mode !== "saved" ? (
          <div style={{ width: "100%", marginTop: "auto", paddingTop: ".35rem" }}>
            <div role="progressbar" aria-label={`Reading progress for ${book.title}`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} style={{ height: 5, borderRadius: 999, background: "var(--border)", overflow: "hidden" }}>
              <div style={{ width: `${pct}%`, height: "100%", background: "var(--accent)", borderRadius: 999 }} />
            </div>
            <span style={{ color: "var(--muted)", font: "600 .72rem var(--sans)", display: "block", marginTop: ".35rem" }}>{pct}% {mode === "completed" ? "completed" : "read"}</span>
          </div>
        ) : null}
        <a href={href} style={{ color: "var(--accent)", font: "700 .8rem var(--sans)", textDecoration: "none", marginTop: ".15rem" }}>{action} <span aria-hidden="true">→</span></a>
      </div>
    </article>
  );
}

export default function LibraryTabs({
  reading,
  completed = [],
  wishlist,
  purchased,
  initialTab,
}: {
  reading: LibBook[];
  completed?: LibBook[];
  wishlist: LibBook[];
  purchased: LibBook[];
  initialTab?: Tab;
}) {
  const [tab, setTab] = useState<Tab>(initialTab ?? "reading");
  const tabs: { value: Tab; label: string; count: number; Icon: typeof BookOpen }[] = [
    { value: "reading", label: "Reading", count: reading.length, Icon: BookOpen },
    { value: "completed", label: "Completed", count: completed.length, Icon: CheckCircle2 },
    { value: "wishlist", label: "Saved", count: wishlist.length, Icon: Bookmark },
    { value: "purchased", label: "Owned", count: purchased.length, Icon: ShoppingBag },
  ];

  const collections: Record<Tab, { items: LibBook[]; title: string; emptyTitle: string; emptyBody: string; icon: string }> = {
    reading: { items: reading, title: "Pick up where you left off", emptyTitle: "Your reading shelf is clear.", emptyBody: "Open a published story and your progress will appear here automatically.", icon: "01" },
    completed: { items: completed, title: "Stories you've finished", emptyTitle: "Your next finished story starts here.", emptyBody: "Completed books will collect here so you can revisit them any time.", icon: "02" },
    wishlist: { items: wishlist, title: "Saved for another day", emptyTitle: "Keep a story close.", emptyBody: "Save stories from their detail pages and they will be waiting here.", icon: "03" },
    purchased: { items: purchased, title: "Your owned stories", emptyTitle: "Your owned shelf is waiting.", emptyBody: "Stories you purchase will stay here, ready to revisit.", icon: "04" },
  };
  const active = collections[tab];

  return (
    <section aria-label="Your library collections">
      <div style={{ display: "flex", gap: ".45rem", flexWrap: "wrap", marginBottom: "1.5rem", borderBottom: "1px solid var(--border)", paddingBottom: ".85rem" }}>
        {tabs.map(({ value, label, count, Icon }) => (
          <button key={value} type="button" onClick={() => setTab(value)} aria-pressed={tab === value}
            style={{ display: "inline-flex", alignItems: "center", gap: ".45rem", border: tab === value ? "1px solid var(--accent)" : "1px solid var(--border)", background: tab === value ? "color-mix(in srgb,var(--accent) 13%,var(--stone))" : "transparent", color: tab === value ? "var(--ivory)" : "var(--muted)", font: "700 .82rem var(--sans)", padding: ".65rem .9rem", borderRadius: 999, cursor: "pointer" }}>
            <Icon size={15} strokeWidth={1.8} aria-hidden="true" />{label}<span style={{ opacity: .7, fontVariantNumeric: "tabular-nums" }}>{count}</span>
          </button>
        ))}
      </div>

      <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: "1rem", marginBottom: "1rem" }}>
        <div><span style={{ color: "var(--accent)", font: "700 .65rem var(--sans)", letterSpacing: ".14em" }}>SHELF {active.icon}</span><h3 style={{ color: "var(--ivory)", font: "500 clamp(1.35rem,2.5vw,1.8rem) var(--serif)", margin: ".25rem 0 0" }}>{active.title}</h3></div>
        <a href="/worlds" style={{ color: "var(--accent)", font: "700 .78rem var(--sans)", textDecoration: "none", whiteSpace: "nowrap" }}>Explore worlds <span aria-hidden="true">↗</span></a>
      </div>

      {active.items.length ? (
        <div className="book-grid">{active.items.map((book) => <BookCard key={book.id} book={book} mode={tab === "reading" || tab === "completed" ? tab : "saved"} />)}</div>
      ) : (
        <div style={{ border: "1px solid var(--border)", borderRadius: 18, padding: "clamp(2rem,5vw,3.2rem) 1.5rem", textAlign: "center", background: "var(--stone)" }}>
          <h3 style={{ font: "500 1.35rem var(--serif)", color: "var(--ivory)", margin: "0 0 .45rem" }}>{active.emptyTitle}</h3>
          <p style={{ color: "var(--muted)", maxWidth: 430, margin: "0 auto 1rem", font: ".9rem/1.6 var(--sans)" }}>{active.emptyBody}</p>
          <a href="/discover" className="btn btn-gold">Find a story</a>
        </div>
      )}
    </section>
  );
}
