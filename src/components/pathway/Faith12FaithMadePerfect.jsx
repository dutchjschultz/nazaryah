import React, { useState, useRef, useEffect } from "react";

/* ─────────────────────────────────────────────────────────────
   Faith Made Perfect — Faith Alone (Pathway 13)
   Waymark 12 · Justified by His Blood, Saved by His Life
   Route: src/pages/pathway/faith-made-perfect/waymark-12.astro
   ───────────────────────────────────────────────────────────── */

const C = {
  bg: "#0d140f",
  amber: "#d4a86a",
  cream: "#ede4cf",
  green: "#7fb88f",
  red: "#c97a6a",
  olive: "#a9b27a",
};

const STORAGE_KEY = "pathway_13_waymark12_faith_made_perfect";

const META = {
  n: 12,
  title: "Justified by His Blood, Saved by His Life",
  key: STORAGE_KEY,
  next: null,
  know: [
    "Everything from the eleven waymarks, walked back through",
    "The answer to Riddle No. 13, with everything you now know",
    "What changes when the bread is passed",
  ],
};

function Intro() {
  return (
    <>
      <p style={S.p}>
        You started at Melchizedek’s table, with bread and wine and a church that pours the
        cup and never passes the bread. You’ve walked through Moses’ steady hands, Luther’s
        added word, James’ dead belief, Israel’s fall in the wilderness, and the seven
        letters to him that overcometh.
      </p>
      <p style={S.p}>
        This last waymark walks back through all of it — one game for each waymark — then
        the riddle again, a final sort, and the words Yahuah Himself has been saying the
        whole time.
      </p>
    </>
  );
}

function Finish() {
  return (
    <>
      <h2 style={S.h2}>Faith made perfect.</h2>
      <p style={S.p}>
        Yahuah opens the door by the blood of the Lamb He provided, and no work of man can
        open it. Belief walks through — not a mind persuaded, but emunah, steadiness that
        holds up its hands until the light goes down. Then the bread is passed: every word
        from His mouth, walked out by His Ruach, to the end. That is how Abraham’s belief was
        made perfect, and that is how yours will be.
      </p>
      <BlockQuote cite="Revelation 14:12">
        Here is the patience of the saints: here are they that keep the commandments of
        Elohim, and the faith of Yahushua.
      </BlockQuote>
      <BlockQuote cite="Revelation 22:14">
        Blessed are they that do his commandments, that they may have right to the tree of
        life, and may enter in through the gates into the city.
      </BlockQuote>
    </>
  );
}

const R1_OPTIONS = ["The cup — the door", "The bread — the walk"];

const R1_LINES = [
  { ref: "Exodus 12:13", before: "And when I see the ", fill: "blood", after: ", I will pass over you", answer: "The cup — the door", note: "The blood on the doorposts." },
  { ref: "Deuteronomy 8:3", before: "Man doth not live by bread only, but by every ", fill: "word", after: " that proceedeth out of the mouth of Yahuah", answer: "The bread — the walk", note: "Living on His words." },
  { ref: "Luke 22:20", before: "This cup is the new testament in my ", fill: "blood", after: ", which is shed for you.", answer: "The cup — the door", note: "The cup is the blood." },
  { ref: "John 4:34", before: "My meat is to ", fill: "do the will", after: " of him that sent me", answer: "The bread — the walk", note: "Food is doing His will." },
];

const R2_OPTIONS = [
  { id: "door", label: "Done at the door" },
  { id: "ahead", label: "Still ahead" },
];

const R2_SEGMENTS = [
  "“",
  { id: "s1", text: "Being now justified by his blood", answer: "door", note: "Now — by the blood." },
  ", we shall be saved from wrath through him… ",
  { id: "s2", text: "we were reconciled to Elohim by the death of his Son", answer: "door", note: "Past — by His death." },
  ", much more, being reconciled, ",
  { id: "s3", text: "we shall be saved by his life", answer: "ahead", note: "Future — by His life." },
  ".”",
];

