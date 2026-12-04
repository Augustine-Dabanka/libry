"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { bookCover, bookFormat, formatPrice, type Book } from "@/lib/types";
import styles from "./StoryDiscoverySection.module.css";

function FormatLabel({ book }: { book: Book }) {
  const format = bookFormat(book.type);
  return <span>{format.label === "Novel" ? book.category || "Book" : format.label}</span>;
}

function Cover({ book, featured = false }: { book: Book; featured?: boolean }) {
  const cover = bookCover(book);

  if (!cover) {
    return (
      <div className={featured ? styles.featureFallback : styles.rowFallback} aria-label="No cover artwork available">
        <span className={styles.fallbackMark}>L.</span>
        <span className={styles.fallbackTitle}>{book.title}</span>
        <span className={styles.fallbackAuthor}>{book.author || "Author not listed"}</span>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className={featured ? styles.featureCover : styles.rowCover}
      src={cover}
      alt={`Cover of ${book.title}`}
      loading="lazy"
    />
  );
}

export default function StoryDiscoverySection({ books }: { books: Book[] }) {
  const reduceMotion = useReducedMotion();
  if (!books.length) return null;

  const [featured, ...moreBooks] = books;
  const visibleBooks = moreBooks.slice(0, 4);
  const reveal = {
    initial: reduceMotion ? false : { opacity: 0, y: 18 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.16 },
    transition: { duration: reduceMotion ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] as const },
  };

  return (
    <section className={styles.section} aria-labelledby="story-discovery-title">
      <div className={styles.sectionTopline}>
        <span>THE LYBRY LIBRARY</span>
        <span className={styles.toplineRule} aria-hidden="true" />
        <span>TAKE YOUR TIME</span>
      </div>

      <div className={styles.heading}>
        <motion.div {...reveal}>
          <p className={styles.eyebrow}>A place to begin</p>
          <h2 id="story-discovery-title">Find a story<br /><em>that stays.</em></h2>
        </motion.div>
        <motion.div className={styles.headingAside} {...reveal} transition={{ ...reveal.transition, delay: 0.08 }}>
          <p>Every book opens a different door. Start with one that catches your eye, then follow the thread.</p>
          <a href="/catalog">Explore the full library <ArrowUpRight size={15} strokeWidth={1.8} /></a>
        </motion.div>
      </div>

      <div className={styles.editorialGrid}>
        <motion.article className={styles.feature} {...reveal}>
          <a className={styles.featureLink} href={`/book/${featured.id}`} aria-label={`Read more about ${featured.title}`}>
            <div className={styles.featureArtwork}>
              <span className={styles.artworkIndex}>01 / THE COLLECTION</span>
              <div className={styles.featureCoverWrap}>
                <Cover book={featured} featured />
              </div>
              <span className={styles.artworkCaption}>A story from LYBRY</span>
            </div>
            <div className={styles.featureDetails}>
              <div className={styles.metaLine}><FormatLabel book={featured} /><span>{formatPrice(featured.price)}</span></div>
              <h3>{featured.title}</h3>
              <p className={styles.author}>By {featured.author || "Author not listed"}</p>
              <span className={styles.readLink}>Discover this story <ArrowUpRight size={16} strokeWidth={1.8} /></span>
            </div>
          </a>
        </motion.article>

        <div className={styles.moreColumn}>
          <div className={styles.moreHeading}>
            <span>02 — 05</span>
            <span>MORE TO DISCOVER</span>
          </div>
          {visibleBooks.map((book, index) => (
            <motion.article
              className={styles.storyRow}
              key={book.id}
              {...reveal}
              transition={{ ...reveal.transition, delay: reduceMotion ? 0 : index * 0.07 }}
            >
              <a href={`/book/${book.id}`} className={styles.storyRowLink}>
                <div className={styles.rowArtwork}><Cover book={book} /></div>
                <div className={styles.rowDetails}>
                  <span className={styles.rowIndex}>0{index + 2}</span>
                  <h3>{book.title}</h3>
                  <p>{book.author || "Author not listed"}</p>
                  <div className={styles.rowMeta}><FormatLabel book={book} /><span>{formatPrice(book.price)}</span></div>
                </div>
                <ArrowUpRight className={styles.rowArrow} size={17} strokeWidth={1.6} />
              </a>
            </motion.article>
          ))}
          {visibleBooks.length === 0 && (
            <p className={styles.singleNote}>More stories are waiting in the library.</p>
          )}
          <a className={styles.allStories} href="/catalog">Browse all stories <ArrowUpRight size={16} strokeWidth={1.8} /></a>
        </div>
      </div>
    </section>
  );
}
