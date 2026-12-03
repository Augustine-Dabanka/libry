import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import StoryChoiceDemo from "@/components/StoryChoiceDemo";
import CommunityCover from "@/components/CommunityCover";
import MovingShelf from "@/components/MovingShelf";
import LandingThemeToggle from "@/components/LandingThemeToggle";
import BrandMark from "@/components/BrandMark";
import { allowedRatings } from "@/lib/content";
import { type Book } from "@/lib/types";
import s from "./landing.module.css";

type Comm = {
  id: number;
  slug: string;
  name: string;
  description: string | null;
  emoji: string | null;
  cover_url: string | null;
  member_count: number;
};

export default async function Landing() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (user) redirect("/home");

  let shelf: Book[] = [];
  const { data: books } = await supabase
    .from("books")
    .select("id, title, author, price, type, is_free, age_rating, rating, category, cover_url")
    .eq("is_published", true)
    .in("age_rating", allowedRatings(false))
    .or("price.is.null,price.lte.0")
    .order("rating", { ascending: false })
    .limit(12);
  if (books) shelf = books as Book[];

  let communities: Comm[] = [];
  const { data: communityRows } = await supabase
    .from("communities")
    .select("id, slug, name, description, emoji, cover_url, member_count, is_official")
    .order("is_official", { ascending: false })
    .order("member_count", { ascending: false })
    .limit(3);
  if (communityRows) communities = communityRows as Comm[];

  return (
    <main className={s.page}>
      <div className={s.announcement}>
        <span>THE WORLD OF STORIES</span>
        <span className={s.announcementDivider} />
        <span>Read. Create. Belong.</span>
      </div>

      <nav className={s.nav} aria-label="Main navigation">
        <div className={s.navInner}>
          <a href="/" aria-label="LYBRY home" className={s.brand}><BrandMark /></a>
          <div className={s.navLinks}>
            <a href="/catalog">Explore</a>
            <a href="/comics">Comics</a>
            <a href="/communities">Communities</a>
            <a href="/creator">Creator studio</a>
          </div>
          <div className={s.navActions}>
            <LandingThemeToggle />
            <a href="/login" className={s.login}>Log in</a>
            <a href="/onboarding" className={s.navCta}>Join LYBRY <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </nav>

      <section className={s.hero}>
        <div className={s.heroGlow} aria-hidden="true" />
        <div className={s.heroInner}>
          <div className={s.heroCopy}>
            <p className={s.kicker}><span /> A universe made of stories</p>
            <h1>Get lost in a story.<br /><em>Find your world.</em></h1>
            <p className={s.heroText}>
              Discover books, comics and interactive worlds. Follow the voices
              you love, share what moves you, or create something of your own.
            </p>
            <div className={s.heroActions}>
              <a href="/catalog" className={s.primaryButton}>Explore stories <span aria-hidden="true">↗</span></a>
              <a href="/onboarding" className={s.secondaryButton}>Create your account</a>
            </div>
            <p className={s.heroFootnote}>A home for readers, storytellers and curious minds.</p>
          </div>
          <div className={s.heroExperience}>
            <div className={s.experienceLabel}>A story can take you anywhere</div>
            <StoryChoiceDemo />
            <div className={s.experienceCaption}><span>01</span> Your choices shape the journey</div>
          </div>
        </div>
        <div className={s.heroBottom}>
          <span>BOOKS</span><i /> <span>COMICS</span><i /> <span>INTERACTIVE WORLDS</span><i /> <span>COMMUNITY</span>
        </div>
      </section>

      {shelf.length > 0 && (
        <section className={s.shelfSection}>
          <div className={s.sectionHead}>
            <div><p className={s.kicker}>A good place to begin</p><h2>Stories waiting to be found.</h2></div>
            <a href="/catalog" className={s.textLink}>Explore the library <span aria-hidden="true">↗</span></a>
          </div>
          <MovingShelf books={shelf} />
        </section>
      )}

      <section className={s.worldsSection}>
        <div className={s.worldsIntro}>
          <p className={s.kicker}>One home. Many ways in.</p>
          <h2>Follow the story<br /><em>wherever it leads.</em></h2>
          <p>Some stories are read. Some are explored. Some are made together. Find the format that feels like yours.</p>
        </div>
        <div className={s.worldList}>
          <a href="/catalog" className={s.worldCard}>
            <span className={s.worldNumber}>01 / READ</span>
            <span className={s.worldTitle}>Books &amp; serials</span>
            <span className={s.worldDescription}>Find your next favourite voice, one chapter at a time.</span>
            <span className={s.worldArrow}>↗</span>
          </a>
          <a href="/comics" className={s.worldCard}>
            <span className={s.worldNumber}>02 / SEE</span>
            <span className={s.worldTitle}>Comics</span>
            <span className={s.worldDescription}>Visual storytelling, frame by frame.</span>
            <span className={s.worldArrow}>↗</span>
          </a>
          <a href="/catalog?type=Interactive" className={s.worldCard}>
            <span className={s.worldNumber}>03 / CHOOSE</span>
            <span className={s.worldTitle}>Interactive stories</span>
            <span className={s.worldDescription}>Step inside a story and decide what happens next.</span>
            <span className={s.worldArrow}>↗</span>
          </a>
          <a href="/communities" className={s.worldCard}>
            <span className={s.worldNumber}>04 / CONNECT</span>
            <span className={s.worldTitle}>Communities</span>
            <span className={s.worldDescription}>Meet readers and creators who love what you love.</span>
            <span className={s.worldArrow}>↗</span>
          </a>
        </div>
      </section>

      {communities.length > 0 && (
        <section className={s.communitySection}>
          <div className={s.sectionHead}>
            <div><p className={s.kicker}>Stories bring us together</p><h2>Find your people.</h2></div>
            <a href="/communities" className={s.textLink}>All communities <span aria-hidden="true">↗</span></a>
          </div>
          <div className={s.communityGrid}>
            {communities.map((community, index) => (
              <a key={community.id} href={`/c/${community.slug}`} className={s.communityCard}>
                <div className={s.communityArt}><CommunityCover name={community.name} emoji={community.emoji} coverUrl={community.cover_url} /><span>0{index + 1}</span></div>
                <div className={s.communityInfo}>
                  <h3>{community.name}</h3>
                  {community.description && <p>{community.description}</p>}
                  <span>{community.member_count >= 25 ? `${community.member_count.toLocaleString()} members` : "A place to start something"}</span>
                </div>
              </a>
            ))}
          </div>
        </section>
      )}

      <section className={s.creatorSection}>
        <div className={s.creatorMark}>L<span>.</span></div>
        <div className={s.creatorCopy}>
          <p className={s.kicker}>For the ones who make stories</p>
          <h2>Your story deserves<br /><em>room to grow.</em></h2>
          <p>Build a world, shape a chapter, draw a page or experiment with a new path. LYBRY gives creators a place to make and share their work.</p>
          <a href="/creator" className={s.primaryButton}>Enter the creator studio <span aria-hidden="true">↗</span></a>
        </div>
        <div className={s.creatorAside}>
          <span>WRITE</span><b>→</b><span>MAKE</span><b>→</b><span>SHARE</span>
          <p>Start with an idea.<br />See where it takes you.</p>
        </div>
      </section>

      <footer className={s.footer}>
        <div className={s.footerTop}>
          <a href="/" aria-label="LYBRY home"><BrandMark /></a>
          <p>Stories worth lingering in.</p>
          <a href="/onboarding" className={s.footerCta}>Find your next world ↗</a>
        </div>
        <div className={s.footerBottom}>
          <span>© {new Date().getFullYear()} LYBRY</span>
          <div><a href="/catalog">Explore</a><a href="/creator">Create</a><a href="/communities">Communities</a><a href="/terms">Terms</a><a href="/privacy">Privacy</a></div>
        </div>
      </footer>
    </main>
  );
}