const R3_PAIRS = [
  { id: "a", a: "believed", b: "Exodus 14:31" },
  { id: "b", a: "steady", b: "Exodus 17:12" },
  { id: "c", a: "faithful in all mine house", b: "Numbers 12:7" },
  { id: "d", a: "Amen", b: "Deuteronomy 27:15" },
];

const R4_OPTIONS = [
  { id: "greek", label: "In Paul’s Greek" },
  { id: "added", label: "Added by Luther" },
];

const R4_SEGMENTS = [
  "“",
  { id: "s1", text: "A man is justified", answer: "greek", note: "Paul’s words." },
  " ",
  { id: "s2", text: "without the works of the law,", answer: "greek", note: "Paul’s words — about the door." },
  " ",
  { id: "s3", text: "alone", answer: "added", note: "Luther, 1522." },
  " ",
  { id: "s4", text: "through faith", answer: "greek", note: "Paul’s words." },
  ".”",
];

const R5_OPTIONS = ["Not what opens the door", "What the delivered walk in"];

const R5_LINES = [
  { ref: "Titus 3:5", before: "Not by ", fill: "works", after: " of righteousness which we have done", answer: "Not what opens the door", note: "His mercy saved us." },
  { ref: "Titus 3:8", before: "…careful to maintain good ", fill: "works", after: ".", answer: "What the delivered walk in", note: "Same chapter." },
  { ref: "Titus 2:14", before: "…a peculiar people, zealous of good ", fill: "works", after: ".", answer: "What the delivered walk in", note: "Redeemed, then zealous." },
  { ref: "2 Timothy 1:9", before: "…not according to our ", fill: "works", after: ", but according to his own purpose and grace", answer: "Not what opens the door", note: "The calling was His." },
];

const R6_PAIRS = [
  { id: "a", top: "“By faith Abraham, when he was tried, offered up Isaac”", topRef: "Hebrews 11:17", bottom: "“Abraham… justified by works, when he had offered Isaac”", bottomRef: "James 2:21" },
  { id: "b", top: "“By faith the harlot Rahab perished not… when she had received the spies”", topRef: "Hebrews 11:31", bottom: "“Rahab… justified by works, when she had received the messengers”", bottomRef: "James 2:25" },
];

const R7_PAIRS = [
  { id: "a", a: "gnōsis, to the Gnostics", b: "secret knowing, whatever your life looks like" },
  { id: "b", a: "yada, in Jeremiah 22:16", b: "judging the cause of the poor" },
  { id: "c", a: "1 John 2:3", b: "we know Him if we keep His commandments" },
];

const R8_BUCKETS = [
  { id: "caesar", label: "Caesar’s good news", sub: "euangelion in Rome", color: "#c97a6a" },
  { id: "isaiah", label: "Isaiah’s good news", sub: "besorah", color: "#7fb88f" },
];

const R8_ITEMS = [
  { id: "1", text: "The birthday of “the god” Augustus", ref: "Priene, 9 BC", bucket: "caesar" },
  { id: "2", text: "“Thy Elohim reigneth!”", ref: "Isaiah 52:7", bucket: "isaiah" },
  { id: "3", text: "Nothing asked but praise", ref: "the emperor cult", bucket: "caesar" },
  { id: "4", text: "“Proclaim liberty to the captives”", ref: "Isaiah 61:1", bucket: "isaiah" },
];

const R9_ROUNDS = [
  {
    prompt: "1 Corinthians 10: which one is NOT true of Israel after the blood?",
    items: [
      { text: "They all passed through the sea" },
      { text: "They all ate the same spiritual meat" },
      { text: "They all entered the land", odd: true },
      { text: "They all drank the same spiritual drink" },
    ],
    note: "All were delivered; “with many of them Elohim was not well pleased: for they were overthrown in the wilderness.”",
  },
];

