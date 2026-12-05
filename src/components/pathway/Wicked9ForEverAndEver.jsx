import React, { useState, useRef, useEffect } from "react";

/* ─────────────────────────────────────────────────────────────
   The Wicked Consumed — Hell (Pathway 04)
   Waymark 9 · For Ever and Ever
   Route: src/pages/pathway/the-wicked-consumed/waymark-9.astro
   ───────────────────────────────────────────────────────────── */

const C = {
  bg: "#0d140f",
  amber: "#d4a86a",
  cream: "#ede4cf",
  green: "#7fb88f",
  red: "#c97a6a",
  olive: "#a9b27a",
};

const META = { n: 9, title: "For Ever and Ever", comp: "Wicked9ForEverAndEver", key: "pathway_04_waymark9_for_ever_and_ever", next: { n: 10, title: "Saved, Yet So as by Fire" } };
const DESC = "Everlasting destruction, smoke for ever and ever, everlasting chains — the hardest verses, checked word by word against the prophets they came from.";

function Intro() {
  return (
    <>
      <p style={S.p}>
        Now for the hardest verses. “Everlasting destruction.” “The smoke of their
        torment ascendeth up for ever and ever.” “Everlasting chains.” These are the
        lines that keep the doctrine alive.
      </p>
      <p style={S.p}>
        Every one of them leans on an Old Testament picture or a Greek word. Check
        each one at the source.
      </p>
      <LearnBox
        items={[
          "What Paul meant by “everlasting destruction”",
          "Where John found the smoke that rises for ever and ever",
          "Why even the “everlasting chains” have an end, and what Revelation says is gone at the last",
        ]}
      />
    </>
  );
}

function Finish() {
  return (
    <>
      <h2 style={S.h2}>Everlasting means the end is never undone.</h2>
      <p style={S.p}>
        Paul wrote everlasting <em style={S.em}>destruction</em>. John borrowed
        Isaiah’s smoke over Edom — and Edom is not burning. Jude’s everlasting chains
        last “unto the judgment.” And at the very end, death itself is destroyed.
        The fire on the wicked ends them. The fire on Yahuah’s people refines them.
      </p>
      <p style={S.p}>Then the Book closes on a world with nothing left burning:</p>
      <BlockQuote cite="Revelation 21:4">
        And Elohim shall wipe away all tears from their eyes; and there shall be no
        more death, neither sorrow, nor crying, neither shall there be any more pain:
        for the former things are passed away.
      </BlockQuote>
    </>
  );
}

const SMOKE_PASSAGE =
  "And the streams thereof shall be turned into pitch, and the dust thereof into brimstone, and the land thereof shall become burning pitch. It shall not be quenched night nor day; the smoke thereof shall go up for ever: from generation to generation it shall lie waste; none shall pass through it for ever and ever… and he shall be tormented with fire and brimstone in the presence of the holy angels, and in the presence of the Lamb: And the smoke of their torment ascendeth up for ever and ever: and they have no rest day nor night.";

const ETERNAL_ITEMS = [
  { before: "And the angels which kept not their first estate… he hath reserved in ", after: " chains under darkness unto the judgment of the great day.", ref: "Jude 6", answer: "aidios", fill: "everlasting (aidios)", note: "Aristotle’s word for without beginning or end — and yet Jude says the chains hold “unto the judgment.” Even these chains reach an end." },
  { before: "Suffering the vengeance of ", after: " fire.", ref: "Jude 7", answer: "aiōnios", fill: "eternal (aiōnios)", note: "Olam’s word — and Sodom is ashes." },
  { before: "And these shall go away into ", after: " punishment: but the righteous into life eternal.", ref: "Matthew 25:46", answer: "aiōnios", fill: "everlasting (aiōnios)", note: "The punishment is death (Romans 6:23), and it is never reversed. Everlasting punishment, not everlasting punishing." },
  { before: "Who shall be punished with ", after: " destruction from the presence of the Master", ref: "2 Thessalonians 1:9", answer: "aiōnios", fill: "everlasting (aiōnios)", note: "Destruction that lasts — like “eternal judgment” (Hebrews 6:2) and “eternal redemption” (Hebrews 9:12), done once with a result that never ends." },
];

const FIRE_ITEMS = [
  { id: "w1", text: "Burn them up… leave them neither root nor branch", bucket: "wicked", ref: "Malachi 4:1" },
  { id: "p1", text: "I will… refine them as silver is refined", bucket: "people", ref: "Zechariah 13:9" },
  { id: "w2", text: "As the fat of lambs… into smoke shall they consume away", bucket: "wicked", ref: "Psalm 37:20" },
  { id: "p2", text: "He is like a refiner’s fire… he shall purify the sons of Levi", bucket: "people", ref: "Malachi 3:2–3" },
  { id: "w3", text: "Fire came down… and devoured them", bucket: "wicked", ref: "Revelation 20:9" },
  { id: "p3", text: "The trial of your faith… though it be tried with fire", bucket: "people", ref: "1 Peter 1:7" },
];

