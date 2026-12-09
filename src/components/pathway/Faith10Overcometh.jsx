import React, { useState, useRef, useEffect } from "react";

/* ─────────────────────────────────────────────────────────────
   Faith Made Perfect — Faith Alone (Pathway 13)
   Waymark 10 · To Him That Overcometh
   Route: src/pages/pathway/faith-made-perfect/waymark-10.astro
   ───────────────────────────────────────────────────────────── */

const C = {
  bg: "#0d140f",
  amber: "#d4a86a",
  cream: "#ede4cf",
  green: "#7fb88f",
  red: "#c97a6a",
  olive: "#a9b27a",
};

const STORAGE_KEY = "pathway_13_waymark10_overcometh";

const META = {
  n: 10,
  title: "To Him That Overcometh",
  key: STORAGE_KEY,
  next: { n: 11, title: "The Bread Passed" },
  know: [
    "What “victory” meant to the Greeks, and what it means in Hebrew",
    "What sits on both sides of “even our faith” in 1 John 5:4",
    "What all seven letters in Revelation promise, and to whom",
  ],
};

function Intro() {
  return (
    <>
      <p style={S.p}>
        “This is the victory that overcometh the world, even our faith” (1 John 5:4). The
        pulpit reads it as belief alone wins: believe, and the victory is yours.
      </p>
      <p style={S.p}>
        But “victory” is a borrowed word too, and John wrote that verse in the middle of a
        sentence about commandments. Then Revelation gives seven letters, and every one of
        them ends the same way.
      </p>
    </>
  );
}

function Finish() {
  return (
    <>
      <h2 style={S.h2}>Victory is what lasts to the end.</h2>
      <p style={S.p}>
        The Greeks’ Nike handed the win to whoever she favored. The Hebrew netsach is
        endurance — the thing that lasts. John’s “victory” sits between “keep his
        commandments” and “he that believeth,” and all seven letters in Revelation give
        their promise “to him that overcometh.” To Thyatira the Master spells it out: “he
        that overcometh, and keepeth my works unto the end.”
      </p>
      <BlockQuote cite="Revelation 21:7">
        He that overcometh shall inherit all things; and I will be his Elohim, and he shall
        be my son.
      </BlockQuote>
    </>
  );
}

const NIKE_OPTIONS = [
  { word: "νίκη", translit: "nikē — as John used it", gloss: "standing firm to the end — the Hebrew netsach, what lasts", correct: true, feedback: "John’s victory is not a prize dropped on the favored side. It is the overcoming of the one “born of Elohim” — the one who, two verses earlier, keeps His commandments. Hebrew victory, netsach, is endurance." },
  { word: "νίκη", translit: "nikē — as Athens used it", gloss: "a win handed down by the winged goddess to the side she favors", correct: false, feedback: "" },
];

const JOHN5_OPTIONS = [
  { id: "keep", label: "Keeping" },
  { id: "believe", label: "Believing" },
];

const JOHN5_SEGMENTS = [
  "“By this we know that we love the children of Elohim, when we love Elohim, and ",
  { id: "k1", text: "keep his commandments", answer: "keep", note: "This is how we know we love." },
  ". For this is the love of Elohim, that we ",
  { id: "k2", text: "keep his commandments", answer: "keep", note: "Loving Elohim is defined as keeping." },
  ": and ",
  { id: "k3", text: "his commandments are not grievous", answer: "keep", note: "Not a burden to the one born of Him." },
  ". For whatsoever is born of Elohim overcometh the world: and this is the victory that overcometh the world, even ",
  { id: "b1", text: "our faith", answer: "believe", note: "Belief — sitting right after the commandments." },
  ". Who is he that overcometh the world, but ",
  { id: "b2", text: "he that believeth that Yahushua is the Son of Elohim", answer: "believe", note: "The Son of Elohim — not Elohim the Son." },
  "?”",
];

