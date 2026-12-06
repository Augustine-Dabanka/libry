import AppNav from "@/components/AppNav";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, CalendarDays, Newspaper } from "lucide-react";
import styles from "./EditorialIndex.module.css";

export default function EditorialIndex({ kind }: { kind: "events" | "news" }) {
  const events = kind === "events";
  const Icon = events ? CalendarDays : Newspaper;
  return (
    <main className={styles.page}>
      <AppNav />
      <div className={styles.shell}>
        <Link href="/" className={styles.back}><ArrowLeft size={14} /> Back to LYBRY</Link>
        <div className={styles.masthead}><span>{events ? "THE LYBRY CALENDAR" : "THE LYBRY JOURNAL"}</span><i /></div>
        <section className={styles.hero}>
          <div className={styles.copy}>
            <span className={styles.eyebrow}><Icon size={15} /> {events ? "EVENTS & ACTIVITIES" : "NEWS & NOTES"}</span>
            <h1>{events ? <>Stories are better<br /><em>when we meet.</em></> : <>A living story<br /><em>still unfolding.</em></>}</h1>
            <p>{events ? "Discover book launches, reading circles, workshops, creator sessions and community gatherings as they are announced." : "A considered record of what is changing at LYBRY: product notes, creator features, community highlights and announcements."}</p>
          </div>
          <div className={styles.art} aria-hidden="true">
            <span className={styles.artNumber}>{events ? "01" : "02"}</span>
            <span className={styles.artRing} />
            <span className={styles.artMark}>{events ? "GATHER" : "DISCOVER"}</span>
            <span className={styles.artSub}>{events ? "IN GOOD COMPANY" : "FROM THE LYBRY DESK"}</span>
          </div>
        </section>
        <section className={styles.empty} aria-live="polite">
          <span className={styles.emptyIcon}><Icon size={22} strokeWidth={1.5} /></span>
          <p className={styles.emptyLabel}>{events ? "THE NEXT CHAPTER IS BEING PREPARED" : "A NOTE BEFORE THE NEXT CHAPTER"}</p>
          <h2>{events ? "No public events just yet." : "No journal entries have been published yet."}</h2>
          <p className={styles.emptyBody}>{events ? "When an organiser publishes an event, you’ll find its date, time zone, format, host and registration details here. We won’t show unconfirmed dates or placeholder listings." : "When LYBRY publishes an update, it will appear here with its publication date and relevant links. We don’t invent announcements or activity."}</p>
          <Link href={events ? "/communities" : "/about"} className={styles.action}>{events ? "Explore communities" : "About LYBRY"} <ArrowUpRight size={15} /></Link>
        </section>
        <div className={styles.bottom}><span>LYBRY</span><span>Stories begin here. Worlds unfold.</span><Link href="/terms">Terms &amp; policies</Link></div>
      </div>
    </main>
  );
}