const END_ROUNDS = [
  {
    prompt: "Revelation 21:4. Which is not on John’s list?",
    items: [
      { text: "No more death" },
      { text: "Neither sorrow, nor crying" },
      { text: "A corner where the lost still burn", odd: true },
      { text: "Neither shall there be any more pain" },
    ],
    note: "No more pain — anywhere. That promise can’t stand beside a fire still burning living people.",
  },
  {
    prompt: "What is destroyed at the end? Which is not written?",
    items: [
      { text: "The last enemy that shall be destroyed is death" },
      { text: "The lost are kept alive to suffer", odd: true },
      { text: "Destroy him that had the power of death, that is, the devil" },
      { text: "Death and hell were cast into the lake of fire" },
    ],
    note: "1 Corinthians 15:26; Hebrews 2:14; Revelation 20:14. Death, the grave, and even the devil are destroyed.",
  },
  {
    prompt: "Which of these is not a verse about the end of the wicked?",
    items: [
      { text: "They shall be as though they had not been" },
      { text: "Yet a little while, and the wicked shall not be" },
      { text: "Let the wicked be no more" },
      { text: "The wicked shall live forever in a place apart", odd: true },
    ],
    note: "Obadiah 16; Psalm 37:10; Psalm 104:35. As though they had not been.",
  },
];

const RECAP = [
  {
    prompt: "What did Paul say the wicked are punished with in 2 Thessalonians 1:9?",
    options: [
      { text: "Everlasting torment", correct: false, feedback: "Paul wrote olethros — destruction." },
      { text: "Everlasting destruction", correct: true, feedback: "Right — a destruction never undone." },
      { text: "Everlasting purging", correct: false, feedback: "Paul wrote olethros — destruction." },
    ],
  },
  {
    prompt: "Where did John get the smoke that rises “for ever and ever”?",
    options: [
      { text: "From Isaiah 34, about Edom", correct: true, feedback: "Right — and Edom is not burning today." },
      { text: "From Plato", correct: false, feedback: "From Isaiah 34:10." },
      { text: "John made it up", correct: false, feedback: "From Isaiah 34:10." },
    ],
  },
  {
    prompt: "How long do Jude’s “everlasting chains” hold the angels?",
    options: [
      { text: "Without end", correct: false, feedback: "Jude says “unto the judgment of the great day.”" },
      { text: "Until they repent", correct: false, feedback: "Jude says “unto the judgment of the great day.”" },
      { text: "Unto the judgment of the great day", correct: true, feedback: "Right — Jude 6." },
    ],
  },
];

