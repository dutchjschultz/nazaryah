import React, { useState, useRef, useEffect } from "react";

/* ─────────────────────────────────────────────────────────────
   One Unbroken Week — The Seven-Year Tribulation (Pathway 06)
   Waymark 13 · One Unbroken Week
   Route: src/pages/pathway/one-unbroken-week/waymark-13.astro
   ───────────────────────────────────────────────────────────── */

const C = {
  bg: "#0d140f",
  amber: "#d4a86a",
  cream: "#ede4cf",
  green: "#7fb88f",
  red: "#c97a6a",
  olive: "#a9b27a",
};

const STORAGE_KEY = "pathway_06_waymark13_one_unbroken_week";

const META = {
  n: 13,
  title: "One Unbroken Week",
  key: "pathway_06_waymark13_one_unbroken_week",
  next: null,
  know: [
    "How much you now know — one small game per waymark",
    "Which claims are written and which were brought in",
    "What changes when the week is put back where Gabriel set it",
  ],
};

function Intro() {
  return (
    <>
      <p style={S.p}>
        You started with Daniel on his knees over Jeremiah’s scroll, and you walked the
        seventy weeks all the way to Stephen, to the fall of Jerusalem, and to the saints
        kept through the trouble. This last waymark has nothing new in it. It walks you
        back through each waymark with one small game.
      </p>
      <p style={S.p}>
        Then comes the question every study has to end with:{" "}
        <em style={S.em}>so what changes?</em>
      </p>
    </>
  );
}

function Finish() {
  return (
    <>
      <h2 style={S.h2}>One unbroken week, and a people kept to the end.</h2>
      <p style={S.p}>
        The seventy weeks ran from Artaxerxes’ decree to Messiah the Prince, through His
        death in the midst of the week, to the word going out to the nations. Nothing was
        cut loose. Nothing was moved. And the saints were never promised an exit before
        the trouble — they were promised a Keeper in it.
      </p>
      <BlockQuote cite="Revelation 7:14">
        These are they which came out of great tribulation, and have washed their robes,
        and made them white in the blood of the Lamb.
      </BlockQuote>
      <p style={S.p}>
        They came out of it — which means they were in it. And John tells us what they
        were doing there: “Here are they that keep the commandments of Elohim, and the
        faith of Yahushua” (Revelation 14:12).
      </p>
    </>
  );
}

const R1_VERSES = [
  { ref: "Daniel 9:24", before: "Seventy ", after: " are determined upon thy people.", answer: "Seven", fill: "weeks (shavuim)", note: "Shavua — a seven." },
  { ref: "Genesis 21:31", before: "He called that place Beersheba; because there they ", after: " both of them.", answer: "Oath", fill: "sware", note: "Shava — the same root, to swear." },
  { ref: "Genesis 2:2", before: "And on the ", after: " day Elohim ended his work.", answer: "Seven", fill: "seventh", note: "Sheva — seven." },
  { ref: "Genesis 26:3", before: "I will perform the oath which I ", after: " unto Abraham thy father.", answer: "Oath", fill: "sware", note: "Shava again — a sworn word." },
];

const R2_PAIRS = [
  { id: "a", top: "To make an end of sins", topRef: "Daniel 9:24", bottom: "To put away sin by the sacrifice of himself", bottomRef: "Hebrews 9:26" },
  { id: "b", top: "To make reconciliation for iniquity", topRef: "Daniel 9:24", bottom: "To make reconciliation for the sins of the people", bottomRef: "Hebrews 2:17" },
  { id: "c", top: "To anoint the most Holy", topRef: "Daniel 9:24", bottom: "Elohim anointed Yahushua of Nazareth", bottomRef: "Acts 10:38" },
];

const R3_ROUNDS = [
  {
    prompt: "Three of these orders built the house. One restored the city under law. Tap that one.",
    items: [
      { text: "Cyrus — “build him an house” (Ezra 1:2)" },
      { text: "Darius — “build this house of Elohim” (Ezra 6:7)" },
      { text: "Artaxerxes, seventh year — “set magistrates and judges” (Ezra 7:25)", odd: true },
      { text: "Cyrus — “let him go up… and build the house” (Ezra 1:3)" },
    ],
    note: "457 BC. The clock starts with a city restored under the law of Elohim.",
  },
];

const R4_OPTIONS = [
  { id: "messiah", label: "Yahushua, anointed in 27 AD" },
  { id: "rome", label: "Rome’s commander" },
];

const R4_SEGMENTS = [
  "“Unto ",
  { id: "p1", text: "the Messiah the Prince", answer: "messiah", note: "Nagid, called Messiah." },
  " shall be seven weeks, and threescore and two weeks… and the people of ",
  { id: "p2", text: "the prince that shall come", answer: "rome", note: "Nagid, never called Messiah. His people destroyed the city in 70 AD." },
  " shall destroy the city and the sanctuary.”",
];

const R5_VERSES = [
  { ref: "Daniel 9:26", before: "Shall Messiah be ", after: ", but not for himself.", answer: "karath", fill: "cut off", note: "Karath — cut off." },
  { ref: "Daniel 9:27", before: "He shall cause the sacrifice and the oblation to ", after: ".", answer: "shabath", fill: "cease", note: "Shabath — the Sabbath verb." },
  { ref: "Genesis 15:18", before: "In the same day Yahuah ", after: " a covenant with Abram.", answer: "karath", fill: "made", note: "Karath — the covenant was cut." },
  { ref: "Genesis 2:2", before: "And he ", after: " on the seventh day from all his work.", answer: "shabath", fill: "rested", note: "Shabath — creation rest." },
];

const R6_PIECES = [
  "And he shall confirm the covenant",
  "with many for one week:",
  "and in the midst of the week",
  "he shall cause the sacrifice and the oblation to cease.",
];

const R7_ROUNDS = [
  {
    prompt: "Only one of these is actually written in Daniel 9:27. Tap it.",
    items: [
      { text: "A seven-year peace treaty" },
      { text: "An antichrist" },
      { text: "Confirm the covenant with many", odd: true },
      { text: "A rebuilt temple" },
    ],
    note: "Gabar — strengthen. Messiah confirmed the covenant Yahuah had already made.",
  },
];

const R8_PAIRS = [
  { id: "a", a: "“I am not sent but unto the lost sheep of the house of Israel”", b: "Israel first" },
  { id: "b", a: "Stephen stoned, the believers scattered", b: "The week closes, about 34 AD" },
  { id: "c", a: "Cornelius and his house", b: "The Gentiles receive the Ruach" },
];

const R9_PASSAGE =
  "And when ye shall see Jerusalem compassed with armies, then know that the desolation thereof is nigh. Then let them which are in Judaea flee to the mountains.";

const R10_BUCKETS = [
  { id: "written", label: "Written by the prophet", sub: "in the text", color: C.green },
  { id: "added", label: "Added later", sub: "not in the text", color: C.red },
];

const R10_ITEMS = [
  { id: "a", text: "Seven weeks", ref: "Daniel 9:25", bucket: "written" },
  { id: "b", text: "A two-thousand-year gap", bucket: "added" },
  { id: "c", text: "Threescore and two weeks", ref: "Daniel 9:25", bucket: "written" },
  { id: "d", text: "Two peoples with two plans", bucket: "added" },
  { id: "e", text: "One week", ref: "Daniel 9:27", bucket: "written" },
  { id: "f", text: "A seven-year tribulation", bucket: "added" },
];

const R11_ROUNDS = [
  {
    prompt: "Three of these went through the trouble with Yahuah keeping them. Which one did no one in Scripture ever live?",
    items: [
      { text: "Noah, carried through the flood" },
      { text: "Israel in Goshen while the plagues fell" },
      { text: "Removed seven years before the trouble", odd: true },
      { text: "Three men in the furnace with a fourth" },
    ],
    note: "“I pray not that thou shouldest take them out of the world, but that thou shouldest keep them from the evil” (John 17:15).",
  },
  {
    prompt: "Riddle No. 9 again. Three of these are where John’s beasts and plagues come from. Which one is not?",
    items: [
      { text: "Daniel’s four beasts" },
      { text: "The evening news", odd: true },
      { text: "Egypt’s plagues" },
      { text: "The song of Moses" },
    ],
    note: "Revelation is decoded by the Law and the Prophets, not the newspaper.",
  },
];

const R12_OPTIONS = [
  { word: "ἀποστασία", translit: "apostasia", gloss: "a standing away from, a forsaking", correct: true, feedback: "Apostasia — the same word Paul used for the falling away in 2 Thessalonians 2:3. A falling away from the Law." },
  { word: "ἁρπάζω", translit: "harpazō", gloss: "to catch away", correct: false, feedback: "" },
];

