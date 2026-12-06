"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight, BookOpen, Search, Sparkles } from "lucide-react";
import { bookCover, genCover, type Book } from "@/lib/types";

type HeroBook = Pick<Book, "id" | "title" | "author" | "cover_url" | "cover">;

export default function LandingHeroExperience({ books }: { books: HeroBook[] }) {
  const reduceMotion = useReducedMotion();
  const [featured, second, third] = books;
  const reveal = (delay: number) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduceMotion ? 0 : 0.68, delay: reduceMotion ? 0 : delay, ease: [0.22, 1, 0.36, 1] as const },
  });
  const coverFor = (book: HeroBook) => bookCover(book) || genCover(book.title, book.author);

  return (
    <section className="lybry-hero" aria-labelledby="lybry-hero-title">
      <div className="lybry-hero__masthead">
        <span>AN OPEN WORLD OF STORIES</span><span className="lybry-hero__masthead-rule" /><span>READ · MAKE · BELONG</span>
      </div>
      <div className="lybry-hero__grid">
        <div className="lybry-hero__copy">
          <motion.p className="lybry-hero__eyebrow" {...reveal(0.04)}><span className="lybry-hero__eyebrow-dot" /> A DIFFERENT KIND OF STORY SPACE</motion.p>
          <motion.h1 id="lybry-hero-title" {...reveal(0.12)}>Stories are<br /><em>meant to</em> be<br />lived in.</motion.h1>
          <motion.p className="lybry-hero__description" {...reveal(0.22)}>Read something unforgettable. Step into a comic. Choose what happens next. Or make a world someone else can get lost in.</motion.p>
          <motion.form className="lybry-hero__search" action="/search" method="get" {...reveal(0.28)}>
            <Search size={19} strokeWidth={1.8} aria-hidden="true" />
            <input name="q" type="search" placeholder="Search titles, authors, worlds…" aria-label="Search titles, authors and worlds" />
            <button type="submit">Search</button>
          </motion.form>
          <motion.div className="lybry-hero__actions" {...reveal(0.34)}>
            <a href="/catalog" className="lybry-hero__primary">Explore stories <ArrowUpRight size={17} strokeWidth={1.8} /></a>
            <a href="/creator" className="lybry-hero__secondary">Create with LYBRY <span aria-hidden="true">↗</span></a>
          </motion.div>
          <motion.div className="lybry-hero__note" {...reveal(0.42)}><span className="lybry-hero__note-mark"><BookOpen size={15} /></span><span>For curious readers and the people who create.</span><a className="lybry-hero__personalise" href="/onboarding">Personalise your discovery ↗</a></motion.div>
        </div>
        <motion.div className="lybry-hero__art" {...reveal(0.2)} aria-label="Featured stories from the LYBRY library">
          <div className="lybry-hero__art-topline"><span>01 — THE LYBRY LIBRARY</span><span>FEATURED STORIES <Sparkles size={12} /></span></div>
          <div className="lybry-hero__stage">
            <div className="lybry-hero__stage-grid" aria-hidden="true" /><div className="lybry-hero__stage-index">A WORLD<br />OF ITS OWN</div>
            {second && <motion.div className="lybry-hero__book lybry-hero__book--second" animate={reduceMotion ? undefined : { y: [0,-5,0], rotate: [7,5.5,7] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}><img src={coverFor(second)} alt="" loading="eager" decoding="async" /></motion.div>}
            {third && <motion.div className="lybry-hero__book lybry-hero__book--third" animate={reduceMotion ? undefined : { y: [0,6,0], rotate: [-9,-7.5,-9] }} transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}><img src={coverFor(third)} alt="" loading="eager" decoding="async" /></motion.div>}
            {featured && <motion.div className="lybry-hero__book lybry-hero__book--featured" animate={reduceMotion ? undefined : { y: [0,-7,0] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}><img src={coverFor(featured)} alt="" loading="eager" fetchPriority="high" decoding="async" /></motion.div>}
            <div className="lybry-hero__stage-caption"><span className="lybry-hero__caption-icon"><BookOpen size={15} /></span><span><strong>{featured?.title || "Your next favourite story"}</strong><small>{featured?.author ? `A story by ${featured.author}` : "Discover a world of new voices"}</small></span><span className="lybry-hero__caption-arrow"><ArrowUpRight size={17} /></span></div>
            <span className="lybry-hero__stage-coordinate">LYBRY / 001</span>
          </div>
          <div className="lybry-hero__art-foot"><span>BOOKS · COMICS · INTERACTIVE FICTION</span><a href="/catalog">ENTER THE LIBRARY <ArrowDown size={13} /></a></div>
        </motion.div>
      </div>
      <div className="lybry-hero__bottomline"><span>MORE THAN A PLACE TO READ</span><span className="lybry-hero__bottomline-mark">L.</span><span>A PLACE TO GET LOST IN STORIES</span></div>
    </section>
  );
}
