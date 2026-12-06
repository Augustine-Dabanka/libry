import Link from "next/link";
import { ArrowUpRight, CalendarDays, Newspaper } from "lucide-react";
import styles from "./LandingDispatch.module.css";

export default function LandingDispatch() {
  return (
    <section className={styles.section} aria-label="What's happening at LYBRY">
      <div className={styles.topline}><span>BEYOND THE PAGE</span><span className={styles.rule} /><span>THE LYBRY JOURNAL</span></div>
      <div className={styles.grid}>
        <article className={styles.event}>
          <div className={styles.icon}><CalendarDays size={20} strokeWidth={1.6} /></div>
          <p className={styles.kicker}>GATHER AROUND A STORY</p>
          <h2>Make room for<br /><em>something happening.</em></h2>
          <p className={styles.body}>Book launches, reading circles, workshops and creator gatherings belong here. Public listings will appear when they are published and confirmed.</p>
          <Link href="/events" className={styles.link}>Explore LYBRY events <ArrowUpRight size={16} /></Link>
          <span className={styles.index}>01 / EVENTS &amp; ACTIVITIES</span>
        </article>
        <article className={styles.news}>
          <div className={styles.icon}><Newspaper size={20} strokeWidth={1.6} /></div>
          <p className={styles.kicker}>NOTES FROM OUR WORLD</p>
          <h2>What’s new<br /><em>at LYBRY.</em></h2>
          <p className={styles.body}>Product updates, creator stories and editorial notes will live in one place. We only show updates that have actually been published.</p>
          <Link href="/news" className={styles.link}>Read the LYBRY journal <ArrowUpRight size={16} /></Link>
          <span className={styles.index}>02 / NEWS &amp; JOURNAL</span>
        </article>
      </div>
    </section>
  );
}