const RIDDLE_CARDS = [
  {
    title: "At the tree, in the midst of the week",
    body: "The veil tore, and there is no more offering for sin.",
    correct: true,
    feedback: "Right — Daniel 9:27, Matthew 27:51, Hebrews 10:18.",
  },
  {
    title: "In a future seven-year week",
    body: "When an antichrist breaks his treaty.",
    correct: false,
    feedback: "None of the three verses says so. Read them side by side again.",
  },
  {
    title: "It has not ceased yet",
    body: "The offering for sin still waits to be stopped.",
    correct: false,
    feedback: "“There is no more offering for sin” (Hebrews 10:18).",
  },
];

const GREAT_BUCKETS = [
  { id: "word", label: "Written in Scripture", sub: "Daniel and the apostles", color: C.green },
  { id: "outside", label: "Brought in from outside", sub: "charts, novels, and Greek ideas", color: C.red },
];

const GREAT_ITEMS = [
  { id: "a", text: "He shall confirm the covenant with many", bucket: "word" },
  { id: "b", text: "A seven-year peace treaty with Israel", bucket: "outside" },
  { id: "c", text: "In the midst of the week the sacrifice ceases", bucket: "word" },
  { id: "d", text: "A rebuilt third temple", bucket: "outside" },
  { id: "e", text: "Seventy weeks determined upon thy people", bucket: "word" },
  { id: "f", text: "A two-thousand-year gap", bucket: "outside" },
  { id: "g", text: "The falling away comes first", bucket: "word" },
  { id: "h", text: "The church removed before the trouble", bucket: "outside" },
  { id: "i", text: "“Keep thee from the hour” — guard, keep", bucket: "word" },
  { id: "j", text: "The restrainer is the Holy Spirit, taken away", bucket: "outside" },
  { id: "k", text: "apostasia — forsaking Moses (Acts 21:21)", bucket: "word" },
  { id: "l", text: "apostasia — the church departing into the sky", bucket: "outside" },
  { id: "m", text: "katechō — something holding back the lawless one in Paul’s day", bucket: "word" },
  { id: "n", text: "hebdomas — a seven-year stage of a man’s fate", bucket: "outside" },
];

const SHIFTS = [
  {
    title: "From a broken week to one unbroken week.",
    body: "Daniel 9 is no longer a puzzle with a missing piece. It is a clock that started in 457 BC and ran to the end, exactly as Gabriel said. When you read it now, you read a finished prophecy — and that is the strongest proof you will ever hold that Yahushua is the Messiah.",
  },
  {
    title: "From the antichrist’s covenant to Messiah’s.",
    body: "The verse the charts gave to the enemy is about the Son. He confirmed the covenant with many in His own blood. Every Pesach, the cup you lift is the covenant Daniel saw.",
  },
  {
    title: "From a future clock to a finished work.",
    body: "The sacrifice ceased at the tree. You are not waiting for a temple to be rebuilt or a treaty to be signed before Yahuah’s plan can move. The Sabbath of the finished work is behind you, and the walk in His commandments is in front of you.",
  },
  {
    title: "From escape to endurance.",
    body: "No one is coming to lift you out before the hard days. That is not bad news. It is the same promise Noah, Daniel, and the three in the furnace had: Yahuah with you in it. Prepare your heart to stand, not to leave.",
  },
  {
    title: "From fear of the headlines to trust in the Keeper.",
    body: "You don’t need to read the news to know what Revelation means. You need Moses and the prophets. And you don’t need to fear the trouble. The One who kept the count to the year will keep you to the end.",
  },
];

const HIS_WORDS = [
  { text: "After seventy years be accomplished at Babylon I will visit you, and perform my good word toward you.", cite: "Jeremiah 29:10" },
  { text: "I am El, and there is none like me, declaring the end from the beginning… My counsel shall stand, and I will do all my pleasure.", cite: "Isaiah 46:9–10" },
  { text: "I will put my law in their inward parts, and write it in their hearts; and will be their Elohim, and they shall be my people.", cite: "Jeremiah 31:33" },
  { text: "For I am Yahuah, I change not.", cite: "Malachi 3:6" },
  { text: "When thou passest through the waters, I will be with thee; and through the rivers, they shall not overflow thee: when thou walkest through the fire, thou shalt not be burned.", cite: "Isaiah 43:2" },
  { text: "Behold, I make all things new… It is done. I am Alpha and Omega, the beginning and the end.", cite: "Revelation 21:5–6" },
];

function getSteps() {
  return [
    {
      recap: 1,
      label: "Seventy Sevens",
      eyebrow: "Daniel 9:24",
      heading: "Seven, or oath?",
      body: <p style={S.p}>Same root, two meanings. Pick which one each verse uses.</p>,
      game: { type: "sort", items: R1_VERSES, options: ["Seven", "Oath"] },
    },
    {
      recap: 2,
      label: "Six Things",
      eyebrow: "Daniel 9:24",
      heading: "Done, every one.",
      body: <p style={S.p}>Match each promise to where it was done.</p>,
      game: { type: "match", pairs: R2_PAIRS, topLabel: "Gabriel’s promise", bottomLabel: "Tap where it was done" },
    },
    {
      recap: 3,
      label: "The Clock",
      eyebrow: "Ezra 7",
      heading: "Which decree?",
      game: { type: "odd", rounds: R3_ROUNDS },
    },
    {
      recap: 4,
      label: "Two Princes",
      eyebrow: "Daniel 9:25–26",
      heading: "Only one prince is called Messiah.",
      body: <p style={S.p}>Tap each prince and name him.</p>,
      game: { type: "spot", segments: R4_SEGMENTS, options: R4_OPTIONS, restoredNote: "Messiah the Prince, and a prince whose people destroyed the city." },
    },
    {
      recap: 5,
      label: "Two Verbs",
      eyebrow: "Daniel 9:26–27",
      heading: "Karath or shabath?",
      body: <p style={S.p}>Pick the Hebrew verb behind each word.</p>,
      game: { type: "sort", items: R5_VERSES, options: ["karath", "shabath"] },
    },
    {
      recap: 6,
      label: "The Verse",
      eyebrow: "Daniel 9:27",
      heading: "Rebuild the verse the whole teaching hangs on.",
      body: <p style={S.p}>Tap the phrases in order.</p>,
      game: { type: "builder", pieces: R6_PIECES, refText: "Daniel 9:27", note: "Now you know who “he” is." },
    },
    {
      recap: 7,
      label: "Confirm",
      eyebrow: "Daniel 9:27",
      heading: "What is actually in the verse?",
      game: { type: "odd", rounds: R7_ROUNDS },
    },
    {
      recap: 8,
      label: "Jew First",
      eyebrow: "Acts 2–10",
      heading: "The last half-week.",
      body: <p style={S.p}>Flip two at a time to find the pairs.</p>,
      game: { type: "flip", pairs: R8_PAIRS },
    },
    {
      recap: 9,
      label: "Desolate",
      eyebrow: "Luke 21:20–21",
      heading: "The sign, and what to do.",
      body: <p style={S.p}>Tap the sign, what it meant, and what the disciples were to do.</p>,
      game: { type: "hunt", passage: R9_PASSAGE, refText: "Luke 21:20–21", targets: ["armies", "desolation", "flee"], findLabel: "Sign, meaning, response", note: "They would see it, and they would run. They were there." },
    },
    {
      recap: 10,
      label: "The Gap",
      eyebrow: "Daniel 9:25–27",
      heading: "Written, or added?",
      body: <p style={S.p}>Sort each piece.</p>,
      game: { type: "buckets", items: R10_ITEMS, buckets: R10_BUCKETS },
    },
    {
      recap: 11,
      label: "Through It",
      eyebrow: "John 17:15",
      heading: "Two rounds.",
      game: { type: "odd", rounds: R11_ROUNDS },
    },
    {
      recap: 12,
      label: "Falling Away",
      eyebrow: "Acts 21:21",
      heading: "The word’s only other use.",
      body: <p style={S.p}>Guess the Greek word behind “forsake.”</p>,
      game: {
        type: "guess",
        before: "Thou teachest all the Jews which are among the Gentiles to ",
        after: " Moses.",
        refText: "Acts 21:21",
        fill: "forsake (apostasia)",
        options: R12_OPTIONS,
      },
    },
    {
      recap: 6,
      label: "The Riddle Again",
      eyebrow: "The Week That Stopped the Offering",
      heading: "Daniel 9:27, Matthew 27:51, Hebrews 10:18. When did the sacrifice cease?",
      game: { type: "cards", cards: RIDDLE_CARDS },
    },
    {
      label: "The Great Sort",
      eyebrow: "Waymark 13 — The final exam",
      heading: "Fourteen things you’ve heard. Which are written?",
      body: (
        <p style={S.p}>
          Everything you’ve walked through comes down to this. Sort each statement: is it
          written in Scripture, or was it brought in from outside?
        </p>
      ),
      game: { type: "buckets", items: GREAT_ITEMS, buckets: GREAT_BUCKETS },
    },
    {
      label: "So What Changes?",
      eyebrow: "Waymark 13 — The heart of it",
      heading: "You have the picture now. Here’s what it does.",
      body: (
        <>
          <p style={S.p}>
            You’ve counted the seventy weeks, found the Messiah in the last one, and seen
            the saints kept through the trouble in every age. The question now isn’t what
            you know. It’s what changes.
          </p>
          {SHIFTS.map((sh, i) => (
            <div key={i} style={{ marginBottom: "1.2rem" }}>
              <div style={{ ...S.questionPrompt, color: C.amber }}>
                {i + 1}. {sh.title}
              </div>
              <p style={S.p}>{sh.body}</p>
            </div>
          ))}
          <p style={{ ...S.p, marginTop: "1.8rem" }}>
            <em style={S.em}>These are His words. He has been saying them the whole
            time. Now you can hear Him.</em>
          </p>
          <div style={S.quote}>
            {HIS_WORDS.map((w, i) => (
              <p key={i} style={S.speaker}>
                {w.text} <span style={{ ...S.quoteCite, fontStyle: "normal" }}>— {w.cite}</span>
              </p>
            ))}
          </div>
        </>
      ),
    },
  ];
}


