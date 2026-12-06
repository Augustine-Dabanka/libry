"use client";

import { useMemo, useState } from "react";
import styles from "./onboarding.module.css";
import { saveGuestPrefs } from "@/lib/guest";

type Option = { v: string; label: string; detail?: string };
type Question = {
  key: string;
  eyebrow: string;
  title: string;
  description: string;
  multi?: boolean;
  options: Option[];
};

const QUESTIONS: Question[] = [
  {
    key: "interface_language", eyebrow: "MAKE LYBRY YOURS", title: "Which language should LYBRY speak?",
    description: "Choose the language you want to use around the platform. You can change it at any time.",
    options: [
      { v: "English", label: "English" }, { v: "French", label: "Français · French" },
      { v: "Portuguese", label: "Português · Portuguese" }, { v: "Spanish", label: "Español · Spanish" },
      { v: "Arabic", label: "العربية · Arabic" }, { v: "German", label: "Deutsch · German" },
      { v: "Swahili", label: "Kiswahili · Swahili" }, { v: "Twi", label: "Twi" },
      { v: "Ga", label: "Ga" }, { v: "Ewe", label: "Ewe" }, { v: "Hausa", label: "Hausa" },
      { v: "Other", label: "Another language", detail: "More languages can be added as LYBRY grows" },
    ],
  },
  {
    key: "reading_languages", eyebrow: "YOUR READING WORLD", title: "Which languages do you enjoy reading?",
    description: "Pick every language you are comfortable reading. This helps shape your recommendations.",
    multi: true,
    options: [
      { v: "English", label: "English" }, { v: "French", label: "French" }, { v: "Twi", label: "Twi" },
      { v: "Ga", label: "Ga" }, { v: "Ewe", label: "Ewe" }, { v: "Hausa", label: "Hausa" },
      { v: "Swahili", label: "Swahili" }, { v: "Arabic", label: "Arabic" }, { v: "Portuguese", label: "Portuguese" },
      { v: "Spanish", label: "Spanish" }, { v: "German", label: "German" }, { v: "Other", label: "Other" },
    ],
  },
  {
    key: "genre", eyebrow: "YOUR KIND OF STORY", title: "What worlds do you want to get lost in?",
    description: "Choose as many as you like. We will use them to shape the stories you discover.",
    multi: true,
    options: [
      { v: "Fantasy", label: "Fantasy", detail: "Magic, myth and other worlds" },
      { v: "Romance", label: "Romance", detail: "Love, longing and connection" },
      { v: "Mystery", label: "Mystery", detail: "Secrets waiting to be solved" },
      { v: "Thriller", label: "Thriller", detail: "Tension, twists and danger" },
      { v: "Science fiction", label: "Science fiction", detail: "Tomorrow and beyond" },
      { v: "Adventure", label: "Adventure", detail: "Journeys worth taking" },
      { v: "Horror", label: "Horror", detail: "The deliciously unsettling" },
      { v: "Drama", label: "Drama" }, { v: "Comedy", label: "Comedy" },
      { v: "Historical fiction", label: "Historical fiction" }, { v: "Poetry", label: "Poetry" },
      { v: "African literature", label: "African literature" }, { v: "Folklore", label: "Folklore and mythology" },
      { v: "Biography", label: "Biography and memoir" }, { v: "Personal development", label: "Personal development" },
    ],
  },
  {
    key: "format", eyebrow: "HOW YOU LIKE TO READ", title: "How should your stories unfold?",
    description: "LYBRY brings different forms of storytelling together. Choose the ones you want to explore.",
    options: [
      { v: "novels", label: "Books and serial stories", detail: "One chapter at a time or all at once" },
      { v: "interactive", label: "Interactive fiction", detail: "Let me choose what happens next" },
      { v: "comics", label: "Comics and graphic novels", detail: "Stories told through art" },
      { v: "variety", label: "A little bit of everything", detail: "I like to keep my options open" },
    ],
  },
  {
    key: "reading_time", eyebrow: "A RHYTHM OF YOUR OWN", title: "How much time feels right for reading?",
    description: "There is no ideal reading schedule. Choose what fits your life today.",
    options: [
      { v: "5 minutes", label: "A quick five minutes", detail: "A little escape in the day" },
      { v: "10–15 minutes", label: "Ten to fifteen minutes", detail: "Time for a chapter or two" },
      { v: "20–30 minutes", label: "Twenty to thirty minutes", detail: "I like to settle into a story" },
      { v: "45+ minutes", label: "Forty-five minutes or more", detail: "I can stay in a world for a while" },
      { v: "whenever", label: "Whenever I find something good", detail: "No fixed routine" },
    ],
  },
  {
    key: "story_style", eyebrow: "THE FEEL OF A STORY", title: "What keeps you turning the page?",
    description: "Choose the qualities that make a story memorable to you.",
    multi: true,
    options: [
      { v: "fast-paced", label: "Fast-paced and exciting" }, { v: "slow-burn", label: "Slow-burn and detailed" },
      { v: "character-driven", label: "Emotional and character-driven" }, { v: "plot-twists", label: "Surprising twists" },
      { v: "world-building", label: "Deep world-building" }, { v: "realistic", label: "Realistic and relatable" },
      { v: "thought-provoking", label: "Thought-provoking themes" }, { v: "experimental", label: "Unusual and experimental" },
    ],
  },
  {
    key: "reading_intensity", eyebrow: "YOUR READING PACE", title: "What kind of reading experience are you looking for?",
    description: "This is about the experience you enjoy, not a judgement of your ability.",
    options: [
      { v: "casual", label: "Casual", detail: "Light, relaxing stories and short sessions" },
      { v: "regular", label: "Regular", detail: "A balanced mix of entertainment and depth" },
      { v: "focused", label: "Focused", detail: "Longer sessions and more layered stories" },
      { v: "challenging", label: "Challenging", detail: "Complex ideas, themes and literary detail" },
      { v: "varied", label: "A mix, depending on my mood", detail: "Let the story decide" },
    ],
  },
];

