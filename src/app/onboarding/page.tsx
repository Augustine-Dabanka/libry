"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./onboarding.module.css";
import { saveGuestPrefs } from "@/lib/guest";

type Option = { v: string; label: string; detail?: string };
type Question = {
  key: "genre" | "format" | "goal";
  eyebrow: string;
  title: string;
  description: string;
  multi?: boolean;
  options: Option[];
};

const QUESTIONS: Question[] = [
  {
    key: "genre",
    eyebrow: "YOUR KIND OF STORY",
    title: "What worlds do you want to get lost in?",
    description: "Choose a few. We’ll use them to shape the stories you discover.",
    multi: true,
    options: [
      { v: "Romance", label: "Romance", detail: "Love, longing & connection" },
      { v: "Fantasy", label: "Fantasy", detail: "Magic, myth & other worlds" },
      { v: "Thriller", label: "Thriller", detail: "Tension, twists & danger" },
      { v: "Mystery", label: "Mystery", detail: "Secrets waiting to be solved" },
      { v: "Sci-Fi", label: "Science fiction", detail: "Tomorrow and beyond" },
      { v: "Contemporary", label: "Contemporary", detail: "Life, honestly told" },
      { v: "Horror", label: "Horror", detail: "The deliciously unsettling" },
      { v: "Adventure", label: "Adventure", detail: "Journeys worth taking" },
    ],
  },
  {
    key: "format",
    eyebrow: "HOW YOU LIKE TO READ",
    title: "How should your stories unfold?",
    description: "There’s more than one way to experience a good story.",
    options: [
      { v: "novels", label: "One chapter at a time", detail: "Novels, books and serial stories" },
      { v: "interactive", label: "Let me choose what happens", detail: "Interactive stories with branching paths" },
      { v: "comics", label: "Show me the story", detail: "Comics and visual storytelling" },
      { v: "variety", label: "A little bit of everything", detail: "I like to keep my options open" },
    ],
  },
  {
    key: "goal",
    eyebrow: "A RHYTHM OF YOUR OWN",
    title: "How much time feels right each day?",
    description: "A small reading habit can take you a long way. You can change this later.",
    options: [
      { v: "casual", label: "5 minutes", detail: "A little escape in the day" },
      { v: "regular", label: "15 minutes", detail: "Time for a chapter or two" },
      { v: "bookworm", label: "30 minutes", detail: "I’m here to stay a while" },
    ],
  },
];

function firstShelf(answers: Record<string, string>): string {
  if (answers.format === "interactive") return "/catalog?type=Interactive";
  if (answers.format === "comics") return "/comics";
  const genre = (answers.genre || "").split(",").filter(Boolean)[0];
  return genre ? `/catalog?genre=${encodeURIComponent(genre)}` : "/discover";
}

function StoryPortal() {
  return (
    <div className={styles.artwork} aria-hidden="true">
      <div className={styles.artGlow} />
      <div className={styles.portal}>
        <div className={styles.portalInner}>
          <span className={styles.portalWord}>LYBRY</span>
          <span className={styles.portalRule} />
          <span className={styles.portalCaption}>A world beyond the page</span>
        </div>
      </div>
      <span className={styles.orbitOne} />
      <span className={styles.orbitTwo} />
      <span className={styles.storyTile + " " + styles.tileOne}><i>01</i><b>The worlds we imagine</b><small>FANTASY · WONDER</small></span>
      <span className={styles.storyTile + " " + styles.tileTwo}><i>02</i><b>Closer than fiction</b><small>LOVE · LIFE</small></span>
      <span className={styles.storyTile + " " + styles.tileThree}><i>03</i><b>Choose your way</b><small>INTERACTIVE</small></span>
    </div>
  );
}