function getSteps() {
  return [
    {
      label: "Everlasting What?",
      eyebrow: "Waymark 9 — 2 Thessalonians 1:9",
      heading: "Which Greek word did Paul use?",
      body: (
        <>
          <p style={S.p}>
            Paul describes what happens to those who “know not Elohim” when Yahushua
            returns. Guess the word that follows “everlasting.”
          </p>
          <Nudge>Paul uses this word four times. In 1 Thessalonians 5:3 it is “sudden destruction.”</Nudge>
        </>
      ),
      game: {
        type: "guess",
        before: "Who shall be punished with everlasting ",
        after: " from the presence of the Master, and from the glory of his power.",
        refText: "2 Thessalonians 1:9",
        fill: "destruction",
        options: [
          { word: "βάσανος", translit: "basanos", gloss: "torment", correct: false, feedback: "" },
          { word: "ὄλεθρος", translit: "olethros", gloss: "destruction, ruin, death", correct: true, feedback: "Paul wrote olethros — destruction. Everlasting destruction is a destruction that is never undone, just like “eternal judgment” (Hebrews 6:2) and “eternal redemption” (Hebrews 9:12): done once, lasting forever." },
        ],
      },
      after: (
        <WordBox word="ὄλεθρος" translit="olethros">
          Destruction, ruin. Paul uses it for “sudden destruction” (1 Thessalonians
          5:3), for men drowned “in destruction and perdition” (1 Timothy 6:9), and
          for the “destruction of the flesh” (1 Corinthians 5:5). It never means
          living on in pain.
        </WordBox>
      ),
    },
    {
      label: "Isaiah’s Smoke",
      eyebrow: "Waymark 9 — Isaiah 34 and Revelation 14",
      heading: "Find the words John took from Isaiah.",
      body: (
        <p style={S.p}>
          Isaiah 34 is about Edom. Revelation 14 is about those who worship the beast.
          Tap every brimstone, smoke, night, day, and “ever” in both.
        </p>
      ),
      game: {
        type: "hunt",
        passage: SMOKE_PASSAGE,
        refText: "Isaiah 34:9–10; Revelation 14:10–11",
        targets: ["brimstone", "smoke", "night", "day", "ever"],
        findLabel: "Isaiah’s words in John’s vision",
        note: "Same words, same picture. Isaiah used them of Edom, and Edom is not burning today. The smoke is the lasting witness of a judgment that is finished.",
      },
      after: <Keep>John borrowed Isaiah’s smoke. Read Isaiah, and you know how long it burns.</Keep>,
    },
    {
      label: "Two Words",
      eyebrow: "Waymark 9 — Words your Bible borrowed",
      heading: "Aidios or aiōnios?",
      body: (
        <p style={S.p}>
          Each blank is a word the King James renders “eternal” or “everlasting.”
          Guess which Greek word stands behind it.
        </p>
      ),
      game: { type: "sort", items: ETERNAL_ITEMS, options: ["aidios", "aiōnios"] },
      after: (
        <>
          <Borrowed
            greek="ἀΐδιος"
            translit="aidios"
            pagan="Aristotle’s word for what has no beginning and no end"
            hebrew=""
            hebrewTranslit="No Hebrew word stands behind it — Jude chose it himself"
            says="The chains hold “unto the judgment of the great day” (Jude 6). Even Aristotle’s word reaches an end."
          />
          <Keep>Not one “everlasting” on the lost means kept alive. Each one means an end that is never undone.</Keep>
        </>
      ),
    },
    {
      label: "Two Fires",
      eyebrow: "Waymark 9 — Count every case",
      heading: "Which fire is which?",
      body: (
        <p style={S.p}>
          Scripture describes two kinds of fire from Yahuah. Sort these lines into
          the fire that falls on the wicked and the fire that falls on His people.
        </p>
      ),
      game: {
        type: "buckets",
        items: FIRE_ITEMS,
        buckets: [
          { id: "wicked", label: "Fire on the wicked", sub: "It ends them", color: C.red },
          { id: "people", label: "Fire on His people", sub: "It refines them", color: C.green },
        ],
      },
      after: (
        <Keep>
          One fire ends; the other cleans. Neither keeps anyone alive in pain forever.
          Hold on to the second fire — Waymark 10 is about it.
        </Keep>
      ),
    },
    {
      label: "No More Death",
      eyebrow: "Waymark 9 — Revelation’s last word",
      heading: "What is left at the end?",
      body: <p style={S.p}>Three rounds. Tap the line Scripture doesn’t say.</p>,
      game: { type: "odd", rounds: END_ROUNDS },
      after: (
        <>
          <p style={S.p}>
            What about Revelation 20:10, where the devil, the beast, and the false
            prophet are “tormented day and night for ever and ever”? Daniel tells us
            a beast is a kingdom (Daniel 7:17, 23) — a system, not a person. And
            Hebrews 2:14 spells out the devil’s end: destroyed. Revelation’s lake of
            fire is where every enemy, death included, comes to its end. John names
            it himself: “the second death.”
          </p>
          <Keep>At the end there is no more death — not even for the lost.</Keep>
        </>
      ),
    },
    {
      label: "Recap",
      eyebrow: "Waymark 9 — Lock it in",
      heading: "Three questions before you move on.",
      game: { type: "recap", questions: RECAP },
    },
  ];
}

const STORAGE_KEY = META.key;

/* ─────────────────────────────────────────────────────────────
   Reader helps (Pathway 04): "By the end of this waymark you’ll
   know" box, "Need a nudge?" hint, "Keep this" line, "Word to
   know" box, and the card's "Words your Bible borrowed" box.
   ───────────────────────────────────────────────────────────── */

function LearnBox({ items }) {
  return (
    <div style={RS.learn}>
      <div style={RS.label}>By the end of this waymark you’ll know</div>
      {items.map((t, i) => (
        <div key={i} style={RS.learnItem}>
          <span style={{ color: C.amber }}>·</span> {t}
        </div>
      ))}
    </div>
  );
}

function Nudge({ children }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ margin: "0.4rem 0 1rem" }}>
      {!open && (
        <button
          className="wm-btn wm-btn-quiet"
          style={{ fontSize: "0.92rem" }}
          onClick={(e) => {
            e.currentTarget.blur();
            setOpen(true);
          }}
        >
          Need a nudge?
        </button>
      )}
      {open && (
        <div className="wm-fade" style={RS.nudge}>
          <span style={RS.label}>A nudge</span> {children}
        </div>
      )}
    </div>
  );
}