type AssessmentItem = { passage: string; prompt: string; options: string[]; answer: number; why: string };
const ASSESSMENT: Record<number, AssessmentItem> = {
  1: { passage: "Kojo opened the window. A cool breeze moved the curtain, and he smiled.", prompt: "What most likely made Kojo smile?", options: ["The cool breeze", "The curtain was missing", "It began to rain", "Someone called him"], answer: 0, why: "The breeze is the positive change described immediately before he smiles." },
  2: { passage: "Mina packed an umbrella although the morning sky was clear. The weather report had warned of rain later in the day.", prompt: "Why did Mina pack an umbrella?", options: ["She expected sunshine", "She had checked the forecast", "She wanted to give it away", "She had lost her coat"], answer: 1, why: "She acted on the forecast, not only on what the sky looked like at that moment." },
  3: { passage: "The market was loud, crowded and bright. Yet Ama found the familiar rhythm of bargaining strangely comforting.", prompt: "What does 'strangely comforting' suggest about Ama?", options: ["She dislikes every market", "The noise makes her anxious", "Something usually considered chaotic feels reassuring to her", "She cannot hear the sellers"], answer: 2, why: "The contrast shows that the familiar activity gives Ama comfort despite the busy setting." },
  4: { passage: "The town celebrated the new bridge as a symbol of progress. For the families on the riverbank, however, progress had arrived with the loss of the homes they had occupied for generations.", prompt: "Which tension is central to the passage?", options: ["Old and new forms of transport", "Public development and the cost borne by some residents", "A disagreement about bridge design", "The difference between town and country"], answer: 1, why: "The passage contrasts a public benefit with the displacement experienced by particular families." },
  5: { passage: "Nadia's account was precise about dates and figures but silent about the people affected. Its accuracy was not in question; its completeness was.", prompt: "What is the author's main criticism?", options: ["The figures were fabricated", "The dates were irrelevant", "Factual precision alone can omit essential human context", "The account was too emotional"], answer: 2, why: "The distinction is between accuracy and completeness: the facts may be correct while the human perspective is missing." },
  6: { passage: "A city may preserve its oldest buildings as evidence of continuity, yet preservation can turn living neighbourhoods into exhibits if residents are excluded from deciding what remains and why.", prompt: "Which interpretation best captures the passage's argument?", options: ["All historic buildings should be demolished", "Preservation is valuable only when it remains accountable to the people who inhabit a place", "Tourism always harms communities", "Modern buildings have no cultural value"], answer: 1, why: "The passage does not reject preservation; it argues that residents must have a voice in how it happens." },
  7: { passage: "When a map is mistaken for the territory, its omissions become invisible: the traveller begins to believe that what cannot be represented does not exist.", prompt: "What does the metaphor imply?", options: ["Maps are always inaccurate", "Representation can be mistaken for reality, hiding what it leaves out", "Travellers should avoid maps", "A territory is easier to understand than a map"], answer: 1, why: "The metaphor warns against treating a representation as complete reality." },
  8: { passage: "The archive did not merely remember the past; by choosing what to catalogue, name and repeat, it helped determine which past could be remembered at all.", prompt: "Which idea is most strongly implied?", options: ["Archives are neutral containers", "Memory is entirely individual", "Systems of record-keeping can shape collective memory and power", "The past cannot be studied"], answer: 2, why: "The passage treats selection and repetition as forces that shape what a community remembers." },
};

