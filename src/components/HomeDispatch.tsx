import Link from "next/link";
import { ArrowUpRight, CalendarDays, Newspaper } from "lucide-react";
import styles from "./HomeDispatch.module.css";

export default function HomeDispatch() {
  return (
    <section className={styles.section} aria-label="LYBRY updates and events">
      <div className={styles.heading}><span>KEEP EXPLORING</span><span className={styles.rule} /><span>LYBRY NOTES</span></div>
      <div className={styles.grid}>
        <Link href="/events" className={styles.event}>
          <span className={styles.icon}><CalendarDays size={18} /></span>
          <span className={styles.copy}><small>GATHER WITH THE COMMUNITY</small><strong>Events &amp; activities</strong><em>See the LYBRY calendar</em></span>
          <ArrowUpRight size={17} />
        </Link>
        <Link href="/news" className={styles.news}>
          <span className={styles.icon}><Newspaper size={18} /></span>
          <span className={styles.copy}><small>FROM THE LYBRY DESK</small><strong>News &amp; journal</strong><em>Read platform notes</em></span>
          <ArrowUpRight size={17} />
        </Link>
      </div>
    </section>
  );
}