export default function Week13OneUnbrokenWeek() {
  const [unlocked, setUnlocked] = useState(0);
  const [done, setDone] = useState({});
  const [loaded, setLoaded] = useState(false);
  const [resetKey, setResetKey] = useState(0);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const saved = JSON.parse(raw);
        if (typeof saved.unlocked === "number") setUnlocked(saved.unlocked);
        if (saved.done && typeof saved.done === "object") setDone(saved.done);
      }
    } catch (e) {}
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ unlocked, done }));
    } catch (e) {}
  }, [unlocked, done, loaded]);

  const markDone = (idx) => setDone((d) => (d[idx] ? d : { ...d, [idx]: true }));

  // Unlocks the step after idx. No auto-scroll: the new step fades in
  // and the visitor scrolls to it at their own pace.
  const unlockNext = (idx) => setUnlocked((u) => Math.max(u, idx + 1));

  const startOver = (e) => {
    if (e && e.currentTarget) e.currentTarget.blur();
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (err) {}
    setUnlocked(0);
    setDone({});
    setResetKey((k) => k + 1);
    window.scrollTo(0, 0);
  };

  const steps = getSteps();
  const LAST_STEP = steps.length - 1;

  return (
    <div style={S.page}>
      <style>{CSS}</style>
      <div style={S.grain} aria-hidden="true" />
      <div style={S.trace} aria-hidden="true" />

      <main style={S.wrap}>
        <header style={S.header}>
          <a href="/pathway/one-unbroken-week" style={S.backLink}>
            ← One Unbroken Week
          </a>
          <div style={S.kicker}>Pathway 06 · One Unbroken Week · The Seven-Year Tribulation</div>
          <h1 style={S.h1}>
            Waymark {META.n}
            <span style={S.h1Sub}>{META.title}</span>
          </h1>
          <Intro />
          {META.know && <Know items={META.know} />}
        </header>

        {steps.map((st, idx) =>
          unlocked >= idx ? (
            <Step
              key={idx}
              num={String(idx + 1).padStart(2, "0")}
              label={st.label}
              eyebrow={st.eyebrow}
              heading={st.heading}
              recap={st.recap}
              done={!!done[idx]}
              showContinue={unlocked === idx}
              continueLabel={idx === LAST_STEP ? "Finish Waymark " + META.n : undefined}
              onContinue={() => unlockNext(idx)}
              afterword={st.after}
            >
              {st.body}
              {st.game && (
                <Game
                  key={"g" + idx + "-" + resetKey}
                  spec={st.game}
                  onComplete={() => markDone(idx)}
                />
              )}
              {!st.game && <AutoDone onDone={() => markDone(idx)} />}
            </Step>
          ) : null
        )}

        {unlocked > LAST_STEP && (
          <section className="wm-fade" style={S.finish}>
            <div style={S.kicker}>Waymark {META.n} complete</div>
            <Finish />
            {META.next && (
              <div style={S.nextBox}>
                <div style={S.eyebrow}>Next waymark</div>
                <a href={"/pathway/one-unbroken-week/waymark-" + META.next.n} style={S.nextLink}>
                  Waymark {META.next.n} · {META.next.title} →
                </a>
              </div>
            )}
            {!META.next && (
              <div style={S.nextBox}>
                <a href="/pathway/one-unbroken-week" style={S.nextLink}>
                  ← Back to the pathway
                </a>
              </div>
            )}
          </section>
        )}

        <div style={S.footer}>
          <button className="wm-btn wm-btn-quiet" onClick={startOver}>
            Start over
          </button>
        </div>
      </main>
    </div>
  );
}

/* Routes one step's game spec to its library component. */
function Game({ spec, onComplete }) {
  const { type, ...p } = spec;
  if (type === "timeline") return <TimelineGame events={p.events} onComplete={onComplete} />;
  if (type === "sort") return <SortTheVerses items={p.items} options={p.options} onComplete={onComplete} />;
  if (type === "buckets") return <TwoBuckets items={p.items} buckets={p.buckets} onComplete={onComplete} />;
  if (type === "match")
    return <MatchThePair pairs={p.pairs} topLabel={p.topLabel} bottomLabel={p.bottomLabel} quote={p.quote !== false} onComplete={onComplete} />;
  if (type === "guess")
    return <GuessTheGreek before={p.before} after={p.after} refText={p.refText} fill={p.fill} options={p.options} onComplete={onComplete} />;
  if (type === "spot") return <SpotTheName segments={p.segments} options={p.options} restoredNote={p.restoredNote} onComplete={onComplete} />;
  if (type === "cards") return <ChoiceCards cards={p.cards} onComplete={onComplete} />;
  if (type === "question") return <Question prompt={p.prompt} options={p.options} onComplete={onComplete} />;
  if (type === "recap") return <RecapQuiz questions={p.questions} onComplete={onComplete} />;
  if (type === "builder") return <VerseBuilder pieces={p.pieces} refText={p.refText} note={p.note} onComplete={onComplete} />;
  if (type === "odd") return <OddOneOut rounds={p.rounds} onComplete={onComplete} />;
  if (type === "hunt")
    return <WordHunt passage={p.passage} refText={p.refText} targets={p.targets} findLabel={p.findLabel} note={p.note} onComplete={onComplete} />;
  if (type === "flip") return <FlipMatch pairs={p.pairs} onComplete={onComplete} />;
  return null;
}

/* A reading-only step (the heart moment) counts as done once shown. */
function AutoDone({ onDone }) {
  useOnce(true, onDone);
  return null;
}

/* Helper: a "↩ revisiting" tag for graduation steps. */
function RecapTag({ n }) {
  return <div style={S.recapTag}>↩ revisiting Waymark {n}</div>;
}

/* ─────────────────────────────────────────────────────────────
   Helper components
   ───────────────────────────────────────────────────────────── */

function Step({ num, label, eyebrow, heading, recap, done, showContinue, onContinue, continueLabel, afterword, children }) {
  return (
    <section className="wm-fade" style={S.step}>
      <div style={S.stepHead}>
        <span style={S.stepNum}>{num}</span>
        <span style={S.stepLabel}>{label}</span>
        {done && <span style={S.stepDone}>✓</span>}
      </div>
      {recap && <RecapTag n={recap} />}
      <div style={S.eyebrow}>{eyebrow}</div>
      <h2 style={S.h2}>{heading}</h2>
      {children}
      {done && afterword && (
        <div className="wm-fade" style={{ marginTop: "1.4rem" }}>
          {afterword}
        </div>
      )}
      {done && showContinue && (
        <button
          className="wm-btn"
          style={{ marginTop: "1.6rem" }}
          onClick={(e) => {
            e.currentTarget.blur();
            onContinue();
          }}
        >
          {continueLabel || "Continue"}
        </button>
      )}
    </section>
  );
}

function BlockQuote({ children, cite }) {
  return (
    <blockquote style={S.quote}>
      <div style={S.quoteText}>{children}</div>
      <div style={S.quoteCite}>— {cite}</div>
    </blockquote>
  );
}