const R10_PASSAGE =
  "To him that overcometh will I give to eat of the tree of life… He that overcometh shall not be hurt of the second death… To him that overcometh will I give to eat of the hidden manna… And he that overcometh, and keepeth my works unto the end, to him will I give power over the nations… He that overcometh, the same shall be clothed in white raiment… Him that overcometh will I make a pillar in the temple of my Elohim… To him that overcometh will I grant to sit with me in my throne.";

const R11_OPTIONS = ["Believe", "Obey"];

const R11_LINES = [
  { ref: "Hebrews 5:9", before: "He became the author of eternal salvation unto all them that ", fill: "obey", after: " him", answer: "Obey", note: "hypakouō." },
  { ref: "John 3:36", before: "He that ", fill: "believeth", after: " on the Son hath everlasting life", answer: "Believe", note: "pisteuō — the door." },
  { ref: "John 3:36", before: "…and he that ", fill: "believeth not", after: " the Son shall not see life", answer: "Obey", note: "The KJV says “believeth not,” but the Greek is apeitheō: he that obeys not. Same verse, both words." },
  { ref: "Acts 5:32", before: "…the Holy Ruach, whom Elohim hath given to them that ", fill: "obey", after: " him.", answer: "Obey", note: "The Ruach is given to the obedient." },
];

const RIDDLE_CARDS = [
  {
    title: "Belief alone, finished at once",
    body: "Deliverance is complete the moment one believes.",
    correct: false,
    feedback: "Paul said “we shall be saved,” James said “not by faith only,” and Yahushua said “unto the end.” You’ve now seen it from eleven sides.",
  },
  {
    title: "Works first, blood to fill the gaps",
    body: "A man earns his way, and the blood covers what he lacks.",
    correct: false,
    feedback: "The blood comes first: “being now justified by his blood.” No work opens the door.",
  },
  {
    title: "The cup, then the bread",
    body: "Deliverance begins at the blood and finishes in the walk.",
    correct: true,
    feedback: "Justified by His blood, saved by His life (Romans 5:9–10). Not by faith only (James 2:24). He that endures unto the end (Matthew 24:13). Bread and wine, from Melchizedek on.",
  },
];

const GREAT_BUCKETS = [
  { id: "word", label: "Written in the Word", sub: "Scripture and its Hebrew", color: "#7fb88f" },
  { id: "out", label: "Brought in from outside", sub: "creeds, pulpits, and Greek baggage", color: "#c97a6a" },
];

const GREAT_ITEMS = [
  { id: "1", text: "“Not by faith only”", ref: "James 2:24", bucket: "word" },
  { id: "2", text: "“Alone” in Romans 3:28", ref: "Luther, 1522", bucket: "out" },
  { id: "3", text: "“By works was faith made perfect”", ref: "James 2:22", bucket: "word" },
  { id: "4", text: "“James is an epistle of straw”", ref: "Luther, 1522", bucket: "out" },
  { id: "5", text: "“He that shall endure unto the end, the same shall be saved”", ref: "Matthew 24:13", bucket: "word" },
  { id: "6", text: "“Faith is the alone instrument of justification”", ref: "Westminster, 1646", bucket: "out" },
  { id: "7", text: "“Unto all them that obey him”", ref: "Hebrews 5:9", bucket: "word" },
  { id: "8", text: "“Once saved, always saved”", ref: "the pulpit", bucket: "out" },
  { id: "9", text: "Emunah — steady hands until the going down of the sun", ref: "Exodus 17:12", bucket: "word" },
  { id: "10", text: "Pistis — a mind persuaded by proof", ref: "the Greek schools", bucket: "out" },
  { id: "11", text: "Knowing Him is judging the cause of the poor", ref: "Jeremiah 22:16", bucket: "word" },
  { id: "12", text: "Secret knowing saves, whatever your life looks like", ref: "the Gnostics", bucket: "out" },
  { id: "13", text: "The good news: “Thy Elohim reigneth!”", ref: "Isaiah 52:7", bucket: "word" },
  { id: "14", text: "The good news: the birthday of the god", ref: "Priene, 9 BC", bucket: "out" },
  { id: "15", text: "Victory is what lasts — netsach", ref: "1 Samuel 15:29", bucket: "word" },
  { id: "16", text: "Victory is a goddess handing you the win", ref: "Nike, Athens", bucket: "out" },
  { id: "17", text: "The times of restitution of all things", ref: "Acts 3:21", bucket: "word" },
  { id: "18", text: "The world reborn from fire, again and again", ref: "the Stoics", bucket: "out" },
];

