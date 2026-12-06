import { createClient } from "@/lib/supabase/server";
import AppNav from "@/components/AppNav";
import BookMini from "@/components/BookMini";
import CommunityCover from "@/components/CommunityCover";
import { allowedRatings } from "@/lib/content";
import { type Book } from "@/lib/types";
import s from "./worlds.module.css";

export const metadata = {
  title: "Worlds — LYBRY",
  description: "Explore the story worlds, formats and communities taking shape across LYBRY.",
};

type WorldCommunity = {
  id: number;
  slug: string;
  name: string;
  description: string | null;
  emoji: string | null;
  cover_url: string | null;
  category: string | null;
  member_count: number;
};

const FORMAT_GROUPS = [
  { key: "interactive", title: "Worlds shaped by your choices", description: "Branching stories where the next page depends on what you decide.", test: (b: Book) => (b.type || "").toLowerCase() === "interactive", href: "/catalog?type=Interactive" },
  { key: "comics", title: "Worlds drawn panel by panel", description: "Visual stories, comics and illustrated journeys.", test: (b: Book) => ["comic", "comics", "graphic novel", "webtoon"].includes((b.type || "").toLowerCase()), href: "/comics" },
  { key: "serials", title: "Worlds that keep unfolding", description: "Serials and continuing stories to return to.", test: (b: Book) => ["serial", "series"].includes((b.type || "").toLowerCase()), href: "/catalog?type=Serial" },
];