const LETTER_PAIRS = [
  { id: "a", a: "Ephesus", b: "to eat of the tree of life" },
  { id: "b", a: "Smyrna", b: "not hurt of the second death" },
  { id: "c", a: "Pergamos", b: "hidden manna and a white stone" },
  { id: "d", a: "Thyatira", b: "power over the nations — to him that keepeth my works unto the end" },
  { id: "e", a: "Sardis", b: "white raiment, a name not blotted out" },
  { id: "f", a: "Philadelphia", b: "a pillar in the temple of my Elohim" },
  { id: "g", a: "Laodicea", b: "to sit with me in my throne" },
];

const MSS_BUCKETS = [
  { id: "all", label: "In every manuscript", sub: "the oldest Greek copies too", color: "#7fb88f" },
  { id: "tr", label: "Received Text only", sub: "the Greek behind the KJV", color: "#d4a86a" },
];

const MSS_ITEMS = [
  { id: "1", text: "Ephesus — “I know thy works”", ref: "Revelation 2:2", bucket: "all" },
  { id: "2", text: "Smyrna — “I know thy works, and tribulation”", ref: "Revelation 2:9", bucket: "tr" },
  { id: "3", text: "Pergamos — “I know thy works, and where thou dwellest”", ref: "Revelation 2:13", bucket: "tr" },
  { id: "4", text: "Thyatira — “I know thy works”", ref: "Revelation 2:19", bucket: "all" },
  { id: "5", text: "Sardis — “I know thy works”", ref: "Revelation 3:1", bucket: "all" },
  { id: "6", text: "Philadelphia — “I know thy works”", ref: "Revelation 3:8", bucket: "all" },
  { id: "7", text: "Laodicea — “I know thy works”", ref: "Revelation 3:15", bucket: "all" },
];

const REV226_PIECES = [
  "And he that overcometh,",
  "and keepeth my works",
  "unto the end,",
  "to him will I give",
  "power over the nations:",
];

const RECAP_QUESTIONS = [
  {
    prompt: "The Hebrew word netsach, rendered “victory” in Isaiah 25:8, means…",
    options: [
      { text: "A goddess’s favor", correct: false, feedback: "That is Nike. Netsach means endurance, what lasts." },
      { text: "Endurance — what lasts to the end", correct: true, feedback: "Right. It is also “the Strength of Israel” (1 Samuel 15:29)." },
      { text: "A sudden win", correct: false, feedback: "Netsach is what lasts: endurance, perpetuity." },
    ],
  },
  {
    prompt: "In 1 John 5:2–5, how many times does John say “keep his commandments”?",
    options: [
      { text: "None", correct: false, feedback: "Twice, in verses 2 and 3, right before “even our faith.”" },
      { text: "Once", correct: false, feedback: "Twice, in verses 2 and 3." },
      { text: "Twice — right before “this is the victory”", correct: true, feedback: "Right. The victory sits between the commandments and belief." },
    ],
  },
  {
    prompt: "How many of the seven letters in Revelation end with a promise “to him that overcometh”?",
    options: [
      { text: "All seven", correct: true, feedback: "Right. Every one, on every manuscript reading." },
      { text: "Only Laodicea", correct: false, feedback: "All seven (Revelation 2:7, 11, 17, 26; 3:5, 12, 21)." },
      { text: "None — overcoming is optional", correct: false, feedback: "All seven end with it." },
    ],
  },
];

