import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import AppNav from "@/components/AppNav";
import LibraryTabs, { type LibBook } from "@/components/LibraryTabs";
import ProductMini, { type ProductCard } from "@/components/ProductMini";

import Glyph from "@/components/Glyph";
type BookRow = { id: number; title: string; author: string | null; price: number | null; type: string | null; cover_url?: string | null; category?: string | null };

async function booksByIds(
  supabase: Awaited<ReturnType<typeof createClient>>,
  ids: number[]
): Promise<Map<number, BookRow>> {
  const map = new Map<number, BookRow>();
  if (!ids.length) return map;
  const { data } = await supabase.from("books").select("id, title, author, price, type, category, cover_url").in("id", ids);
  (data as BookRow[] | null)?.forEach((b) => map.set(Number(b.id), b));
  return map;
}

export default async function MyLibrary({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string }>;
}) {
  const { tab } = await searchParams;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  // Currently reading — highest progress per book.
  const { data: prog } = await supabase
    .from("reading_progress")
    .select("book_id, progress_percentage")
    .eq("user_email", user.email ?? "");
  const pctById = new Map<number, number>();
  for (const r of (prog ?? []) as { book_id: number; progress_percentage: number | null }[]) {
    const pct = Math.max(0, Math.min(100, Number(r.progress_percentage ?? 0)));
    pctById.set(r.book_id, Math.max(pctById.get(r.book_id) ?? 0, pct));
  }
  const readingBooks = await booksByIds(supabase, [...pctById.keys()]);
  const allProgress: LibBook[] = [...readingBooks.values()]
    .map((b) => ({ ...b, pct: pctById.get(Number(b.id)) ?? 0 }))
    .sort((a, b) => (b.pct ?? 0) - (a.pct ?? 0));
  const completed = allProgress.filter((b) => (b.pct ?? 0) >= 100);
  const reading = allProgress.filter((b) => (b.pct ?? 0) < 100);

  // Wishlist (guarded — table may not be migrated yet).
  let wishlist: LibBook[] = [];
  const wl = await supabase.from("wishlist").select("book_id").eq("user_id", user.id);
  if (!wl.error) {
    const ids = (wl.data ?? []).map((r: { book_id: number }) => r.book_id);
    const m = await booksByIds(supabase, ids);
    wishlist = [...m.values()];
  }

  // Purchased (guarded).
  let purchased: LibBook[] = [];
  const pu = await supabase.from("purchases").select("book_id").eq("user_id", user.id);
  if (!pu.error) {
    const ids = (pu.data ?? []).map((r: { book_id: number }) => r.book_id);
    const m = await booksByIds(supabase, ids);
    purchased = [...m.values()];
  }

  // Digital products the reader owns (guarded).
  let myProducts: ProductCard[] = [];
  {
    const pp = await supabase.from("product_purchases").select("product_id").eq("user_id", user.id);
    if (!pp.error && pp.data?.length) {
      const ids = [...new Set((pp.data as { product_id: number }[]).map((r) => r.product_id))];
      const { data: prods } = await supabase.from("products").select("id, title, type, price, cover_url, category").in("id", ids);
      myProducts = (prods ?? []) as ProductCard[];
    }
  }

  const initialTab = tab === "wishlist" || tab === "purchased" || tab === "completed" ? (tab as "wishlist" | "purchased" | "completed") : "reading";

  return (
    <>
      <AppNav />
      <section className="section" style={{ maxWidth: 1180, marginInline: "auto" }}>
        <div style={{ display: "flex", alignItems: "end", justifyContent: "space-between", gap: "1.5rem", flexWrap: "wrap", marginBottom: "2rem" }}>
          <div>
            <p style={{ color: "var(--accent)", font: "700 .68rem var(--sans)", letterSpacing: ".16em", textTransform: "uppercase", marginBottom: ".55rem" }}>YOUR PERSONAL STORY WORLD</p>
            <h1 style={{ font: "500 clamp(2.4rem,5vw,4rem)/1 var(--serif)", letterSpacing: "-.04em", margin: 0, color: "var(--ivory)" }}>My Library<span style={{ color: "var(--accent)" }}>.</span></h1>
            <p style={{ color: "var(--muted)", maxWidth: 560, margin: ".8rem 0 0", lineHeight: 1.65 }}>
              Your reading life, collected in one place — stories in progress, finished journeys, saved discoveries and everything you own.
            </p>
          </div>
          <a href="/worlds" className="btn btn-outline">Explore the LYBRY Universe</a>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,minmax(0,1fr))", gap: ".75rem", marginBottom: "2rem" }}>
          {[
            { label: "In progress", value: reading.length },
            { label: "Completed", value: completed.length },
            { label: "Saved", value: wishlist.length },
            { label: "Owned", value: purchased.length },
          ].map((stat) => (
            <div key={stat.label} style={{ border: "1px solid var(--border)", borderRadius: 14, background: "var(--stone)", padding: "1rem 1.1rem" }}>
              <div style={{ color: "var(--muted)", font: "600 .72rem var(--sans)" }}>{stat.label}</div>
              <div style={{ color: "var(--ivory)", font: "500 1.8rem var(--serif)", fontVariantNumeric: "tabular-nums", marginTop: ".15rem" }}>{stat.value}</div>
            </div>
          ))}
        </div>

        <LibraryTabs reading={reading} completed={completed} wishlist={wishlist} purchased={purchased} initialTab={initialTab} />

        {myProducts.length > 0 ? (
          <div style={{ marginTop: "2.6rem" }}>
            <div className="section-header">
              <h2>Your creator products</h2>
            </div>
            <div className="book-grid-mini">
              {myProducts.map((p) => (
                <ProductMini key={p.id} product={p} />
              ))}
            </div>
          </div>
        ) : null}
      </section>
    </>
  );
}