function Keep({ children }) {
  return (
    <div style={RS.keep}>
      <span style={RS.label}>Keep this</span>
      <div style={{ marginTop: "0.3rem" }}>{children}</div>
    </div>
  );
}

function WordBox({ word, translit, hebrew, children }) {
  return (
    <div style={RS.word}>
      <div style={RS.label}>Word to know</div>
      <div style={{ display: "flex", alignItems: "baseline", gap: "0.8rem", flexWrap: "wrap", margin: "0.3rem 0" }}>
        <span style={hebrew ? S.hebrewWord : S.greekWord}>{word}</span>
        <span style={{ ...S.em, fontSize: "1.1rem" }}>{translit}</span>
      </div>
      <div style={{ ...S.p, margin: 0 }}>{children}</div>
    </div>
  );
}

function Borrowed({ greek, translit, pagan, hebrew, hebrewTranslit, says }) {
  return (
    <div style={RS.borrowed}>
      <div style={RS.label}>Words your Bible borrowed</div>
      <div style={{ display: "flex", alignItems: "baseline", gap: "0.8rem", flexWrap: "wrap", margin: "0.4rem 0 0.8rem" }}>
        <span style={S.greekWord}>{greek}</span>
        <span style={{ ...S.em, fontSize: "1.1rem" }}>{translit}</span>
      </div>
      <div style={RS.row}>
        <span style={RS.rowLabel}>What the Greeks meant</span>
        <span>{pagan}</span>
      </div>
      <div style={RS.row}>
        <span style={RS.rowLabel}>The Hebrew word it stood for</span>
        <span>
          {hebrew && <span style={{ ...S.hebrewWord, fontSize: "1.3rem", marginRight: "0.5rem" }}>{hebrew}</span>}
          <em style={S.em}>{hebrewTranslit}</em>
        </span>
      </div>
      <div style={RS.row}>
        <span style={RS.rowLabel}>What the Hebrew says</span>
        <span>{says}</span>
      </div>
    </div>
  );
}

const RS = {
  label: { fontSize: "0.72rem", letterSpacing: "0.22em", textTransform: "uppercase", color: C.amber, opacity: 0.9 },
  learn: { margin: "1.4rem 0 0.4rem", padding: "1rem 1.2rem", border: "1px solid rgba(212,168,106,0.35)", borderRadius: "12px", background: "rgba(212,168,106,0.04)" },
  learnItem: { fontSize: "1rem", lineHeight: 1.6, opacity: 0.92, marginTop: "0.35rem" },
  nudge: { padding: "0.8rem 1rem", borderLeft: "2px solid " + C.olive, background: "rgba(169,178,122,0.06)", fontSize: "1rem", lineHeight: 1.65 },
  keep: { margin: "1.2rem 0 0.4rem", padding: "0.8rem 1rem", borderLeft: "2px solid " + C.green, background: "rgba(127,184,143,0.06)", fontSize: "1.02rem", lineHeight: 1.65 },
  word: { margin: "1.2rem 0 0.6rem", padding: "1rem 1.2rem", border: "1px dashed rgba(212,168,106,0.45)", borderRadius: "12px" },
  borrowed: { margin: "1.4rem 0 0.6rem", padding: "1.1rem 1.2rem", border: "1px solid rgba(201,122,106,0.5)", borderRadius: "12px", background: "rgba(201,122,106,0.05)" },
  row: { display: "flex", flexDirection: "column", gap: "0.15rem", marginBottom: "0.7rem", fontSize: "1rem", lineHeight: 1.6 },
  rowLabel: { fontSize: "0.78rem", letterSpacing: "0.08em", color: C.red, textTransform: "uppercase" },
};

export default function Wicked9ForEverAndEver() {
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
          <a href="/pathway/the-wicked-consumed" style={S.backLink}>
            ← The Wicked Consumed
          </a>
          <div style={S.kicker}>Pathway 04 · The Wicked Consumed</div>
          <h1 style={S.h1}>
            Waymark {META.n}
            <span style={S.h1Sub}>{META.title}</span>
          </h1>
          <Intro />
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
                <a href={"/pathway/the-wicked-consumed/waymark-" + META.next.n} style={S.nextLink}>
                  Waymark {META.next.n} · {META.next.title} →
                </a>
              </div>
            )}
            {!META.next && (
              <div style={S.nextBox}>
                <a href="/pathway/the-wicked-consumed" style={S.nextLink}>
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
