import { createClient } from "@/lib/supabase/server";
import AppNav from "@/components/AppNav";
import BookMini from "@/components/BookMini";
import CatalogSort from "@/components/CatalogSort";
import { Search } from "lucide-react";
import { allowedRatings, GENRES } from "@/lib/content";
import { type Book } from "@/lib/types";
import s from "./catalog.module.css";

// Fiction / Non-Fiction are format filters, not genres.
const BROWSE_GENRES: string[] = GENRES.filter((g) => g !== "Fiction" && g !== "Non-Fiction");

type CatBook = Book & { is_free?: boolean | null };

function buildHref(q: string, sort: string, extra: Record<string, string>) {
  const params = new URLSearchParams();
  if (q) params.set("q", q);
  if (sort) params.set("sort", sort);
  Object.entries(extra).forEach(([key, value]) => value && params.set(key, value));
  const query = params.toString();
  return `/catalog${query ? `?${query}` : ""}`;
}

function EmptyState({ title, description }: { title: string; description: string }) {
  return (
    <div className={s.empty}>
      <span className={s.emptyMark} aria-hidden="true">⌕</span>
      <h3 className={s.emptyTitle}>{title}</h3>
      <p className={s.emptyText}>{description}</p>
    </div>
  );
}

function Shelf({ title, kicker, href, books }: { title: string; kicker: string; href: string; books: CatBook[] }) {
  if (books.length === 0) return null;
  return (
    <section className={s.section}>
      <div className={s.sectionHeader}>
        <div>
          <span className={s.sectionKicker}>{kicker}</span>
          <h2 className={s.sectionTitle}>{title}</h2>
        </div>
        <a href={href} className={s.sectionLink}>View all <span aria-hidden="true">↗</span></a>
      </div>
      <div className={s.grid}>
        {books.slice(0, 12).map((book) => <BookMini key={book.id} book={book} />)}
      </div>
    </section>
  );
}

function Controls({
  q, active, sort, genre, type, free, paid, tag, unlimited,
}: {
  q: string; active: string; sort: string; genre: string;
  type: string; free: string; paid: string; tag: string; unlimited: string;
}) {
  const href = (extra: Record<string, string>) => buildHref(q, sort, extra);
  const chips = [
    { label: "Everything", href: href({}), key: "all" },
    { label: "Interactive", href: href({ type: "Interactive" }), key: "Interactive" },
    { label: "Fiction", href: href({ type: "Fiction" }), key: "Fiction" },
    { label: "Non-fiction", href: href({ type: "Non-Fiction" }), key: "Non-Fiction" },
    { label: "Free to read", href: href({ free: "1" }), key: "free" },
    { label: "Premium", href: href({ paid: "1" }), key: "paid" },
  ];
  const genreChips = [...new Set([...BROWSE_GENRES, ...(genre && !BROWSE_GENRES.includes(genre) ? [genre] : [])])]
    .filter((item) => GENRES.includes(item as (typeof GENRES)[number]) || item === genre);

  return (
    <section className={s.controls} aria-label="Search and filter stories">
      <form action="/catalog" method="get" className={s.searchForm}>
        <input type="hidden" name="sort" value={sort} />
        {type ? <input type="hidden" name="type" value={type} /> : null}
        {free ? <input type="hidden" name="free" value={free} /> : null}
        {paid ? <input type="hidden" name="paid" value={paid} /> : null}
        {genre ? <input type="hidden" name="genre" value={genre} /> : null}
        {tag ? <input type="hidden" name="tag" value={tag} /> : null}
        {unlimited ? <input type="hidden" name="unlimited" value={unlimited} /> : null}
        <div className={s.searchShell}>
          <span className={s.searchIcon}><Search size={19} strokeWidth={1.8} /></span>
          <input
            name="q"
            defaultValue={q}
            type="search"
            placeholder="Search by title, author or a story you remember…"
            aria-label="Search stories by title or author"
            className={s.searchInput}
          />
          <button type="submit" className={s.searchButton}>Search</button>
        </div>
        <div className={s.sortRow}>
          <span>Sort stories</span>
          <CatalogSort value={sort} />
        </div>
      </form>

      <p className={s.filterLabel}>Explore the library</p>
      <div className={s.chipRow}>
        {chips.map((chip) => (
          <a key={chip.key} href={chip.href} className={`${s.chip} ${active === chip.key && !genre ? s.chipActive : ""}`}>
            {chip.label}
          </a>
        ))}
      </div>

      <details className={s.genreDisclosure} open={!!genre}>
        <summary className={s.genreSummary}>
          <span>{genre ? `Browsing: ${genre}` : "Explore by genre"}</span>
          <span className={s.asideLabel}>{genre ? "Change genre" : "Open genres"}</span>
        </summary>
        <div className={s.genrePanel}>
          <a href={href({})} className={`${s.chip} ${!genre ? s.chipActive : ""}`}>All genres</a>
          {genreChips.map((item) => (
            <a key={item} href={href({ genre: item })} className={`${s.chip} ${genre === item ? s.chipActive : ""}`}>{item}</a>
          ))}
        </div>
      </details>
    </section>
  );
}