const LEVELS = ["Not assessed", "Beginner", "Elementary", "Intermediate", "Upper intermediate", "Advanced", "Advanced", "Expert", "Expert"];
const DEPTHS = [
  { value: "light", label: "Light · 3 questions", detail: "A quick check-in, about 2 minutes", count: 3 },
  { value: "standard", label: "Standard · 5 questions", detail: "A balanced check, about 4 minutes", count: 5 },
  { value: "deep", label: "Deep · 8 questions", detail: "A more demanding challenge, about 6–8 minutes", count: 8 },
];

function firstShelf(prefs: Record<string, string>) {
  if (prefs.format === "interactive") return "/catalog?type=Interactive";
  if (prefs.format === "comics") return "/comics";
  const genre = (prefs.genre || "").split(",")[0];
  return genre ? "/catalog?genre=" + encodeURIComponent(genre) : "/catalog";
}

function StoryPortal() {
  return (
    <div className={styles.artwork} aria-hidden="true">
      <div className={styles.artGlow} />
      <div className={styles.portal}><div className={styles.portalInner}>
        <span className={styles.portalWord}>LYBRY</span><span className={styles.portalRule} />
        <span className={styles.portalCaption}>A world beyond the page</span>
      </div></div>
      <span className={styles.orbitOne} /><span className={styles.orbitTwo} />
      <span className={styles.storyTile + " " + styles.tileOne}><i>01</i><b>The worlds we imagine</b><small>FANTASY · WONDER</small></span>
      <span className={styles.storyTile + " " + styles.tileTwo}><i>02</i><b>Closer than fiction</b><small>LOVE · LIFE</small></span>
      <span className={styles.storyTile + " " + styles.tileThree}><i>03</i><b>Choose your way</b><small>INTERACTIVE</small></span>
    </div>
  );
}