const SHIFTS = [
  {
    title: "From a prayer prayed once to a belief that holds steady.",
    body: "You no longer measure your belief by a moment you can point to. You measure it the way Scripture does: by hands still held up. Emunah is not a decision you made years ago. It is what you are doing today.",
  },
  {
    title: "From “nothing I do matters” to “keepeth my works unto the end.”",
    body: "The door is still all His. No work of yours opened it. But now you read the walk as the road through the door, not an extra you can skip. What you do tomorrow is part of how your deliverance is finished.",
  },
  {
    title: "From knowing facts to knowing Him.",
    body: "When someone asks whether you know where you’d go, you have a better answer than a formula. You know Him the way Jeremiah and John said: by keeping His commandments and judging the cause of the poor.",
  },
  {
    title: "From a ticket to a road.",
    body: "Israel was delivered and still fell, and Paul says that was written for you. That isn’t fear. It is a map. You know the road has a wilderness, and you know the One who walks it with you.",
  },
  {
    title: "From fearing the walk to eating the bread He sets out.",
    body: "The commandments stop feeling like a burden laid on top of deliverance. They are the bread on the table Yahuah set. Melchizedek brought out both. Now you can take both.",
  },
];

const HIS_WORDS = [
  { text: "And when I see the blood, I will pass over you.", cite: "Exodus 12:13" },
  { text: "Come, buy wine and milk without money and without price… hearken diligently unto me, and eat ye that which is good… hear, and your soul shall live.", cite: "Isaiah 55:1–3" },
  { text: "Obey my voice, and I will be your Elohim, and ye shall be my people: and walk ye in all the ways that I have commanded you, that it may be well unto you.", cite: "Jeremiah 7:23" },
  { text: "And I will put my spirit within you, and cause you to walk in my statutes, and ye shall keep my judgments, and do them.", cite: "Ezekiel 36:27" },
  { text: "Stand ye in the ways, and see, and ask for the old paths, where is the good way, and walk therein, and ye shall find rest for your souls.", cite: "Jeremiah 6:16" },
];