export default async function WorldsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  let showMature = false;
  if (user) {
    const profile = await supabase.from("my_profile").select("show_mature").eq("id", user.id).maybeSingle();
    showMature = profile.data?.show_mature ?? false;
  }

  const { data: rows } = await supabase
    .from("books")
    .select("id, title, author, price, type, age_rating, rating, category, cover_url")
    .eq("is_published", true)
    .in("age_rating", allowedRatings(showMature))
    .order("created_at", { ascending: false })
    .limit(60);

  const books = (rows ?? []) as Book[];
  const featured = books.slice(0, 4);
  const categoryMap = new Map<string, Book[]>();
  for (const book of books) {
    const category = (book.category || "Stories").trim();
    const group = categoryMap.get(category) ?? [];
    if (group.length < 4) group.push(book);
    categoryMap.set(category, group);
  }
  const categoryWorlds = [...categoryMap.entries()]
    .filter(([, items]) => items.length > 0)
    .sort((a, b) => b[1].length - a[1].length)
    .slice(0, 8);

  const { data: communityRows } = await supabase
    .from("communities")
    .select("id, slug, name, description, emoji, cover_url, category, member_count")
    .order("member_count", { ascending: false })
    .limit(6);
  const communities = (communityRows ?? []) as WorldCommunity[];

  const formatWorlds = FORMAT_GROUPS.map((group) => ({ ...group, books: books.filter(group.test).slice(0, 4) }))
    .filter((group) => group.books.length > 0);

  return (
    <>
      <AppNav />
      <main className={s.page}>
        <section className={s.hero}>
          <div className={s.heroCopy}>
            <p className={s.eyebrow}>THE LYBRY UNIVERSE</p>
            <h1>Every story opens <em>another world.</em></h1>
            <p className={s.intro}>Explore by feeling, format and the people who bring stories to life. Find a world to enter, then follow it wherever it leads.</p>
            <div className={s.actions}>
              <a className={s.primary} href="/discover">Discover stories</a>
              <a className={s.secondary} href="/creator">Start creating</a>
            </div>
          </div>
          <div className={s.art} aria-label="Featured stories">
            {featured.length ? featured.map((book, index) => (
              <a key={book.id} href={`/book/${book.id}`} className={`${s.cover} ${s[`cover${index + 1}`] || ""}`}>
                {book.cover_url ? <img src={book.cover_url} alt={`Cover of ${book.title}`} /> : <span>{book.title}</span>}
              </a>
            )) : (
              <div className={s.artEmpty}><span>LYBRY</span><p>New worlds are taking shape.</p></div>
            )}
            <div className={s.artNote}><span>01 / THE OPEN STORY WORLD</span><strong>Read. Imagine. Belong.</strong></div>
          </div>
        </section>

        <section className={s.section}>
          <div className={s.sectionHead}>
            <div><p className={s.eyebrow}>CHOOSE YOUR DOORWAY</p><h2>Explore by experience</h2></div>
            <a href="/catalog">All stories <span aria-hidden="true">↗</span></a>
          </div>
          <div className={s.formatGrid}>
            {formatWorlds.map((group, index) => (
              <a href={group.href} key={group.key} className={s.formatCard}>
                <span className={s.index}>0{index + 1}</span>
                <div className={s.miniCovers}>
                  {group.books.slice(0, 3).map((book) => <span key={book.id}>{book.cover_url ? <img src={book.cover_url} alt="" /> : <span>{book.title.slice(0, 1)}</span>}</span>)}
                </div>
                <h3>{group.title}</h3>
                <p>{group.description}</p>
                <span className={s.cardLink}>Explore this format <span aria-hidden="true">↗</span></span>
              </a>
            ))}
            <a href="/catalog" className={s.formatCard}>
              <span className={s.index}>04</span>
              <div className={s.typeMark}>LYBRY</div>
              <h3>Find a world of your own</h3>
              <p>Browse the full catalogue and follow the genres, authors and stories that speak to you.</p>
              <span className={s.cardLink}>Browse all stories <span aria-hidden="true">↗</span></span>
            </a>
          </div>
        </section>

        {categoryWorlds.length > 0 ? (
          <section className={s.section}>
            <div className={s.sectionHead}>
              <div><p className={s.eyebrow}>STORIES BY MOOD & GENRE</p><h2>Worlds worth wandering into</h2></div>
              <span className={s.subtle}>Built from published stories</span>
            </div>
            <div className={s.worldGrid}>
              {categoryWorlds.map(([category, items], index) => (
                <a key={category} href={`/catalog?genre=${encodeURIComponent(category)}`} className={s.worldCard}>
                  <div className={s.worldArt}>
                    {items.slice(0, 3).map((book, i) => (
                      <span key={book.id} className={s[`worldCover${i + 1}`] || ""}>
                        {book.cover_url ? <img src={book.cover_url} alt="" /> : <span>{book.title.slice(0, 1)}</span>}
                      </span>
                    ))}
                    <b>0{index + 1}</b>
                  </div>
                  <div className={s.worldInfo}><h3>{category}</h3><p>{items.length} {items.length === 1 ? "story" : "stories"} to explore</p></div>
                </a>
              ))}
            </div>
          </section>
        ) : (
          <section className={s.empty}><p className={s.eyebrow}>THE FIRST CHAPTER</p><h2>Your next favourite world is waiting.</h2><p>Published stories will appear here as creators share their work.</p><a href="/creator">Bring a story to LYBRY</a></section>
        )}

        {communities.length > 0 ? (
          <section className={s.communitySection}>
            <div className={s.sectionHead}>
              <div><p className={s.eyebrow}>FIND YOUR PEOPLE</p><h2>Worlds are better together.</h2></div>
              <a href="/communities">Explore rooms <span aria-hidden="true">↗</span></a>
            </div>
            <div className={s.communityGrid}>
              {communities.map((community) => (
                <a key={community.id} href={`/c/${community.slug}`} className={s.communityCard}>
                  <div className={s.communityCover}><CommunityCover name={community.name} emoji={community.emoji} coverUrl={community.cover_url} /></div>
                  <div><h3>{community.name}</h3><p>{community.description || community.category || "A community on LYBRY"}</p><span>{community.member_count.toLocaleString()} members</span></div>
                </a>
              ))}
            </div>
          </section>
        ) : null}

        <section className={s.endcap}>
          <div><p className={s.eyebrow}>YOUR STORY STARTS SOMEWHERE</p><h2>Step into a story.<br /><em>Or create the next one.</em></h2></div>
          <div className={s.endActions}><a href="/discover">Discover stories</a><a href="/creator">Start creating</a></div>
        </section>
      </main>
    </>
  );
}