function getSteps() {
  return [
    {
      label: "Borrowed: nikē",
      eyebrow: "Waymark 10 — 1 John 5:4",
      heading: "Which kind of victory did John mean?",
      body: (
        <>
          <Borrowed
            word="νίκη"
            translit="nikē — your Bible renders it “victory”"
            pagan="Nike was the winged goddess of victory. Athens built her a temple at the gate of the Acropolis in the 420s BC, and Rome worshiped her as Victoria. She flew down and handed the win to the side she favored. The New Testament uses this exact word only once, in 1 John 5:4."
            hebrewWord="netsach (נֵצַח) — endurance, what lasts. “The Strength of Israel will not lie” (1 Samuel 15:29). “He will swallow up death in victory” (Isaiah 25:8), which Paul quotes in 1 Corinthians 15:54."
            hebrew="Hebrew victory is not a prize handed down. It is the thing that outlasts — the one who stands at the end."
          />
          <p style={S.p}>Same Greek word, two meanings. Pick the one John meant.</p>
        </>
      ),
      game: {
        type: "guess",
        before: "For whatsoever is born of Elohim overcometh the world: and this is the ",
        after: " that overcometh the world, even our faith.",
        refText: "1 John 5:4",
        fill: "victory (nikē)",
        options: NIKE_OPTIONS,
      },
      after: (
        <Keep>
          Overcoming is enduring. That is why Yahushua tied the finish to the end: “he that
          shall endure unto the end, the same shall be saved.”
        </Keep>
      ),
    },
    {
      label: "Read the Whole Sentence",
      eyebrow: "Waymark 10 — 1 John 5:2–5",
      heading: "Tap each phrase. Is it keeping, or believing?",
      body: (
        <p style={S.p}>
          The pulpit quotes “even our faith” by itself. Here is the whole passage it sits in.
        </p>
      ),
      game: {
        type: "spot",
        segments: JOHN5_SEGMENTS,
        options: JOHN5_OPTIONS,
        restoredNote: "Three phrases of keeping, two of believing — and the victory sits right between them.",
      },
      after: (
        <Keep>
          The victory that overcomes the world belongs to the one born of Elohim, and John
          has just told you what that one does: he keeps the commandments, and they are not
          grievous to him.
        </Keep>
      ),
    },
    {
      label: "Seven Letters",
      eyebrow: "Waymark 10 — Revelation 2–3",
      heading: "Flip two at a time. Pair each church with its promise.",
      body: (
        <p style={S.p}>
          Every letter to the seven churches ends with a promise, and every promise is to the
          same person: “him that overcometh.”
        </p>
      ),
      game: { type: "flip", pairs: LETTER_PAIRS },
      after: (
        <Keep>
          Seven letters, seven promises, one condition. Not one of them is promised to “him
          that believed once.”
        </Keep>
      ),
    },
    {
      label: "Manuscript Witness",
      eyebrow: "Waymark 10 — “I know thy works”",
      heading: "Which letters say “I know thy works” in every copy?",
      body: (
        <>
          <p style={S.p}>
            In your KJV, all seven letters open with “I know thy works.” The oldest Greek
            copies have it in five of them. Sort each letter.
          </p>
          <Nudge>
            In the older copies, two letters open with something else on the Master’s mind:
            one church’s tribulation and poverty, and another church that lived “where
            Satan’s seat is.”
          </Nudge>
        </>
      ),
      game: { type: "buckets", items: MSS_ITEMS, buckets: MSS_BUCKETS },
      after: (
        <Keep>
          Read the oldest copies or the Received Text — works are named in at least five
          letters, and “to him that overcometh” stands in all seven. The truth here does not
          lean on a disputed reading.
        </Keep>
      ),
    },
    {
      label: "Unto the End",
      eyebrow: "Waymark 10 — Revelation 2:26",
      heading: "Rebuild the promise to Thyatira.",
      body: (
        <p style={S.p}>
          One letter spells out exactly what overcoming means.
        </p>
      ),
      game: {
        type: "builder",
        pieces: REV226_PIECES,
        refText: "Revelation 2:26",
        note: "Overcoming and keeping His works unto the end are one thing.",
      },
    },
    {
      label: "Recap",
      eyebrow: "Waymark 10 — Lock it in",
      heading: "Three questions before you move on.",
      game: { type: "recap", questions: RECAP_QUESTIONS },
    },
  ];
}


export default function Faith10Overcometh() {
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