function getSteps() {
  return [
    {
      recap: 1,
      label: "Cup or Bread?",
      eyebrow: "Waymark 1 — Melchizedek’s Table",
      heading: "Fill each blank, then say: the cup, or the bread?",
      game: { type: "sort", items: R1_LINES, options: R1_OPTIONS },
    },
    {
      recap: 2,
      label: "Three Tenses",
      eyebrow: "Waymark 2 — Romans 5:9–10",
      heading: "Done at the door, or still ahead?",
      game: { type: "spot", segments: R2_SEGMENTS, options: R2_OPTIONS, restoredNote: "Justified and reconciled at the door. Saved by His life, still ahead." },
    },
    {
      recap: 3,
      label: "The Root Aman",
      eyebrow: "Waymark 3 — Hands Steady Until Dusk",
      heading: "Flip two at a time. Pair each aman word with its verse.",
      game: { type: "flip", pairs: R3_PAIRS },
    },
    {
      recap: 4,
      label: "The Added Word",
      eyebrow: "Waymark 4 — Romans 3:28",
      heading: "One more time: which word isn’t Paul’s?",
      game: { type: "spot", segments: R4_SEGMENTS, options: R4_OPTIONS, restoredNote: "“Therefore we conclude that a man is justified by faith without the deeds of the law.” No “alone.”" },
    },
    {
      recap: 5,
      label: "Two Kinds of Works",
      eyebrow: "Waymark 5 — Titus",
      heading: "Which kind of works is each verse about?",
      game: { type: "sort", items: R5_LINES, options: R5_OPTIONS },
    },
    {
      recap: 6,
      label: "Same Deed",
      eyebrow: "Waymark 6 — Hebrews 11 and James 2",
      heading: "Match each “by faith” with the same act “by works.”",
      game: { type: "match", pairs: R6_PAIRS, topLabel: "Hebrews 11", bottomLabel: "Tap the same act in James 2", quote: false },
    },
    {
      recap: 7,
      label: "Knowing Him",
      eyebrow: "Waymark 7 — Gnōsis and yada",
      heading: "Flip two at a time. Pair each one with its meaning.",
      game: { type: "flip", pairs: R7_PAIRS },
    },
    {
      recap: 8,
      label: "Whose Good News?",
      eyebrow: "Waymark 8 — The Good News of a King",
      heading: "Caesar’s, or Isaiah’s?",
      game: { type: "buckets", items: R8_ITEMS, buckets: R8_BUCKETS },
    },
    {
      recap: 9,
      label: "After the Blood",
      eyebrow: "Waymark 9 — The Wilderness",
      heading: "Tap the one that isn’t true.",
      game: { type: "odd", rounds: R9_ROUNDS },
    },
    {
      recap: 10,
      label: "Him That Overcometh",
      eyebrow: "Waymark 10 — Revelation 2–3",
      heading: "Find every “overcometh.”",
      game: {
        type: "hunt",
        passage: R10_PASSAGE,
        refText: "Revelation 2:7, 11, 17, 26; 3:5, 12, 21",
        targets: ["overcometh"],
        findLabel: "Overcometh",
        note: "Seven letters, seven promises, one condition.",
      },
    },
    {
      recap: 11,
      label: "Believe or Obey?",
      eyebrow: "Waymark 11 — The Bread Passed",
      heading: "Fill each blank. Watch John 3:36 closely.",
      game: { type: "sort", items: R11_LINES, options: R11_OPTIONS },
    },
    {
      recap: 2,
      label: "The Riddle Again",
      eyebrow: "Riddle No. 13, Faith Alone",
      heading: "Romans 5:9–10, James 2:24, Matthew 24:13. Now what must be true?",
      body: (
        <p style={S.p}>
          You answered this riddle at Waymark 2. Answer it again, with everything you know
          now.
        </p>
      ),
      game: { type: "cards", cards: RIDDLE_CARDS },
    },
    {
      label: "The Great Sort",
      eyebrow: "Waymark 12 — The final exam",
      heading: "Eighteen things you’ve heard. Which are written?",
      body: (
        <p style={S.p}>
          Everything you’ve walked through comes down to this. Sort each one: is it written
          in the Word, or was it brought in from outside?
        </p>
      ),
      game: { type: "buckets", items: GREAT_ITEMS, buckets: GREAT_BUCKETS },
    },
    {
      label: "So What Changes?",
      eyebrow: "Waymark 12 — The heart of it",
      heading: "You have the picture now. Here’s what it does.",
      body: (
        <>
          <p style={S.p}>
            You’ve seen the table set with both, belief that holds steady, the word that was
            added, the nation that fell, and the seven letters to him that overcometh. The
            question now isn’t what you know. It’s what changes.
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


export default function Faith12FaithMadePerfect() {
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
          <a href="/pathway/faith-made-perfect" style={S.backLink}>
            ← Faith Made Perfect
          </a>
          <div style={S.kicker}>Pathway 13 · Faith Made Perfect · Faith Alone</div>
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
                <a href={"/pathway/faith-made-perfect/waymark-" + META.next.n} style={S.nextLink}>
                  Waymark {META.next.n} · {META.next.title} →
                </a>
              </div>
            )}
            {!META.next && (
              <div style={S.nextBox}>
                <a href="/pathway/faith-made-perfect" style={S.nextLink}>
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
