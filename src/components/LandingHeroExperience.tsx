"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, BookOpen, Sparkles } from "lucide-react";
import { bookCover, genCover, type Book } from "@/lib/types";

type HeroBook = Pick<Book, "id" | "title" | "author" | "cover_url" | "cover">;

export default function LandingHeroExperience({ books }: { books: HeroBook[] }) {
  const reduceMotion = useReducedMotion();
  const featured = books.slice(0, 3);
  const reveal = (delay: number) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduceMotion ? 0 : 0.75, delay: reduceMotion ? 0 : delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section className="lybry-hero" aria-labelledby="lybry-hero-title">
      <div className="lybry-hero__grain" aria-hidden="true" />
      <div className="lybry-hero__topline">
        <span>AN OPEN WORLD OF STORIES</span>
        <span className="lybry-hero__topline-rule" />
        <span>EST. FOR THE CURIOUS</span>
      </div>

      <div className="lybry-hero__grid">
        <div className="lybry-hero__copy">
          <motion.p className="lybry-hero__eyebrow" {...reveal(0.05)}>
            <span className="lybry-hero__eyebrow-dot" /> READ BEYOND THE PAGE
          </motion.p>
          <motion.h1 id="lybry-hero-title" {...reveal(0.14)}>
            Every story<br />
            opens a <em>world.</em>
          </motion.h1>
          <motion.p className="lybry-hero__description" {...reveal(0.25)}>
            Find the stories that stay with you. Read a chapter, explore a new
            perspective, step into a comic or make a world of your own.
          </motion.p>
          <motion.div className="lybry-hero__actions" {...reveal(0.36)}>
            <a href="/catalog" className="lybry-hero__primary">
              Discover stories <ArrowUpRight size={17} strokeWidth={1.8} />
            </a>
            <a href="/creator" className="lybry-hero__text-link">
              Make something <ArrowUpRight size={15} strokeWidth={1.8} />
            </a>
          </motion.div>
          <motion.div className="lybry-hero__note" {...reveal(0.46)}>
            <span className="lybry-hero__note-mark"><BookOpen size={15} /></span>
            <span>A home for readers, artists and storytellers.</span>
          </motion.div>
        </div>

        <div className="lybry-hero__art" aria-label="A selection of stories available on LYBRY">
          <motion.div className="lybry-hero__art-label" {...reveal(0.2)}>
            <span>THE LYBRY COLLECTION</span><span>01 — 03</span>
          </motion.div>
          <motion.div className="lybry-hero__art-stage" {...reveal(0.28)}>
            <div className="lybry-hero__stage-orbit lybry-hero__stage-orbit--one" aria-hidden="true" />
            <div className="lybry-hero__stage-orbit lybry-hero__stage-orbit--two" aria-hidden="true" />
            {featured[1] ? (
              <motion.article className="lybry-hero__cover lybry-hero__cover--back" animate={reduceMotion ? undefined : { y: [0, -7, 0], rotate: [7, 5.5, 7] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}>
                <img src={bookCover(featured[1]) || genCover(featured[1].title, featured[1].author)} alt="" />
              </motion.article>
            ) : null}
            {featured[0] ? (
              <motion.article className="lybry-hero__cover lybry-hero__cover--front" animate={reduceMotion ? undefined : { y: [0, 8, 0], rotate: [-7, -5.5, -7] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}>
                <img src={bookCover(featured[0]) || genCover(featured[0].title, featured[0].author)} alt="" />
              </motion.article>
            ) : null}
            {featured[2] ? (
              <motion.article className="lybry-hero__cover lybry-hero__cover--side" animate={reduceMotion ? undefined : { y: [0, -5, 0], rotate: [11, 9, 11] }} transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}>
                <img src={bookCover(featured[2]) || genCover(featured[2].title, featured[2].author)} alt="" />
              </motion.article>
            ) : null}
            <div className="lybry-hero__glass-note">
              <span className="lybry-hero__glass-icon"><Sparkles size={14} /></span>
              <span><strong>Stories without borders</strong><small>One place. Countless ways in.</small></span>
              <ArrowDownRight size={17} />
            </div>
          </motion.div>
          <div className="lybry-hero__art-foot">
            <span>BOOKS · COMICS · INTERACTIVE WORLDS</span>
            <span>SCROLL TO EXPLORE ↓</span>
          </div>
        </div>
      </div>
    </section>
  );
}
