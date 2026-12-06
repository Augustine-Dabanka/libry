import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import LandingHeroExperience from "@/components/LandingHeroExperience";
import CommunityCover from "@/components/CommunityCover";
import StoryDiscoverySection from "@/components/StoryDiscoverySection";
import LandingDispatch from "@/components/LandingDispatch";
import LandingNavigation from "@/components/LandingNavigation";
import BrandMark from "@/components/BrandMark";
import { allowedRatings } from "@/lib/content";
import { bookCover, genCover, type Book } from "@/lib/types";
import s from "./landing.module.css";
import "./landing-redesign.css";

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

  const featureStories = shelf.slice(0, 3);
  const leadStory = featureStories[0];
  const leadCover = leadStory ? bookCover(leadStory) || genCover(leadStory.title, leadStory.author) : null;

  return (
    <main className={s.page}>
      <div className={s.announcement}>
        <span>READ PUBLISHED STORIES WITHOUT AN ACCOUNT</span>
        <span className={s.announcementDivider} />
        <span>Discover stories · Create worlds · Find your people</span>
      </div>

      <LandingNavigation />

      <LandingHeroExperience books={shelf.slice(0, 3)} />

      <section className={s.openReading} aria-label="Latest from LYBRY">
        <div className={s.openReadingInner}>
          <span className={s.openReadingMark} aria-hidden="true">01</span>
          <p><strong>A world of stories, open to everyone.</strong><span>Start reading published stories as a guest. Join when you want to publish, follow creators or take part in a community.</span></p>
          <a href="/catalog">Explore the library <span aria-hidden="true">↗</span></a>
        </div>
      </section>

      <section className={s.aboutSplit} aria-labelledby="about-lybry-title">
        <div className={s.aboutVisual}>
          {leadCover ? <img src={leadCover} alt={leadStory ? `Cover of ${leadStory.title}` : "Featured LYBRY story"} loading="lazy" decoding="async" /> : <div className={s.aboutVisualFallback}><BrandMark size={74} /><span>STORIES BEGIN HERE</span></div>}
          <span className={s.aboutVisualIndex}>LYBRY / THE OPEN STORY WORLD</span>
        </div>
        <div className={s.aboutCopy}>
          <p className={s.kicker}>More than a place to read</p>
          <h2 id="about-lybry-title">A home for stories<br /><em>and the people behind them.</em></h2>
          <p>LYBRY brings readers and creators into one living storytelling space. Discover books and serials, explore comics, make choices inside interactive fiction, and find communities built around the worlds you love.</p>
          <a href="/about" className={s.aboutLink}>Discover what makes LYBRY different <span aria-hidden="true">↗</span></a>
        </div>
      </section>

      <section className={s.pathwaysSection} aria-labelledby="pathways-title">
        <div className={s.pathwaysHeading}>
          <div><p className={s.kicker}>Choose your way in</p><h2 id="pathways-title">Every story has<br /><em>a different doorway.</em></h2></div>
          <p>Follow a favourite author, turn the page, or step inside a world where your choices matter.</p>
        </div>
        <div className={s.pathwaysGrid}>
          <a href="/catalog" className={s.pathwayCard}><span className={s.pathwayNumber}>01</span><span className={s.pathwayLabel}>READ</span><h3>Books &amp; serials</h3><p>Find new voices, long-running series and the next story you can't put down.</p><span className={s.pathwayArrow}>↗</span></a>
          <a href="/comics" className={s.pathwayCard}><span className={s.pathwayNumber}>02</span><span className={s.pathwayLabel}>SEE</span><h3>Comics</h3><p>Explore visual storytelling through illustrated worlds and sequential art.</p><span className={s.pathwayArrow}>↗</span></a>
          <a href="/catalog?type=Interactive" className={s.pathwayCard}><span className={s.pathwayNumber}>03</span><span className={s.pathwayLabel}>CHOOSE</span><h3>Interactive fiction</h3><p>Make decisions, uncover paths and experience stories from within.</p><span className={s.pathwayArrow}>↗</span></a>
        </div>
      </section>

      <section className={s.editorialSplit} aria-labelledby="editorial-title">
        <div className={s.editorialLabel}><span>THE LYBRY BELIEF</span><span>02 / 04</span></div>
        <div className={s.editorialQuote}>
          <p className={s.kicker}>For readers. For makers. For the curious.</p>
          <h2 id="editorial-title">The best stories don't end at the last page.</h2>
        </div>
        <div className={s.editorialBody}>
          <p>They become conversations. They inspire new work. They bring people together around characters, ideas and imagined places. LYBRY is being built to make room for all of that.</p>
          <a href="/communities">Find your story community <span aria-hidden="true">↗</span></a>
        </div>
      </section>

      <section className={s.featuresSection} aria-labelledby="features-title">
        <div className={s.featuresHeading}>
          <p className={s.kicker}>One platform, more ways to create</p>
          <h2 id="features-title">A story world that<br /><em>keeps opening up.</em></h2>
        </div>
        <div className={s.featuresGrid}>
          <a href="/catalog" className={s.featureCard}><span>01</span><div><small>DISCOVER</small><h3>Find your next favourite</h3><p>Browse stories by genre, format and the voices you want to follow.</p></div><b>↗</b></a>
          <a href="/creator" className={s.featureCard}><span>02</span><div><small>CREATE</small><h3>Bring an idea to life</h3><p>Write, publish and develop the worlds only you can imagine.</p></div><b>↗</b></a>
          <a href="/communities" className={s.featureCard}><span>03</span><div><small>CONNECT</small><h3>Gather around a story</h3><p>Join reader and creator spaces built around shared interests.</p></div><b>↗</b></a>
          <a href="/catalog?type=Interactive" className={s.featureCard}><span>04</span><div><small>EXPERIENCE</small><h3>Go beyond the page</h3><p>Explore comics and interactive stories with new ways to take part.</p></div><b>↗</b></a>
        </div>
      </section>

      <StoryDiscoverySection books={shelf} />

      <LandingDispatch />

      {communities.length > 0 && (
        <section className={s.communitySection}>
          <div className={s.sectionHead}>
            <div><p className={s.kicker}>Stories bring us together</p><h2>Find your people.</h2></div>
            <a href="/communities" className={s.textLink}>Explore communities <span aria-hidden="true">↗</span></a>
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
          <p>Stories begin here. Worlds unfold.</p>
          <a href="/onboarding" className={s.footerCta}>Find your next world ↗</a>
        </div>
        <div className={s.footerColumns}>
          <div><strong>EXPLORE</strong><a href="/catalog">Books &amp; stories</a><a href="/comics">Comics</a><a href="/catalog?type=Interactive">Interactive fiction</a></div>
          <div><strong>CREATE</strong><a href="/creator">Creator studio</a><a href="/onboarding">Start creating</a></div>
          <div><strong>COMMUNITY</strong><a href="/communities">Discover communities</a><a href="/events">Events &amp; activities</a></div>
          <div><strong>LYBRY</strong><a href="/news">News &amp; journal</a><a href="/about">About</a><a href="/terms">Terms</a><a href="/privacy">Privacy</a></div>
        </div>
        <div className={s.footerBottom}>
          <span>© {new Date().getFullYear()} LYBRY</span>
          <span>Stories begin here. Worlds unfold.</span>
        </div>
      </footer>
    </main>
  );
}