export default function OnboardingPage() {
  const [stage, setStage] = useState<"intro" | "preferences" | "assessment-choice" | "assessment" | "result">("intro");
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selections, setSelections] = useState<Record<string, string[]>>({});
  const [assessmentDepth, setAssessmentDepth] = useState("standard");
  const [assessmentLevel, setAssessmentLevel] = useState(3);
  const [assessmentIndex, setAssessmentIndex] = useState(0);
  const [assessmentScore, setAssessmentScore] = useState(0);
  const [assessmentChoice, setAssessmentChoice] = useState("take");
  const [assessmentResult, setAssessmentResult] = useState("Not assessed");
  const [selectedAssessmentAnswer, setSelectedAssessmentAnswer] = useState<number | null>(null);
  const [savedPrefs, setSavedPrefs] = useState<Record<string, string>>({});

  const question = QUESTIONS[questionIndex];
  const selected = selections[question?.key] || [];
  const assessmentItem = ASSESSMENT[assessmentLevel];
  const assessmentCount = DEPTHS.find((d) => d.value === assessmentDepth)?.count || 5;
  const progress = stage === "preferences" ? Math.round(((questionIndex + 1) / QUESTIONS.length) * 100) : stage === "assessment" ? Math.round(((assessmentIndex + 1) / assessmentCount) * 100) : 0;

  const prefs = useMemo(() => Object.fromEntries(Object.entries(selections).map(([key, values]) => [key, values.join(",")])), [selections]);

  function choose(value: string) {
    if (question.multi) {
      setSelections((current) => {
        const existing = current[question.key] || [];
        return { ...current, [question.key]: existing.includes(value) ? existing.filter((v) => v !== value) : [...existing, value] };
      });
    } else {
      setSelections((current) => ({ ...current, [question.key]: [value] }));
    }
  }

  function nextPreference() {
    if (!selected.length) return;
    if (questionIndex < QUESTIONS.length - 1) setQuestionIndex((n) => n + 1);
    else setStage("assessment-choice");
  }

  function backPreference() {
    if (questionIndex > 0) setQuestionIndex((n) => n - 1);
    else setStage("intro");
  }

  function finishWithoutAssessment() {
    const next = { ...prefs, assessment_intensity: "skipped", reading_level: "Not assessed" };
    saveGuestPrefs(next);
    setSavedPrefs(next);
    setAssessmentResult("Not assessed");
    setStage("result");
  }

  function startAssessment() {
    setAssessmentLevel(3);
    setAssessmentIndex(0);
    setAssessmentScore(0);
    setSelectedAssessmentAnswer(null);
    setStage("assessment");
  }

  function answerAssessment() {
    if (selectedAssessmentAnswer === null) return;
    const correct = selectedAssessmentAnswer === assessmentItem.answer;
    const nextScore = assessmentScore + (correct ? 1 : 0);
    const nextLevel = Math.max(1, Math.min(8, assessmentLevel + (correct ? 1 : -1)));
    setAssessmentScore(nextScore);
    if (assessmentIndex + 1 >= assessmentCount) {
      const level = LEVELS[nextLevel];
      const next = { ...prefs, assessment_intensity: assessmentDepth, assessment_score: nextScore + "/" + assessmentCount, reading_level: level };
      saveGuestPrefs(next);
      setSavedPrefs(next);
      setAssessmentResult(level);
      setStage("result");
    } else {
      setAssessmentLevel(nextLevel);
      setAssessmentIndex((n) => n + 1);
      setSelectedAssessmentAnswer(null);
    }
  }

  function skipAssessment() {
    const next = { ...prefs, assessment_intensity: "skipped", reading_level: "Not assessed" };
    saveGuestPrefs(next);
    setSavedPrefs(next);
    setAssessmentResult("Not assessed");
    setStage("result");
  }

  function explore() {
    window.location.assign(firstShelf(savedPrefs));
  }

  return (
    <main className={styles.root}>
      <div className={styles.texture} aria-hidden="true" />
      <header className={styles.header}>
        <a className={styles.wordmark} href="/" aria-label="LYBRY home">LYBRY<span>.</span></a>
        <div className={styles.headerRight}>
          {stage === "preferences" ? <div className={styles.progressWrap} aria-label={"Preference " + (questionIndex + 1) + " of " + QUESTIONS.length}>
            <span className={styles.progressText}>YOUR DISCOVERY</span>
            <div className={styles.progressTrack}><span style={{ width: progress + "%" }} /></div>
            <span className={styles.progressCount}>{questionIndex + 1}<i> / {QUESTIONS.length}</i></span>
          </div> : null}
          {stage === "assessment" ? <div className={styles.progressWrap} aria-label={"Assessment question " + (assessmentIndex + 1) + " of " + assessmentCount}>
            <span className={styles.progressText}>READING CHECK</span>
            <div className={styles.progressTrack}><span style={{ width: progress + "%" }} /></div>
            <span className={styles.progressCount}>{assessmentIndex + 1}<i> / {assessmentCount}</i></span>
          </div> : null}
          <a className={styles.skipTop} href="/discover">Explore first</a>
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
          {stage === "intro" ? <div className={styles.intro}>
            <p className={styles.eyebrow}>WELCOME TO LYBRY</p>
            <h1>Find the stories<br />that <em>stay with you.</em></h1>
            <p className={styles.lead}>Tell us a little about what you love. We will shape your first visit around the stories and experiences you enjoy.</p>
            <div className={styles.introMeta}><span>About 3 minutes</span><span className={styles.metaDot} /><span>No account needed</span></div>
            <button className={styles.primaryButton} type="button" onClick={() => setStage("preferences")}>Personalise my discovery <span aria-hidden="true">↗</span></button>
            <a className={styles.textButton} href="/catalog">Read a preview first</a>
          </div> : null}

          {stage === "preferences" && question ? <div className={styles.question} key={question.key}>
            <p className={styles.eyebrow}>{question.eyebrow}</p>
            <h1>{question.title}</h1>
            <p className={styles.lead}>{question.description}</p>
            <div className={question.multi ? styles.genreGrid : styles.optionList}>
              {question.options.map((option, index) => {
                const isSelected = selected.includes(option.v);
                return <button className={(question.multi ? styles.genreOption : styles.formatOption) + (isSelected ? " " + styles.selected : "")}
                  key={option.v} type="button" aria-pressed={isSelected} onClick={() => choose(option.v)}>
                  <span className={styles.optionIndex}>{String(index + 1).padStart(2, "0")}</span>
                  <span className={styles.optionText}><strong>{option.label}</strong>{option.detail ? <small>{option.detail}</small> : null}</span>
                  <span className={styles.optionCheck} aria-hidden="true">{isSelected ? "✓" : ""}</span>
                </button>;
              })}
            </div>
            <div className={styles.questionFooter}>
              <span>{question.multi ? (selected.length ? selected.length + " selected" : "Choose all that interest you") : "Choose one to continue"}</span>
              <button className={styles.primaryButton} type="button" disabled={!selected.length} onClick={nextPreference}>Continue <span aria-hidden="true">↗</span></button>
            </div>
            <button className={styles.backButton} type="button" onClick={backPreference}>← Back</button>
          </div> : null}

          {stage === "assessment-choice" ? <div className={styles.question}>
            <p className={styles.eyebrow}>OPTIONAL READING CHECK</p>
            <h1>How far would you like to take it?</h1>
            <p className={styles.lead}>This short, adaptive check looks at comprehension and interpretation. Questions adjust to your answers. It is not an intelligence test and never blocks access to stories.</p>
            <div className={styles.optionList}>
              {DEPTHS.map((depth) => <button key={depth.value} type="button" aria-pressed={assessmentDepth === depth.value}
                className={styles.formatOption + (assessmentDepth === depth.value ? " " + styles.selected : "")}
                onClick={() => setAssessmentDepth(depth.value)}>
                <span className={styles.optionIndex}>✦</span><span className={styles.optionText}><strong>{depth.label}</strong><small>{depth.detail}</small></span>
                <span className={styles.optionCheck}>{assessmentDepth === depth.value ? "✓" : ""}</span>
              </button>)}
            </div>
            <div className={styles.questionFooter}>
              <span>Completely optional</span>
              <button className={styles.primaryButton} type="button" onClick={startAssessment}>Start assessment <span aria-hidden="true">↗</span></button>
            </div>
            <button className={styles.backButton} type="button" onClick={() => setStage("preferences")}>← Back to preferences</button>
            <button className={styles.textButton} type="button" onClick={skipAssessment}>Skip assessment</button>
          </div> : null}

          {stage === "assessment" ? <div className={styles.question} key={"assessment-" + assessmentIndex + "-" + assessmentLevel}>
            <p className={styles.eyebrow}>ADAPTIVE READING CHECK · QUESTION {assessmentIndex + 1}</p>
            <h1>Take a moment with this passage.</h1>
            <blockquote className={styles.assessmentPassage}>{assessmentItem.passage}</blockquote>
            <p className={styles.assessmentPrompt}>{assessmentItem.prompt}</p>
            <div className={styles.optionList}>
              {assessmentItem.options.map((option, index) => <button key={option} type="button"
                aria-pressed={selectedAssessmentAnswer === index}
                className={styles.formatOption + (selectedAssessmentAnswer === index ? " " + styles.selected : "")}
                onClick={() => setSelectedAssessmentAnswer(index)}>
                <span className={styles.optionIndex}>{String.fromCharCode(65 + index)}</span>
                <span className={styles.optionText}><strong>{option}</strong></span>
                <span className={styles.optionCheck}>{selectedAssessmentAnswer === index ? "✓" : ""}</span>
              </button>)}
            </div>
            <div className={styles.questionFooter}>
              <span>{assessmentDepth === "light" ? "A quick check-in" : assessmentDepth === "deep" ? "A deeper challenge" : "Difficulty adapts as you go"}</span>
              <button className={styles.primaryButton} type="button" disabled={selectedAssessmentAnswer === null} onClick={answerAssessment}>
                {assessmentIndex + 1 === assessmentCount ? "See my result" : "Submit answer"} <span aria-hidden="true">↗</span>
              </button>
            </div>
            <button className={styles.textButton} type="button" onClick={skipAssessment}>Stop and skip</button>
          </div> : null}

          {stage === "result" ? <div className={styles.complete}>
            <div className={styles.completeMark} aria-hidden="true"><span>✦</span></div>
            <p className={styles.eyebrow}>YOUR NEXT CHAPTER</p>
            <h1>Your kind of stories<br /><em>are waiting.</em></h1>
            <p className={styles.lead}>Your discovery profile is ready. {assessmentResult === "Not assessed" ? "You can take the reading check later whenever you like." : "Your reading check suggests a " + assessmentResult.toLowerCase() + " range. It is only a guide, and you can retake it whenever you like."}</p>
            <div className={styles.resultTags}>
              {(savedPrefs.genre || "").split(",").filter(Boolean).slice(0, 4).map((item) => <span key={item}>{item}</span>)}
              {savedPrefs.format ? <span>{savedPrefs.format === "interactive" ? "Interactive fiction" : savedPrefs.format === "comics" ? "Comics" : savedPrefs.format === "variety" ? "Mixed formats" : "Books and serials"}</span> : null}
              {savedPrefs.reading_intensity ? <span>{savedPrefs.reading_intensity + " reading"}</span> : null}
            </div>
            <button className={styles.primaryButton} type="button" onClick={explore}>Explore my recommendations <span aria-hidden="true">↗</span></button>
            <a className={styles.textButton} href="/login?auth=signup&next=%2Fhome">Create a free account when ready</a>
          </div> : null}
        </section>
      </div>
      <footer className={styles.footer}><span>LYBRY</span><span>Read freely. Imagine further.</span><span>© {new Date().getFullYear()} LYBRY</span></footer>
    </main>
  );
}