function Intro({ filtered }: { filtered: boolean }) {
  return (
    <header className={s.intro}>
      <div className={s.introCopy}>
        <span className={s.eyebrow}>{filtered ? "Your next chapter" : "The LYBRY collection"}</span>
        <h1 className={s.title}>{filtered ? <>Stories worth <em>finding.</em></> : <>Find a world<br />to <em>get lost in.</em></>}</h1>
        <p className={s.description}>
          {filtered
            ? "Narrow the shelves, follow a genre or search for the story you have in mind. Your next favourite could be one discovery away."
            : "Explore books, serial fiction, comics and interactive stories from the LYBRY community. Start with a feeling, a genre or a world you want to enter."}
        </p>
      </div>
      <aside className={s.introAside}>
        <p className={s.asideLabel}>A library without one kind of story</p>
        <p className={s.asideHeadline}>Read a chapter. Choose a path. Discover a new world.</p>
        <p className={s.asideFoot}>Browse published stories freely. Some actions and premium titles may require an account or purchase.</p>
      </aside>
    </header>
  );
}

export default async function Catalog({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; type?: string; free?: string; paid?: string; sort?: string; genre?: string; tag?: string; unlimited?: string }>;
}) {
  const { q, type, free, paid, sort, genre, tag, unlimited } = await searchParams;
  const unlimitedOnly = unlimited === "1" || unlimited === "true";
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  // Guests can browse; mature titles stay hidden unless a signed-in reader opts in.
  let showMature = false;
  if (user) {
    const profile = await supabase.from("my_profile").select("show_mature").eq("id", user.id).maybeSingle();
    showMature = profile.data?.show_mature ?? false;
  }
  const allowed = allowedRatings(showMature);

  const term = (q ?? "").trim();
  const safe = term.replace(/[,()*]/g, " ").trim();
  const typeFilter = (type ?? "").trim();
  const genreFilter = (genre ?? "").trim();
  const tagFilter = (tag ?? "").trim();
  const freeOnly = free === "1" || free === "true";
  const paidOnly = paid === "1" || paid === "true";
  const sortKey = (sort ?? "").trim();
  const filtered = !!(safe || typeFilter || genreFilter || tagFilter || freeOnly || paidOnly || sortKey || unlimitedOnly);
  const activeChip = typeFilter === "Interactive" ? "Interactive"
    : typeFilter === "Fiction" ? "Fiction"
    : typeFilter === "Non-Fiction" ? "Non-Fiction"
    : freeOnly ? "free" : paidOnly ? "paid" : "all";

  const runQuery = (withAge: boolean) => {
    let query = supabase
      .from("books")
      .select(withAge
        ? "id, title, author, price, type, is_free, age_rating, rating, category, cover_url"
        : "id, title, author, price, type, is_free, rating, category, cover_url");
    if (withAge) query = query.eq("is_published", true).in("age_rating", allowed);
    if (typeFilter) query = query.eq("type", typeFilter);
    if (genreFilter) {
      query = query.eq("category", genreFilter);
      if (typeFilter !== "Interactive") query = query.neq("type", "Interactive");
    }
    if (tagFilter) query = query.contains("tags", [tagFilter]);
    if (freeOnly) query = query.or("price.eq.0,is_free.eq.true");
    if (paidOnly) query = query.gt("price", 0);
    if (unlimitedOnly) query = query.gt("price", 0).eq("allow_unlimited", true);
    if (safe) query = query.or(`title.ilike.%${safe}%,author.ilike.%${safe}%`);
    if (sortKey === "title") query = query.order("title", { ascending: true });
    else if (sortKey === "rating") query = query.order("rating", { ascending: false });
    else if (sortKey === "price-asc") query = query.order("price", { ascending: true });
    else if (sortKey === "price-desc") query = query.order("price", { ascending: false });
    else query = query.order("id", { ascending: false });
    return query.limit(filtered ? 48 : 80);
  };

  let result = await runQuery(true);
  if (result.error) result = await runQuery(false); // age_rating may not exist on older deployments
  const books = (result.data ?? []) as unknown as CatBook[];
  const isFree = (book: CatBook) => (book.price ?? 0) <= 0 || book.is_free === true;
  const isInteractive = (book: CatBook) => (book.type || "").toLowerCase() === "interactive";

  const interactive = books.filter(isInteractive);
  const freeReads = books.filter((book) => isFree(book) && !isInteractive(book));
  const premium = books.filter((book) => !isFree(book) && !isInteractive(book));
  const heading = term ? `Results for “${term}”`
    : tagFilter ? tagFilter
    : genreFilter ? genreFilter
    : freeOnly ? "Free to read"
    : paidOnly ? "Premium reads"
    : typeFilter ? `${typeFilter} stories`
    : unlimitedOnly ? "Unlimited reads"
    : "The catalogue";

  return (
    <main className={s.page}>
      <AppNav />
      <div className={s.shell}>
        <Intro filtered={filtered} />
        <Controls
          q={term} active={activeChip} sort={sortKey} genre={genreFilter}
          type={typeFilter} free={free ?? ""} paid={paid ?? ""} tag={tagFilter} unlimited={unlimited ?? ""}
        />

        {filtered ? (
          <section className={s.content} aria-live="polite">
            <div className={s.sectionHeader}>
              <div>
                <span className={s.sectionKicker}>The results</span>
                <h2 className={s.sectionTitle}>{heading}</h2>
              </div>
            </div>
            <p className={s.resultMeta}>{books.length} {books.length === 1 ? "story" : "stories"} shown</p>
            {books.length > 0 ? (
              <div className={s.grid}>{books.map((book) => <BookMini key={book.id} book={book} />)}</div>
            ) : (
              <EmptyState
                title={term ? "No stories found just yet." : "This shelf is waiting for its first story."}
                description={term
                  ? "Try another title or author, or remove a filter to widen your search."
                  : "Try another genre or explore the full catalogue while this collection grows."}
              />
            )}
          </section>
        ) : (
          <div className={s.content}>
            {books.length === 0 ? (
              <EmptyState
                title="The shelves are getting ready."
                description="Published stories will appear here as the LYBRY library grows. Try exploring again soon."
              />
            ) : null}
            <Shelf title="Choose your own adventure" kicker="Branching paths & choices" href="/catalog?type=Interactive" books={interactive} />
            <Shelf title="Good stories, no price tag" kicker="Open reading" href="/catalog?free=1" books={freeReads} />
            <Shelf title="For the next long read" kicker="Premium collection" href="/catalog?paid=1" books={premium} />
          </div>
        )}
      </div>
    </main>
  );
}