function useOnce(flag, fn) {
  const fired = useRef(false);
  useEffect(() => {
    if (flag && !fired.current) {
      fired.current = true;
      fn();
    }
  }, [flag]); // eslint-disable-line react-hooks/exhaustive-deps
}

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function ChoiceCards({ cards, onComplete }) {
  const [picked, setPicked] = useState(null);
  const [solved, setSolved] = useState(false);
  useOnce(solved, onComplete);

  return (
    <div style={S.cardGrid}>
      {cards.map((card, i) => {
        const isPicked = picked === i;
        const border = isPicked ? (card.correct ? C.green : C.red) : "rgba(212,168,106,0.45)";
        return (
          <div key={i}>
            <button
              className={"wm-card" + (isPicked && !card.correct ? " wm-shake" : "")}
              disabled={solved}
              style={{ ...S.card, borderColor: border, opacity: solved && !card.correct ? 0.5 : 1 }}
              onClick={(e) => {
                e.currentTarget.blur();
                if (solved) return;
                setPicked(i);
                if (card.correct) setSolved(true);
              }}
            >
              <span style={S.cardLetter}>{String.fromCharCode(65 + i)}</span>
              <span style={S.cardTitle}>{card.title}</span>
              <span style={S.cardBody}>{card.body}</span>
            </button>
            {isPicked && (
              <div className="wm-fade" style={{ ...S.feedback, color: card.correct ? C.green : C.red }}>
                {card.feedback}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

function Question({ prompt, options, onComplete }) {
  const [picked, setPicked] = useState(null);
  const [solved, setSolved] = useState(false);
  useOnce(solved, onComplete);

  return (
    <div style={S.questionBox}>
      <div style={S.questionPrompt}>{prompt}</div>
      {options.map((opt, i) => {
        const isPicked = picked === i;
        return (
          <div key={i}>
            <button
              className={"wm-option" + (isPicked && !opt.correct ? " wm-shake" : "")}
              disabled={solved}
              style={{
                ...S.option,
                borderColor: isPicked ? (opt.correct ? C.green : C.red) : "rgba(212,168,106,0.4)",
                opacity: solved && !opt.correct ? 0.5 : 1,
              }}
              onClick={(e) => {
                e.currentTarget.blur();
                if (solved) return;
                setPicked(i);
                if (opt.correct) setSolved(true);
              }}
            >
              <span style={S.optionLetter}>{String.fromCharCode(65 + i)}</span>
              <span>{opt.text}</span>
            </button>
            {isPicked && (
              <div className="wm-fade" style={{ ...S.feedback, color: opt.correct ? C.green : C.red }}>
                {opt.feedback}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

function RecapQuiz({ questions, onComplete }) {
  const [solved, setSolved] = useState({});
  const count = Object.keys(solved).length;
  useOnce(count === questions.length, onComplete);

  return (
    <div>
      {questions.map((q, i) => (
        <Question
          key={i}
          prompt={i + 1 + ". " + q.prompt}
          options={q.options}
          onComplete={() => setSolved((s) => ({ ...s, [i]: true }))}
        />
      ))}
      <div style={S.score}>
        {count} of {questions.length} answered
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   Game components (library)
   ───────────────────────────────────────────────────────────── */

function TimelineGame({ events, onComplete }) {
  const [pool] = useState(() => {
    let s = shuffle(events);
    let tries = 0;
    while (s[0].id === events[0].id && tries < 10) {
      s = shuffle(events);
      tries++;
    }
    return s;
  });
  const [placed, setPlaced] = useState([]);
  const [shakeId, setShakeId] = useState(null);
  const [misses, setMisses] = useState(0);
  const complete = placed.length === events.length;
  useOnce(complete, onComplete);

  const tap = (ev, e) => {
    e.currentTarget.blur();
    if (complete) return;
    const expected = events[placed.length];
    if (ev.id === expected.id) {
      setPlaced((p) => [...p, ev.id]);
    } else {
      setMisses((m) => m + 1);
      setShakeId(ev.id);
      setTimeout(() => setShakeId(null), 500);
    }
  };

  const remaining = pool.filter((ev) => !placed.includes(ev.id));

  return (
    <div style={S.gameBox}>
      <div style={S.timeline}>
        {placed.length === 0 && <div style={S.timelineEmpty}>Your timeline builds here.</div>}
        {placed.map((id, i) => {
          const ev = events.find((x) => x.id === id);
          return (
            <div key={id} className="wm-fade" style={S.timelineItem}>
              <span style={S.timelineDot} />
              <div>
                <div style={S.timelineText}>
                  {i + 1}. {ev.text}
                </div>
                <div style={S.timelineReward}>{ev.reward}</div>
              </div>
            </div>
          );
        })}
      </div>
      {!complete && (
        <div style={S.poolWrap}>
          <div style={S.poolLabel}>What happened next?</div>
          {remaining.map((ev) => (
            <button
              key={ev.id}
              className={"wm-option" + (shakeId === ev.id ? " wm-shake wm-wrong" : "")}
              style={S.option}
              onClick={(e) => tap(ev, e)}
            >
              {ev.text}
            </button>
          ))}
        </div>
      )}
      {complete && (
        <div className="wm-fade" style={{ ...S.feedback, color: C.green }}>
          Timeline complete{misses === 0 ? " — not a single miss." : "."}
        </div>
      )}
    </div>
  );
}

function SortTheVerses({ items, options, onComplete }) {
  const [current, setCurrent] = useState(0);
  const [results, setResults] = useState([]);
  const [picked, setPicked] = useState(null);
  const [finished, setFinished] = useState(false);
  useOnce(finished, onComplete);

  const item = items[current];
  const answered = picked !== null;
  const score = results.filter((r) => r === "correct").length;

  const choose = (opt, e) => {
    e.currentTarget.blur();
    if (answered) return;
    setPicked(opt);
    setResults((r) => [...r, opt === item.answer ? "correct" : "wrong"]);
  };

  const next = (e) => {
    e.currentTarget.blur();
    if (current + 1 >= items.length) {
      setFinished(true);
    } else {
      setCurrent((c) => c + 1);
      setPicked(null);
    }
  };

  return (
    <div style={S.gameBox}>
      <div style={S.progressTrack}>
        <div style={{ ...S.progressFill, width: (results.length / items.length) * 100 + "%" }} />
      </div>
      <div style={S.progressLabel}>
        Verse {Math.min(current + 1, items.length)} of {items.length} · {score} correct
      </div>

      {!finished && (
        <div key={current} className="wm-fade">
          <div style={S.verseText}>
            “{item.before}
            <span
              style={{
                ...S.blank,
                color: answered ? C.amber : "transparent",
                borderBottomColor: answered ? "transparent" : C.amber,
              }}
            >
              {answered ? item.fill || item.answer : "_____"}
            </span>
            {item.after}”
          </div>
          <div style={S.verseRef}>{item.ref}</div>
          <div style={S.optionRow}>
            {options.map((opt) => {
              const isPicked = picked === opt;
              const right = opt === item.answer;
              return (
                <button
                  key={opt}
                  className={"wm-btn" + (isPicked && !right ? " wm-shake wm-wrong" : "")}
                  disabled={answered}
                  style={{
                    ...S.pill,
                    borderColor: answered && right ? C.green : isPicked ? C.red : C.amber,
                    color: answered && right ? C.green : isPicked ? C.red : C.amber,
                  }}
                  onClick={(e) => choose(opt, e)}
                >
                  {opt}
                </button>
              );
            })}
          </div>
          {answered && (
            <div className="wm-fade">
              <div style={{ ...S.feedback, color: picked === item.answer ? C.green : C.red }}>
                {picked === item.answer ? "Right. " : "Not this time. "}
                <span style={{ color: C.cream, opacity: 0.9 }}>{item.note}</span>
              </div>
              <button className="wm-btn" style={{ marginTop: "1rem" }} onClick={next}>
                {current + 1 >= items.length ? "See your score" : "Next verse"}
              </button>
            </div>
          )}
        </div>
      )}

      {finished && (
        <div className="wm-fade" style={{ ...S.feedback, color: C.green }}>
          {score} of {items.length} correct.
        </div>
      )}
    </div>
  );
}

function TwoBuckets({ items, buckets, onComplete }) {
  const [selected, setSelected] = useState(null);
  const [assigned, setAssigned] = useState({});
  const [missed, setMissed] = useState({});
  const [shakeBucket, setShakeBucket] = useState(null);
  const [note, setNote] = useState(null);
  const complete = Object.keys(assigned).length === items.length;
  useOnce(complete, onComplete);

  const pool = items.filter((it) => !assigned[it.id]);
  const correctCount = items.filter((it) => assigned[it.id] && !missed[it.id]).length;

  const tapBucket = (b, e) => {
    e.currentTarget.blur();
    if (!selected) return;
    const it = items.find((x) => x.id === selected);
    if (it.bucket === b.id) {
      setNote(null);
    } else {
      const right = buckets.find((x) => x.id === it.bucket);
      setMissed((m) => ({ ...m, [it.id]: true }));
      setShakeBucket(b.id);
      setTimeout(() => setShakeBucket(null), 500);
      setNote("“" + it.text + "” belongs in " + right.label + (it.ref ? " (" + it.ref + ")." : "."));
    }
    setAssigned((a) => ({ ...a, [it.id]: it.bucket }));
    setSelected(null);
  };

  return (
    <div style={S.gameBox}>
      {!complete && (
        <div style={S.chipPool}>
          {pool.map((it) => (
            <button
              key={it.id}
              className="wm-chip"
              style={{
                ...S.chip,
                borderColor: selected === it.id ? C.cream : "rgba(212,168,106,0.45)",
                background: selected === it.id ? "rgba(237,228,207,0.12)" : "transparent",
              }}
              onClick={(e) => {
                e.currentTarget.blur();
                setSelected(selected === it.id ? null : it.id);
              }}
            >
              {it.text}
            </button>
          ))}
        </div>
      )}
      {!complete && (
        <div style={S.poolLabel}>{selected ? "Now tap a bucket." : "Tap an item to pick it up."}</div>
      )}
      {note && (
        <div className="wm-fade" style={{ ...S.feedback, color: C.red }}>
          {note}
        </div>
      )}
      <div style={S.bucketRow}>
        {buckets.map((b) => (
          <button
            key={b.id}
            className={"wm-bucket" + (shakeBucket === b.id ? " wm-shake" : "")}
            style={{ ...S.bucket, borderColor: shakeBucket === b.id ? C.red : b.color }}
            onClick={(e) => tapBucket(b, e)}
          >
            <span style={{ ...S.bucketLabel, color: b.color }}>{b.label}</span>
            <span style={S.bucketSub}>{b.sub}</span>
            <span style={S.bucketItems}>
              {items
                .filter((it) => assigned[it.id] === b.id)
                .map((it) => (
                  <span key={it.id} style={{ ...S.bucketItem, color: missed[it.id] ? C.red : C.cream }}>
                    {it.text}
                    {it.ref && <span style={S.bucketRef}> — {it.ref}</span>}
                  </span>
                ))}
            </span>
          </button>
        ))}
      </div>
      {complete && (
        <div className="wm-fade" style={{ ...S.feedback, color: C.green }}>
          {correctCount} of {items.length} sorted on the first try.
        </div>
      )}
    </div>
  );
}

function MatchThePair({ pairs, topLabel, bottomLabel, onComplete, quote = true }) {
  const [tops] = useState(() => shuffle(pairs));
  const [bottoms] = useState(() => shuffle(pairs));
  const [selTop, setSelTop] = useState(null);
  const [matched, setMatched] = useState({});
  const [shake, setShake] = useState(null);
  const [misses, setMisses] = useState(0);
  const complete = Object.keys(matched).length === pairs.length;
  useOnce(complete, onComplete);

  const tapBottom = (p, e) => {
    e.currentTarget.blur();
    if (!selTop || matched[p.id]) return;
    if (selTop === p.id) {
      setMatched((m) => ({ ...m, [p.id]: true }));
    } else {
      setMisses((n) => n + 1);
      setShake(p.id);
      setTimeout(() => setShake(null), 500);
    }
    setSelTop(null);
  };

  return (
    <div style={S.gameBox}>
      <div style={S.poolLabel}>{topLabel}</div>
      <div style={S.pairCol}>
        {tops.map((p) => {
          const isMatched = !!matched[p.id];
          const isSel = selTop === p.id;
          return (
            <button
              key={p.id}
              className="wm-option"
              disabled={isMatched}
              style={{
                ...S.pairCard,
                borderColor: isMatched ? C.green : isSel ? C.cream : "rgba(212,168,106,0.45)",
                background: isSel ? "rgba(237,228,207,0.1)" : "transparent",
                opacity: isMatched ? 0.75 : 1,
              }}
              onClick={(e) => {
                e.currentTarget.blur();
                if (!isMatched) setSelTop(isSel ? null : p.id);
              }}
            >
              {quote ? "“" + p.top + "”" : p.top}
              {isMatched && <span style={S.pairRef}>{p.topRef}</span>}
            </button>
          );
        })}
      </div>
      <div style={S.poolLabel}>{selTop ? "Now tap its match." : bottomLabel}</div>
      <div style={S.pairCol}>
        {bottoms.map((p) => {
          const isMatched = !!matched[p.id];
          return (
            <button
              key={p.id}
              className={"wm-option" + (shake === p.id ? " wm-shake wm-wrong" : "")}
              disabled={isMatched}
              style={{
                ...S.pairCard,
                borderColor: isMatched ? C.green : "rgba(212,168,106,0.45)",
                opacity: isMatched ? 0.75 : 1,
              }}
              onClick={(e) => tapBottom(p, e)}
            >
              {quote ? "“" + p.bottom + "”" : p.bottom}
              {isMatched && <span style={S.pairRef}>{p.bottomRef}</span>}
            </button>
          );
        })}
      </div>
      {complete && (
        <div className="wm-fade" style={{ ...S.feedback, color: C.green }}>
          All {pairs.length} matched{misses === 0 ? " — not a single miss." : "."}
        </div>
      )}
    </div>
  );
}

function GuessTheGreek({ before, after, refText, fill, options, onComplete }) {
  const [picked, setPicked] = useState(null);
  const [shake, setShake] = useState(null);
  const answered = picked !== null;
  useOnce(answered, onComplete);
  const correctIdx = options.findIndex((o) => o.correct);

  const choose = (i, e) => {
    e.currentTarget.blur();
    if (answered) return;
    if (!options[i].correct) {
      setShake(i);
      setTimeout(() => setShake(null), 500);
    }
    setPicked(i);
  };

  return (
    <div style={S.gameBox}>
      <div style={S.verseText}>
        “{before}
        <span
          style={{
            ...S.blank,
            color: answered ? C.amber : "transparent",
            borderBottomColor: answered ? "transparent" : C.amber,
          }}
        >
          {answered ? fill : "_____"}
        </span>
        {after}”
      </div>
      <div style={S.verseRef}>{refText}</div>
      <div style={S.cardGrid}>
        {options.map((o, i) => {
          const isPicked = picked === i;
          const showRight = answered && i === correctIdx;
          return (
            <button
              key={i}
              className={"wm-card" + (shake === i ? " wm-shake" : "")}
              disabled={answered}
              style={{
                ...S.card,
                borderColor: showRight ? C.green : isPicked ? C.red : "rgba(212,168,106,0.45)",
                opacity: answered && !showRight && !isPicked ? 0.5 : 1,
              }}
              onClick={(e) => choose(i, e)}
            >
              <span style={S.cardLetter}>{String.fromCharCode(65 + i)}</span>
              <span style={o.hebrew ? S.hebrewWord : S.greekWord}>{o.word}</span>
              <span style={S.cardTitle}>{o.translit}</span>
              <span style={S.cardBody}>{o.gloss}</span>
            </button>
          );
        })}
      </div>
      {answered && (
        <div className="wm-fade" style={{ ...S.feedback, color: options[picked].correct ? C.green : C.red }}>
          {options[picked].correct ? "Right. " : "Not this one. "}
          <span style={{ color: C.cream, opacity: 0.9 }}>{options[correctIdx].feedback}</span>
        </div>
      )}
    </div>
  );
}

function SpotTheName({ segments, options, onComplete, restoredNote }) {
  const spots = segments.filter((seg) => typeof seg !== "string");
  const [active, setActive] = useState(null);
  const [assigned, setAssigned] = useState({});
  const [shake, setShake] = useState(null);
  const complete = Object.keys(assigned).length === spots.length;
  useOnce(complete, onComplete);

  const choose = (opt, e) => {
    e.currentTarget.blur();
    const seg = spots.find((x) => x.id === active);
    if (!seg) return;
    if (opt.id !== seg.answer) {
      setShake(seg.id);
      setTimeout(() => setShake(null), 500);
    }
    setAssigned((a) => ({ ...a, [seg.id]: opt.id }));
    setActive(null);
  };

  const label = (id) => (options.find((o) => o.id === id) || {}).label;

  return (
    <div style={S.gameBox}>
      <div style={S.verseText}>
        {segments.map((seg, i) => {
          if (typeof seg === "string") return <span key={i}>{seg}</span>;
          const got = assigned[seg.id];
          const right = got && got === seg.answer;
          const struck = complete && seg.answer === "added";
          return (
            <button
              key={i}
              className={"wm-spot" + (shake === seg.id ? " wm-shake" : "")}
              disabled={!!got}
              style={{
                ...S.spot,
                color: got ? (right ? C.green : C.red) : C.amber,
                borderBottomColor: active === seg.id ? C.cream : got ? "transparent" : C.amber,
                background: active === seg.id ? "rgba(237,228,207,0.12)" : "transparent",
                textDecoration: struck ? "line-through" : "none",
              }}
              onClick={(e) => {
                e.currentTarget.blur();
                if (!got) setActive(active === seg.id ? null : seg.id);
              }}
            >
              {seg.text}
            </button>
          );
        })}
      </div>

      {!complete && (
        <div style={S.poolLabel}>
          {active ? "Where does this phrase come from?" : "Tap a highlighted phrase."}
        </div>
      )}
      {active && (
        <div className="wm-fade" style={S.optionRow}>
          {options.map((o) => (
            <button key={o.id} className="wm-btn" style={S.pill} onClick={(e) => choose(o, e)}>
              {o.label}
            </button>
          ))}
        </div>
      )}

      <div style={{ marginTop: "0.8rem" }}>
        {spots
          .filter((seg) => assigned[seg.id])
          .map((seg) => (
            <div key={seg.id} className="wm-fade" style={{ ...S.feedback, color: assigned[seg.id] === seg.answer ? C.green : C.red }}>
              “{seg.text.trim()}” — {label(seg.answer)}.{" "}
              <span style={{ color: C.cream, opacity: 0.9 }}>{seg.note}</span>
            </div>
          ))}
      </div>

      {complete && restoredNote && (
        <div className="wm-fade" style={{ ...S.feedback, color: C.green }}>
          {restoredNote}
        </div>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   New game components (11/29): VerseBuilder, OddOneOut,
   WordHunt, FlipMatch. All tap-only, same palette and motion.
   ───────────────────────────────────────────────────────────── */

/* VerseBuilder — tap the scrambled phrases in order to rebuild a verse. */
function VerseBuilder({ pieces, refText, note, onComplete }) {
  const [pool] = useState(() => {
    let s = shuffle(pieces.map((p, i) => ({ i, text: p })));
    let tries = 0;
    while (s.every((x, k) => x.i === k) && tries < 10) {
      s = shuffle(s);
      tries++;
    }
    return s;
  });
  const [placed, setPlaced] = useState([]);
  const [shake, setShake] = useState(null);
  const [misses, setMisses] = useState(0);
  const complete = placed.length === pieces.length;
  useOnce(complete, onComplete);

  const tap = (p, e) => {
    e.currentTarget.blur();
    if (complete) return;
    if (p.i === placed.length) {
      setPlaced((x) => [...x, p.i]);
    } else {
      setMisses((m) => m + 1);
      setShake(p.i);
      setTimeout(() => setShake(null), 500);
    }
  };

  return (
    <div style={S.gameBox}>
      <div style={{ ...S.verseText, minHeight: "3.2rem" }}>
        {placed.length === 0 && <span style={{ opacity: 0.5 }}>Tap the first phrase…</span>}
        {placed.map((i) => (
          <span key={i} className="wm-fade" style={{ color: C.cream }}>
            {pieces[i]}{" "}
          </span>
        ))}
      </div>
      {complete && <div style={S.verseRef}>{refText}</div>}
      {!complete && (
        <div style={{ ...S.chipPool, marginTop: "1rem" }}>
          {pool
            .filter((p) => !placed.includes(p.i))
            .map((p) => (
              <button
                key={p.i}
                className={"wm-chip" + (shake === p.i ? " wm-shake wm-wrong" : "")}
                style={{ ...S.chip, borderColor: "rgba(212,168,106,0.45)", background: "transparent", textAlign: "left" }}
                onClick={(e) => tap(p, e)}
              >
                {p.text}
              </button>
            ))}
        </div>
      )}
      {complete && (
        <div className="wm-fade" style={{ ...S.feedback, color: C.green }}>
          Verse rebuilt{misses === 0 ? " — not a single miss." : "."}{" "}
          {note && <span style={{ color: C.cream, opacity: 0.9 }}>{note}</span>}
        </div>
      )}
    </div>
  );
}

/* OddOneOut — each round shows four items; tap the one that doesn't belong. */
function OddOneOut({ rounds, onComplete }) {
  const [round, setRound] = useState(0);
  const [wrong, setWrong] = useState({});
  const [solved, setSolved] = useState(false);
  const [finished, setFinished] = useState(false);
  const [firstTry, setFirstTry] = useState(0);
  useOnce(finished, onComplete);
  const r = rounds[round];

  const tap = (i, e) => {
    e.currentTarget.blur();
    if (solved || wrong[i]) return;
    if (r.items[i].odd) {
      setSolved(true);
      if (Object.keys(wrong).length === 0) setFirstTry((n) => n + 1);
    } else {
      setWrong((w) => ({ ...w, [i]: true }));
    }
  };

  const next = (e) => {
    e.currentTarget.blur();
    if (round + 1 >= rounds.length) {
      setFinished(true);
    } else {
      setRound((n) => n + 1);
      setWrong({});
      setSolved(false);
    }
  };

  if (finished) {
    return (
      <div style={S.gameBox}>
        <div className="wm-fade" style={{ ...S.feedback, color: C.green }}>
          {firstTry} of {rounds.length} spotted on the first try.
        </div>
      </div>
    );
  }

  return (
    <div style={S.gameBox}>
      <div style={S.progressLabel}>
        Round {round + 1} of {rounds.length}
      </div>
      <div key={round} className="wm-fade">
        <div style={S.questionPrompt}>{r.prompt}</div>
        <div style={S.oddGrid}>
          {r.items.map((it, i) => {
            const isOdd = solved && it.odd;
            return (
              <button
                key={i}
                className={"wm-option" + (wrong[i] ? " wm-shake" : "")}
                disabled={solved || wrong[i]}
                style={{
                  ...S.oddCard,
                  borderColor: isOdd ? C.green : wrong[i] ? C.red : "rgba(212,168,106,0.45)",
                  color: wrong[i] ? C.red : C.cream,
                  opacity: solved && !it.odd ? 0.5 : 1,
                }}
                onClick={(e) => tap(i, e)}
              >
                {it.text}
              </button>
            );
          })}
        </div>
        {solved && (
          <div className="wm-fade">
            <div style={{ ...S.feedback, color: C.green }}>
              {Object.keys(wrong).length === 0 ? "Spotted it. " : "There it is. "}
              <span style={{ color: C.cream, opacity: 0.9 }}>{r.note}</span>
            </div>
            <button className="wm-btn" style={{ marginTop: "1rem" }} onClick={next}>
              {round + 1 >= rounds.length ? "See your score" : "Next round"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/* WordHunt — every word in a passage is tappable; find every target word. */
function WordHunt({ passage, refText, targets, findLabel, note, onComplete }) {
  const tokens = passage.split(/(\s+)/);
  const clean = (w) => w.toLowerCase().replace(/[^a-z֐-׿Ͱ-Ͽ’']/g, "");
  const targetIdx = tokens.map((t, i) => (targets.includes(clean(t)) ? i : -1)).filter((i) => i >= 0);
  const [found, setFound] = useState({});
  const [shake, setShake] = useState(null);
  const [misses, setMisses] = useState(0);
  const complete = Object.keys(found).length === targetIdx.length;
  useOnce(complete, onComplete);

  const tap = (i, e) => {
    e.currentTarget.blur();
    if (complete || found[i]) return;
    if (targetIdx.includes(i)) {
      setFound((f) => ({ ...f, [i]: true }));
    } else {
      setMisses((m) => m + 1);
      setShake(i);
      setTimeout(() => setShake(null), 450);
    }
  };

  return (
    <div style={S.gameBox}>
      <div style={S.progressLabel}>
        {findLabel} · {Object.keys(found).length} of {targetIdx.length} found
      </div>
      <div style={{ ...S.verseText, fontStyle: "normal", fontFamily: "'Spectral', serif" }}>
        {tokens.map((t, i) =>
          /^\s+$/.test(t) ? (
            <span key={i}>{t}</span>
          ) : (
            <button
              key={i}
              className={"wm-word" + (shake === i ? " wm-shake" : "")}
              style={{
                ...S.word,
                color: found[i] ? C.bg : shake === i ? C.red : C.cream,
                background: found[i] ? C.green : "transparent",
              }}
              onClick={(e) => tap(i, e)}
            >
              {t}
            </button>
          )
        )}
      </div>
      <div style={S.verseRef}>{refText}</div>
      {complete && (
        <div className="wm-fade" style={{ ...S.feedback, color: C.green }}>
          All {targetIdx.length} found{misses === 0 ? " — not a single miss." : "."}{" "}
          {note && <span style={{ color: C.cream, opacity: 0.9 }}>{note}</span>}
        </div>
      )}
    </div>
  );
}

/* FlipMatch — memory game. Cards start face down; flip two at a time to find pairs. */
function FlipMatch({ pairs, onComplete }) {
  const [cards] = useState(() =>
    shuffle(pairs.flatMap((p) => [{ key: p.id + "a", id: p.id, text: p.a }, { key: p.id + "b", id: p.id, text: p.b }]))
  );
  const [open, setOpen] = useState([]);
  const [matched, setMatched] = useState({});
  const [tries, setTries] = useState(0);
  const [busy, setBusy] = useState(false);
  const complete = Object.keys(matched).length === pairs.length;
  useOnce(complete, onComplete);

  const flip = (c, e) => {
    e.currentTarget.blur();
    if (busy || matched[c.id] || open.includes(c.key)) return;
    const now = [...open, c.key];
    setOpen(now);
    if (now.length === 2) {
      setTries((t) => t + 1);
      const [x, y] = now.map((k) => cards.find((q) => q.key === k));
      if (x.id === y.id) {
        setMatched((m) => ({ ...m, [x.id]: true }));
        setOpen([]);
      } else {
        setBusy(true);
        setTimeout(() => {
          setOpen([]);
          setBusy(false);
        }, 1100);
      }
    }
  };

  return (
    <div style={S.gameBox}>
      <div style={S.progressLabel}>
        {Object.keys(matched).length} of {pairs.length} pairs · {tries} turns
      </div>
      <div style={S.flipGrid}>
        {cards.map((c) => {
          const up = matched[c.id] || open.includes(c.key);
          return (
            <button
              key={c.key}
              className="wm-option"
              style={{
                ...S.flipCard,
                borderColor: matched[c.id] ? C.green : up ? C.cream : "rgba(212,168,106,0.45)",
                background: up ? "rgba(237,228,207,0.06)" : "rgba(212,168,106,0.08)",
                color: matched[c.id] ? C.green : C.cream,
              }}
              onClick={(e) => flip(c, e)}
            >
              {up ? c.text : <span style={S.flipBack}>?</span>}
            </button>
          );
        })}
      </div>
      {complete && (
        <div className="wm-fade" style={{ ...S.feedback, color: C.green }}>
          All {pairs.length} pairs found in {tries} turns.
        </div>
      )}
    </div>
  );
}



/* ─────────────────────────────────────────────────────────────
   Reader helps (Pathway 04 onward): "By the end" box, nudges,
   "Keep this" lines, Word to know, Words your Bible borrowed.
   ───────────────────────────────────────────────────────────── */

function Know({ items }) {
  return (
    <div style={H.box}>
      <div style={H.label}>By the end of this waymark you’ll know</div>
      {items.map((t, i) => (
        <div key={i} style={H.li}>· {t}</div>
      ))}
    </div>
  );
}

function Nudge({ children }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ margin: "0.4rem 0 0.8rem" }}>
      {!open && (
        <button
          className="wm-btn wm-btn-quiet"
          onClick={(e) => {
            e.currentTarget.blur();
            setOpen(true);
          }}
        >
          Need a nudge?
        </button>
      )}
      {open && (
        <div className="wm-fade" style={H.nudge}>
          {children}
        </div>
      )}
    </div>
  );
}

function Keep({ children }) {
  return (
    <div style={H.keep}>
      <span style={H.keepLabel}>Keep this · </span>
      {children}
    </div>
  );
}

function WordBox({ word, translit, hebrew, children }) {
  return (
    <div style={H.box}>
      <div style={H.label}>Word to know</div>
      <div style={hebrew ? S.hebrewWord : S.greekWord}>{word}</div>
      <div style={H.translit}>{translit}</div>
      <div style={H.body}>{children}</div>
    </div>
  );
}

function Borrowed({ word, translit, pagan, hebrewWord, hebrew }) {
  return (
    <div style={{ ...H.box, borderColor: "rgba(201,122,106,0.55)" }}>
      <div style={{ ...H.label, color: C.red }}>Words your Bible borrowed</div>
      <div style={S.greekWord}>{word}</div>
      <div style={H.translit}>{translit}</div>
      <div style={H.body}>
        <strong style={H.strong}>What it meant to the Greeks:</strong> {pagan}
      </div>
      <div style={H.body}>
        <strong style={H.strong}>The Hebrew it was made to stand for:</strong> {hebrewWord}
      </div>
      <div style={H.body}>
        <strong style={H.strong}>What the Hebrew actually says:</strong> {hebrew}
      </div>
    </div>
  );
}

const H = {
  box: { margin: "1.2rem 0", padding: "1rem 1.1rem", border: "1px solid rgba(212,168,106,0.4)", borderRadius: "12px", background: "rgba(212,168,106,0.04)" },
  label: { fontFamily: "'Fraunces', serif", fontStyle: "italic", color: C.amber, fontSize: "0.9rem", marginBottom: "0.5rem" },
  li: { fontSize: "1rem", lineHeight: 1.6, opacity: 0.9 },
  nudge: { padding: "0.8rem 1rem", borderLeft: "2px solid " + C.olive, fontSize: "1rem", lineHeight: 1.65, opacity: 0.92 },
  keep: { margin: "1rem 0", padding: "0.7rem 1rem", borderLeft: "2px solid " + C.green, fontSize: "1rem", lineHeight: 1.65 },
  keepLabel: { fontFamily: "'Fraunces', serif", fontStyle: "italic", color: C.green },
  translit: { fontFamily: "'Fraunces', serif", fontStyle: "italic", color: C.cream, opacity: 0.85, margin: "0.1rem 0 0.5rem" },
  body: { fontSize: "1rem", lineHeight: 1.65, opacity: 0.9, marginBottom: "0.4rem" },
  strong: { color: C.amber, fontWeight: 500 },
};

/* ─────────────────────────────────────────────────────────────
   Styles
   ───────────────────────────────────────────────────────────── */

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..700;1,9..144,300..700&family=Spectral:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Noto+Serif+Hebrew:wght@400;600&display=swap');
@keyframes wmFadeUp { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
@keyframes wmShake { 0%,100% { transform: translateX(0); } 20% { transform: translateX(-7px); } 40% { transform: translateX(7px); } 60% { transform: translateX(-5px); } 80% { transform: translateX(5px); } }
.wm-fade { animation: wmFadeUp 0.6s ease both; }
.wm-shake { animation: wmShake 0.45s ease; }
.wm-wrong { border-color: ${C.red} !important; color: ${C.red} !important; }
.wm-btn { font-family: 'Spectral', serif; font-size: 1rem; color: ${C.amber}; background: transparent; border: 1px solid ${C.amber}; border-radius: 999px; padding: 0.6rem 1.4rem; cursor: pointer; transition: background 0.2s, color 0.2s; }
.wm-btn:hover:not(:disabled) { background: ${C.amber}; color: ${C.bg} !important; }
.wm-btn:disabled { cursor: default; }
.wm-btn-quiet { opacity: 0.7; font-size: 0.92rem; }
.wm-spot:disabled { cursor: default; }
.wm-word { font: inherit; cursor: pointer; border: none; border-radius: 4px; padding: 0 0.12rem; transition: background 0.2s, color 0.2s; }
.wm-word:hover { background: rgba(212,168,106,0.12); }
.wm-option, .wm-card, .wm-chip, .wm-bucket { font-family: 'Spectral', serif; cursor: pointer; transition: background 0.2s, border-color 0.2s; }
.wm-option:hover:not(:disabled), .wm-card:hover:not(:disabled), .wm-chip:hover, .wm-bucket:hover { background: rgba(212,168,106,0.08); }
.wm-option:disabled, .wm-card:disabled { cursor: default; }
`;

const S = {
  page: {
    minHeight: "100vh",
    background:
      "radial-gradient(ellipse at top left, rgba(212,168,106,0.07), transparent 55%), radial-gradient(ellipse at bottom right, rgba(127,184,143,0.05), transparent 55%), " +
      C.bg,
    color: C.cream,
    fontFamily: "'Spectral', serif",
    position: "relative",
    overflowX: "hidden",
  },
  grain: {
    position: "fixed",
    inset: 0,
    pointerEvents: "none",
    opacity: 0.06,
    backgroundImage:
      "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
    zIndex: 1,
  },
  trace: {
    position: "fixed",
    top: 0,
    bottom: 0,
    left: "1.1rem",
    width: "1px",
    background: "linear-gradient(to bottom, transparent, rgba(212,168,106,0.55) 15%, rgba(212,168,106,0.55) 85%, transparent)",
    pointerEvents: "none",
    zIndex: 1,
  },
  wrap: { position: "relative", zIndex: 2, maxWidth: "38rem", margin: "0 auto", padding: "3rem 1.4rem 4rem 2.4rem" },
  header: { marginBottom: "3rem" },
  backLink: { color: C.amber, opacity: 0.75, textDecoration: "none", fontSize: "0.9rem" },
  kicker: { marginTop: "1.6rem", fontFamily: "'Fraunces', serif", fontStyle: "italic", color: C.amber, opacity: 0.85, fontSize: "0.95rem", letterSpacing: "0.02em" },
  h1: { fontFamily: "'Fraunces', serif", fontWeight: 500, fontSize: "2.4rem", lineHeight: 1.15, margin: "0.4rem 0 1.4rem", color: C.cream },
  h1Sub: { display: "block", fontStyle: "italic", fontWeight: 400, color: C.amber, fontSize: "1.7rem", marginTop: "0.3rem" },
  h2: { fontFamily: "'Fraunces', serif", fontWeight: 500, fontSize: "1.45rem", lineHeight: 1.3, margin: "0.3rem 0 1.1rem", color: C.cream },
  p: { fontSize: "1.06rem", lineHeight: 1.75, opacity: 0.9, margin: "0 0 1rem" },
  em: { fontFamily: "'Fraunces', serif", fontStyle: "italic", color: C.amber },
  step: { marginBottom: "3.2rem", paddingTop: "1.6rem", borderTop: "1px solid rgba(212,168,106,0.18)" },
  stepHead: { display: "flex", alignItems: "baseline", gap: "0.8rem" },
  stepNum: { fontFamily: "'Fraunces', serif", fontSize: "1.6rem", color: C.amber },
  stepLabel: { textTransform: "uppercase", letterSpacing: "0.16em", fontSize: "0.78rem", opacity: 0.75 },
  stepDone: { color: C.green, marginLeft: "auto" },
  eyebrow: { fontFamily: "'Fraunces', serif", fontStyle: "italic", color: C.amber, opacity: 0.8, fontSize: "0.95rem", marginTop: "0.3rem" },
  quote: { margin: "1.2rem 0 1.4rem", padding: "0.4rem 0 0.4rem 1.2rem", borderLeft: "2px solid " + C.amber },
  quoteText: { fontFamily: "'Fraunces', serif", fontStyle: "italic", fontSize: "1.12rem", lineHeight: 1.65, color: C.cream },
  quoteCite: { marginTop: "0.5rem", color: C.amber, fontSize: "0.92rem" },
  feedback: { fontSize: "1rem", lineHeight: 1.65, margin: "0.6rem 0 0.4rem" },
  gameBox: { margin: "1.2rem 0 0.6rem", padding: "1.2rem", border: "1px solid rgba(212,168,106,0.25)", borderRadius: "14px", background: "rgba(13,20,15,0.6)" },
  cardGrid: { display: "grid", gap: "0.9rem", margin: "1rem 0" },
  card: { display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "0.3rem", width: "100%", textAlign: "left", padding: "1rem 1.1rem", borderRadius: "12px", border: "1px solid", background: "transparent", color: C.cream },
  cardLetter: { fontFamily: "'Fraunces', serif", color: C.amber, fontSize: "0.9rem" },
  cardTitle: { fontFamily: "'Fraunces', serif", fontSize: "1.15rem", color: C.cream },
  cardBody: { fontSize: "1rem", lineHeight: 1.6, opacity: 0.85 },
  questionBox: { margin: "1rem 0 1.6rem" },
  questionPrompt: { fontFamily: "'Fraunces', serif", fontSize: "1.12rem", marginBottom: "0.8rem", color: C.cream },
  option: { display: "flex", gap: "0.7rem", alignItems: "baseline", width: "100%", textAlign: "left", padding: "0.8rem 1rem", margin: "0 0 0.6rem", borderRadius: "10px", border: "1px solid rgba(212,168,106,0.4)", background: "transparent", color: C.cream, fontSize: "1rem", lineHeight: 1.55 },
  optionLetter: { fontFamily: "'Fraunces', serif", color: C.amber },
  score: { fontFamily: "'Fraunces', serif", fontStyle: "italic", color: C.amber, opacity: 0.85 },
  timeline: { borderLeft: "1px solid rgba(212,168,106,0.4)", marginLeft: "0.4rem", padding: "0.2rem 0 0.2rem 1.2rem", marginBottom: "1rem" },
  timelineEmpty: { fontStyle: "italic", opacity: 0.55, fontSize: "0.95rem" },
  timelineItem: { position: "relative", display: "flex", gap: "0.6rem", marginBottom: "0.8rem" },
  timelineDot: { position: "absolute", left: "-1.55rem", top: "0.45rem", width: "0.6rem", height: "0.6rem", borderRadius: "50%", background: C.green },
  timelineText: { fontSize: "1rem", lineHeight: 1.5 },
  timelineReward: { fontFamily: "'Fraunces', serif", fontStyle: "italic", color: C.amber, fontSize: "0.88rem", opacity: 0.9 },
  poolWrap: { marginTop: "0.4rem" },
  poolLabel: { fontFamily: "'Fraunces', serif", fontStyle: "italic", color: C.amber, opacity: 0.8, fontSize: "0.92rem", margin: "0.4rem 0 0.7rem" },
  progressTrack: { height: "4px", borderRadius: "4px", background: "rgba(212,168,106,0.18)", overflow: "hidden" },
  progressFill: { height: "100%", background: C.amber, transition: "width 0.4s ease" },
  progressLabel: { fontSize: "0.85rem", opacity: 0.7, margin: "0.5rem 0 1rem" },
  verseText: { fontFamily: "'Fraunces', serif", fontStyle: "italic", fontSize: "1.12rem", lineHeight: 1.7, color: C.cream },
  blank: { display: "inline-block", minWidth: "4.2rem", textAlign: "center", borderBottom: "1px solid", fontStyle: "normal", fontWeight: 500 },
  verseRef: { color: C.amber, fontSize: "0.9rem", margin: "0.4rem 0 1rem" },
  optionRow: { display: "flex", gap: "0.8rem", flexWrap: "wrap" },
  pill: { minWidth: "6rem" },
  chipPool: { display: "flex", flexWrap: "wrap", gap: "0.55rem" },
  chip: { padding: "0.5rem 0.9rem", borderRadius: "999px", border: "1px solid", color: C.cream, fontSize: "0.95rem" },
  bucketRow: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.8rem", marginTop: "1rem" },
  bucket: { display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "0.2rem", minHeight: "9rem", padding: "0.9rem", borderRadius: "12px", border: "1.5px solid", background: "transparent", color: C.cream, textAlign: "left" },
  bucketLabel: { fontFamily: "'Fraunces', serif", fontSize: "1.1rem" },
  bucketSub: { fontSize: "0.85rem", opacity: 0.7, fontStyle: "italic" },
  bucketItems: { display: "flex", flexDirection: "column", gap: "0.25rem", marginTop: "0.5rem" },
  bucketItem: { fontSize: "0.9rem", lineHeight: 1.4 },
  spot: { font: "inherit", fontStyle: "inherit", padding: "0 0.15rem", border: "none", borderBottom: "1.5px dashed", borderRadius: "3px", cursor: "pointer" },
  hebrewBanner: { fontFamily: "'Noto Serif Hebrew', serif", fontSize: "2.6rem", color: C.amber, textAlign: "center", direction: "rtl", margin: "0.6rem 0 0.2rem" },
  hebrewWord: { fontFamily: "'Noto Serif Hebrew', serif", fontSize: "1.7rem", color: C.amber, direction: "rtl", lineHeight: 1.3 },
  greekWord: { fontFamily: "'Spectral', serif", fontSize: "1.5rem", color: C.amber, lineHeight: 1.3 },
  bucketRef: { fontFamily: "'Fraunces', serif", fontStyle: "italic", color: C.amber, fontSize: "0.82rem" },
  pairCol: { display: "flex", flexDirection: "column", gap: "0.55rem", marginBottom: "1.1rem" },
  pairCard: { fontFamily: "'Spectral', 'Noto Serif Hebrew', serif", width: "100%", textAlign: "left", padding: "0.75rem 0.95rem", borderRadius: "10px", border: "1px solid", background: "transparent", color: C.cream, fontSize: "0.98rem", lineHeight: 1.5 },
  pairRef: { display: "block", fontFamily: "'Fraunces', serif", fontStyle: "italic", color: C.amber, fontSize: "0.85rem", marginTop: "0.2rem" },
  finish: { marginTop: "1rem", padding: "1.8rem 1.4rem", border: "1px solid rgba(212,168,106,0.4)", borderRadius: "16px", background: "rgba(212,168,106,0.04)" },
  nextBox: { marginTop: "1.6rem" },
  nextLink: { display: "inline-block", marginTop: "0.3rem", fontFamily: "'Fraunces', serif", fontSize: "1.15rem", color: C.amber, textDecoration: "none" },
  footer: { marginTop: "3rem", textAlign: "center" },
  recapTag: { display: "inline-block", marginTop: "0.6rem", padding: "0.15rem 0.6rem", border: "1px solid rgba(169,178,122,0.6)", borderRadius: "999px", color: "#a9b27a", fontSize: "0.8rem", fontStyle: "italic" },
  oddGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.6rem" },
  oddCard: { minHeight: "4.2rem", padding: "0.7rem 0.8rem", borderRadius: "12px", border: "1px solid", background: "transparent", fontSize: "0.98rem", lineHeight: 1.45, textAlign: "center" },
  word: { display: "inline", lineHeight: 2 },
  flipGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.6rem" },
  flipCard: { minHeight: "5rem", padding: "0.6rem", borderRadius: "12px", border: "1px solid", fontSize: "0.95rem", lineHeight: 1.4, textAlign: "center" },
  flipBack: { fontFamily: "'Fraunces', serif", fontSize: "1.6rem", color: C.amber, opacity: 0.7 },
  speaker: { fontFamily: "'Fraunces', serif", fontStyle: "italic", fontSize: "1.12rem", lineHeight: 1.75, color: C.cream, margin: "0 0 0.9rem" },
};