export default function OnboardingPage() {
  const [step, setStep] = useState(-1);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [genres, setGenres] = useState<string[]>([]);
  const [picked, setPicked] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const question = step >= 0 && step < QUESTIONS.length ? QUESTIONS[step] : null;
  const completed = Object.keys(answers).length;
  const progress = step < 0 ? 0 : step >= QUESTIONS.length ? 100 : Math.round(((step + 1) / QUESTIONS.length) * 100);

  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  function saveAndFinish(next: Record<string, string>) {
    saveGuestPrefs(next);
    setAnswers(next);
    setStep(QUESTIONS.length);
  }

  function choose(key: string, value: string) {
    const next = { ...answers, [key]: value };
    setPicked(value);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setPicked(null);
      if (step === QUESTIONS.length - 1) saveAndFinish(next);
      else { setAnswers(next); setStep((current) => current + 1); }
    }, 180);
  }

  function continueGenres() {
    if (!genres.length) return;
    const next = { ...answers, genre: genres.join(",") };
    setAnswers(next);
    setGenres([]);
    setStep(1);
  }

  function skip() {
    saveGuestPrefs({});
    window.location.assign("/discover");
  }

  return (
    <main className={styles.root}>
      <div className={styles.texture} aria-hidden="true" />
      <header className={styles.header}>
        <a className={styles.wordmark} href="/" aria-label="LYBRY home">LYBRY<span>.</span></a>
        <div className={styles.headerRight}>
          {step >= 0 && step < QUESTIONS.length ? (
            <div className={styles.progressWrap} aria-label={`Step ${step + 1} of ${QUESTIONS.length}`}>
              <span className={styles.progressText}>YOUR DISCOVERY</span>
              <div className={styles.progressTrack}><span style={{ width: `${progress}%` }} /></div>
              <span className={styles.progressCount}>{step + 1}<i> / 3</i></span>
            </div>
          ) : null}
          <button className={styles.skipTop} type="button" onClick={skip}>Skip for now</button>
        </div>
      </header>

      <div className={styles.layout}>
        <aside className={styles.visualPanel}>
          <StoryPortal />
          <div className={styles.visualCopy}>
            <p className={styles.kicker}>STORIES BEGIN HERE</p>
            <p className={styles.manifesto}>Stories begin here.<br /><em>Worlds unfold.</em></p>
            <p className={styles.visualNote}>A home for readers, writers and the worlds they create.</p>
          </div>
        </aside>

        <section className={styles.contentPanel} aria-live="polite">
          {step === -1 ? (
            <div className={styles.intro}>
              <p className={styles.eyebrow}>WELCOME TO LYBRY</p>
              <h1>Find the stories<br />that <em>stay with you.</em></h1>
              <p className={styles.lead}>Tell us a little about what you love. We’ll make your first visit feel more like your own.</p>
              <div className={styles.introMeta}><span>3 quick choices</span><span className={styles.metaDot} /><span>No account needed</span></div>
              <button className={styles.primaryButton} type="button" onClick={() => setStep(0)}>Personalise my discovery <span aria-hidden="true">↗</span></button>
              <button className={styles.textButton} type="button" onClick={skip}>I’d rather explore first</button>
            </div>
          ) : null}

          {question ? (
            <div className={styles.question} key={question.key}>
              <p className={styles.eyebrow}>{question.eyebrow}</p>
              <h1>{question.title}</h1>
              <p className={styles.lead}>{question.description}</p>
              <div className={question.multi ? styles.genreGrid : styles.optionList}>
                {question.options.map((option, index) => {
                  const selected = question.multi ? genres.includes(option.v) : picked === option.v;
                  return (
                    <button
                      className={`${question.multi ? styles.genreOption : styles.formatOption} ${selected ? styles.selected : ""}`}
                      key={option.v}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => question.multi
                        ? setGenres((current) => current.includes(option.v) ? current.filter((v) => v !== option.v) : [...current, option.v])
                        : choose(question.key, option.v)}
                    >
                      <span className={styles.optionIndex}>{String(index + 1).padStart(2, "0")}</span>
                      <span className={styles.optionText}><strong>{option.label}</strong>{option.detail ? <small>{option.detail}</small> : null}</span>
                      <span className={styles.optionCheck} aria-hidden="true">{selected ? "✓" : ""}</span>
                    </button>
                  );
                })}
              </div>
              {question.multi ? (
                <div className={styles.questionFooter}>
                  <span>{genres.length ? `${genres.length} selected` : "Choose at least one"}</span>
                  <button className={styles.primaryButton} type="button" disabled={!genres.length} onClick={continueGenres}>Continue <span aria-hidden="true">↗</span></button>
                </div>
              ) : <p className={styles.autoNote}>Choose one to continue</p>}
              {step > 0 ? <button className={styles.backButton} type="button" onClick={() => setStep((current) => current - 1)}>← Back</button> : null}
            </div>
          ) : null}

          {step >= QUESTIONS.length ? (
            <div className={styles.complete}>
              <div className={styles.completeMark} aria-hidden="true"><span>✦</span></div>
              <p className={styles.eyebrow}>YOUR NEXT CHAPTER</p>
              <h1>Your kind of stories<br /><em>are waiting.</em></h1>
              <p className={styles.lead}>Your discovery is ready. Start reading as a guest, or create a free account when you want to save your place across devices.</p>
              <a className={styles.primaryButton} href={firstShelf(answers)}>Explore my stories <span aria-hidden="true">↗</span></a>
              <a className={styles.textButton} href="/login?auth=signup&next=%2Fhome">Create a free account</a>
            </div>
          ) : null}
        </section>
      </div>
      <footer className={styles.footer}><span>LYBRY</span><span>Read freely. Imagine further.</span><span>© {new Date().getFullYear()} LYBRY</span></footer>
    </main>
  );
}
