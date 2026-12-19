// roadGames 1219 V4.jsx
// V4 (Dutch 1219): new game, one wrong word: a trap stands in for the true word, and the player picks it out and locks it in.
// V3: a wrong pair in flip match stays open four seconds; right and wrong colors are a clear green and a clear red.
// V2: odd one out and guess the Greek or Hebrew now shuffle their choices each time.
// V1: the Pathway games, made to keep score. Timeline, verse builder and two
// buckets can be rearranged until the player locks the answer in.
import React,{useState,useRef,useEffect} from "react";
const C = {
  bg: "#0d140f",
  amber: "#d4a86a",
  cream: "#ede4cf",
  green: "#8fd18a",
  red: "#f26b5b",
  olive: "#a9b27a",
};
export const bus={miss(){}};const MISS=()=>bus.miss();
function Game({spec,onComplete,fed}){const {type,...p}=spec;const X={timeline:TimelineGame,sort:SortTheVerses,buckets:TwoBuckets,match:MatchThePair,guess:GuessTheGreek,spot:SpotTheName,builder:VerseBuilder,odd:OddOneOut,hunt:WordHunt,wrong:WrongWord,flip:FlipMatch}[type];return <X {...p} fed={fed} onComplete={onComplete}/>}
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

/* Arrange first, then lock it in: timeline, verse builder, two buckets. */
function LockBtn({ready,onClick,children}){return <button className="wm-btn lockbtn" disabled={!ready} onClick={onClick}>{children||'Lock in my answer'}</button>}

function TimelineGame({events,onComplete,fed}){
  const [order,setOrder]=useState(()=>{let s=shuffle(events.map(e=>e.id)),t=0;const good=events.map(e=>e.id).join();while((s.join()===good||s[0]===events[0].id)&&t++<20)s=shuffle(s);return s});
  const [drag,setDrag]=useState(null),[locked,setLocked]=useState(false);
  const box=useRef(null),dr=useRef(null);
  useOnce(locked,onComplete);
  const first=events[0].id,last=events[events.length-1].id,pin=id=>fed&&!locked&&(id===first||id===last);
  useEffect(()=>{if(fed&&!locked)setOrder(o=>[first,...o.filter(x=>x!==first&&x!==last),last])},[fed]);
  const E=id=>events.find(e=>e.id===id);
  const put=(id,to)=>setOrder(o=>{const lo=fed?1:0,hi=o.length-1-(fed?1:0);to=Math.max(lo,Math.min(hi,to));const from=o.indexOf(id);if(from===to)return o;const n=o.filter(x=>x!==id);n.splice(to,0,id);return n});
  const down=(id,e)=>{if(locked||pin(id)||e.button>0||e.target.closest('.mv'))return;if(e.pointerType!=='mouse'&&!e.target.closest('.grip'))return;e.preventDefault();dr.current=id;setDrag(id);box.current.setPointerCapture(e.pointerId)};
  const move=e=>{if(!dr.current)return;if(e.clientY>innerHeight-60)scrollBy(0,10);else if(e.clientY<60)scrollBy(0,-10);const rows=[...box.current.children];let to=0;for(const r of rows){if(r.dataset.id===dr.current)continue;const b=r.getBoundingClientRect();if(e.clientY>b.top+b.height/2)to++}put(dr.current,to)};
  const up=()=>{dr.current=null;setDrag(null)};
  const lock=()=>{if(order.some((id,i)=>id!==events[i].id))MISS();setLocked(true)};
  return <div style={S.gameBox}>
    <div style={S.poolLabel}>{locked?'Your timeline':'First at the top, last at the bottom.'}</div>
    <div ref={box} className={'tl'+(drag?' dragging':'')} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
      {order.map((id,i)=>{const ok=events[i].id===id;return <div key={id} data-id={id} className={'tlrow'+(drag===id?' held':'')+(locked?ok?' good':' wrong':'')+(pin(id)?' pin':'')} onPointerDown={e=>down(id,e)}>
        <span className="grip" aria-hidden="true">{locked||pin(id)?i+1:<svg viewBox="0 0 16 24" width="16" height="24"><g fill="currentColor"><circle cx="4" cy="5" r="2"/><circle cx="12" cy="5" r="2"/><circle cx="4" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="4" cy="19" r="2"/><circle cx="12" cy="19" r="2"/></g></svg>}</span>
        <span className="tltext">{E(id).text}{locked&&ok&&<i>{E(id).reward}</i>}</span>
        {!locked&&!pin(id)&&<span className="mvs"><button className="mv" aria-label={'Move up: '+E(id).text} disabled={i===(fed?1:0)} onClick={()=>put(id,i-1)}>▲</button><button className="mv" aria-label={'Move down: '+E(id).text} disabled={i===order.length-1-(fed?1:0)} onClick={()=>put(id,i+1)}>▼</button></span>}
      </div>})}
    </div>
    {!locked&&<LockBtn ready onClick={lock}/>}
    {locked&&order.some((id,i)=>id!==events[i].id)&&<div className="wm-fade"><div style={{...S.poolLabel,marginTop:'1.2rem'}}>The right order</div><ol className="tlans">{events.map(e=><li key={e.id}>{e.text} <i>{e.reward}</i></li>)}</ol></div>}
  </div>}

function VerseBuilder({pieces,refText,onComplete,fed}){
  const [pool]=useState(()=>{let s=shuffle(pieces.map((_,i)=>i)),t=0;while(s[0]===0&&t++<20)s=shuffle(s);return s});
  const [seq,setSeq]=useState([]),[locked,setLocked]=useState(false);
  useOnce(locked,onComplete);
  useEffect(()=>{if(fed&&!locked)setSeq([0,1])},[fed]);
  const held=i=>fed&&i<2;
  return <div style={S.gameBox}>
    <div className="tray2">{seq.length?seq.map((i,k)=><button key={i} className={'wm-chip ph'+(locked?i===k?' good':' wrong':'')} disabled={locked||held(i)} aria-label={'Take back: '+pieces[i]} onClick={()=>setSeq(s=>s.filter(x=>x!==i))}>{pieces[i]}</button>):<span style={{opacity:.6}}>Your verse builds here. Tap a phrase to add it, and tap it again to take it back.</span>}</div>
    {!locked&&<div style={{...S.chipPool,marginTop:'1rem'}}>{pool.filter(i=>!seq.includes(i)).map(i=><button key={i} className="wm-chip ph" onClick={()=>setSeq(s=>[...s,i])}>{pieces[i]}</button>)}</div>}
    {!locked&&<LockBtn ready={seq.length===pieces.length} onClick={()=>{if(seq.some((x,k)=>x!==k))MISS();setLocked(true)}}/>}
    {locked&&<div className="wm-fade" style={{...S.verseText,marginTop:'1rem'}}>“{pieces.join(' ')}”<div style={S.verseRef}>{refText}</div></div>}
  </div>}

/* WrongWord — a trap word stands in for the first place the true word appears. Pick it out, then lock it in. */
const bare=w=>w.toLowerCase().replace(/[^a-z]/g,'');
function WrongWord({passage,refText,from,to,onComplete,fed}){
  const [words]=useState(()=>{let hit=false;return passage.split(/\s+/).map(t=>{if(hit||bare(t)!==bare(from))return{t};hit=true;return{t:t.replace(new RegExp(from,'i'),to),was:t,trap:true}})});
  const [sel,setSel]=useState(-1),[locked,setLocked]=useState(false);
  useOnce(locked,onComplete);
  const [gone]=useState(()=>{const o=shuffle(words.map((w,i)=>i).filter(i=>!words[i].trap));return new Set(o.slice(0,Math.floor(o.length*2/3)))});
  const out=i=>fed&&gone.has(i);
  useEffect(()=>{if(fed&&gone.has(sel))setSel(-1)},[fed]);
  const strip=w=>w.replace(/^[^A-Za-z]+|[.,;:?!)]+$/g,'');
  const trap=words.find(w=>w.trap);
  return <div style={S.gameBox}>
    <div style={{...S.verseText,fontStyle:'normal',fontFamily:"'Spectral', serif"}}>{words.map((w,i)=>{const on=sel===i,right=locked&&w.trap,bad=locked&&on&&!w.trap;return <React.Fragment key={i}>{i?' ':''}<button className="wm-word" aria-pressed={on} disabled={locked||out(i)} style={{...S.word,color:right||bad||on?C.bg:C.cream,background:right?C.green:bad?C.red:on?C.amber:'transparent',opacity:!locked&&out(i)?0.3:1,textDecoration:!locked&&out(i)?'line-through':'none'}} onClick={()=>setSel(i)}>{w.t}</button></React.Fragment>})}</div>
    <div style={S.verseRef}>{refText}</div>
    {!locked&&<LockBtn ready={sel>=0} onClick={()=>{if(!words[sel].trap)MISS();setLocked(true)}}/>}
    {locked&&<div className="wm-fade" style={{...S.feedback,color:C.green}}>The wrong word was “{strip(trap.t)}.” The verse says “{strip(trap.was)}.”</div>}
  </div>}

function TwoBuckets({items,buckets,onComplete,fed}){
  const [list]=useState(()=>shuffle(items)),[at,setAt]=useState({}),[locked,setLocked]=useState(false);
  useOnce(locked,onComplete);
  const given=fed?list.slice(0,2).map(x=>x.id):[];
  useEffect(()=>{if(fed&&!locked)setAt(a=>({...a,...Object.fromEntries(list.slice(0,2).map(x=>[x.id,x.bucket]))}))},[fed]);
  return <div style={S.gameBox}>
    {list.map(it=><div key={it.id} className={'bk'+(locked?at[it.id]===it.bucket?' good':' wrong':'')}><div>{it.text}{locked&&it.ref&&<i> {it.ref}</i>}</div>
      <div className="bkb">{buckets.map(b=>{const on=at[it.id]===b.id;return <button key={b.id} className={'wm-chip'+(on?' on':'')+(locked&&b.id===it.bucket?' good':'')} aria-pressed={on} disabled={locked||given.includes(it.id)} onClick={()=>setAt(a=>({...a,[it.id]:b.id}))}>{b.label}</button>})}</div></div>)}
    {!locked&&<LockBtn ready={Object.keys(at).length===items.length} onClick={()=>{if(items.some(x=>at[x.id]!==x.bucket))MISS();setLocked(true)}}/>}
  </div>}

function SortTheVerses({ items, options, onComplete, fed }) {
  const [current, setCurrent] = useState(0);
  const [results, setResults] = useState([]);
  const [picked, setPicked] = useState(null);
  const [finished, setFinished] = useState(false);
  const [lost,setLost]=useState(false);
  useOnce(finished||lost, onComplete);

  const item = items[current];
  const [sets]=useState(()=>items.map(x=>x.o?shuffle(x.o):options));
  const opts=sets[current].filter((o,k,a)=>!fed||o===item.answer||a.filter(z=>z!==item.answer).indexOf(o)>0);
  const answered = picked !== null;
  const score = results.filter((r) => r === "correct").length;

  const choose = (opt, e) => {
    e.currentTarget.blur();
    if (answered) return;
    setPicked(opt);
    setResults((r) => [...r, opt === item.answer ? "correct" : "wrong"]);if(opt!==item.answer){MISS();setLost(true)}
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
                ...S.blank,...(item.whole?{display:"none"}:{}),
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
            {opts.map((opt) => {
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
              <button className="wm-btn" hidden={lost} style={{ marginTop: "1rem" }} onClick={next}>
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
      setMisses((n) => n + 1);MISS();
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

function GuessTheGreek({ before, after, refText, fill, options: options0, onComplete, fed }) {
  const [options] = useState(() => shuffle(options0));
  const [picked, setPicked] = useState(null);
  const [shake, setShake] = useState(null);
  const answered = picked !== null;
  useOnce(answered, onComplete);
  const correctIdx = options.findIndex((o) => o.correct);

  const choose = (i, e) => {
    e.currentTarget.blur();
    if (answered) return;
    if (!options[i].correct) {
      setShake(i);MISS();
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
          if(fed&&!answered&&i===options.findIndex(z=>!z.correct))return null;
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
              <span style={o.hebrew || /[\u0590-\u05ff]/.test(o.word) ? S.hebrewWord : S.greekWord}>{o.word}</span>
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

function SpotTheName({ segments, onComplete, restoredNote, fed }) {
  const spots = segments.filter((seg) => typeof seg !== "string");
  const [sets]=useState(()=>Object.fromEntries(spots.map(x=>[x.id,shuffle(x.o)])));
  const [active, setActive] = useState(null);
  const [assigned, setAssigned] = useState({});
  const [shake, setShake] = useState(null);
  const [shown,setShown]=useState({});
  const complete = Object.keys(assigned).length === spots.length;
  useOnce(complete, onComplete);

  const choose = (opt, e) => {
    e.currentTarget.blur();
    const seg = spots.find((x) => x.id === active);
    if (!seg) return;
    if (opt !== seg.o[0]) {
      setShake(seg.id);MISS();
      setTimeout(() => setShake(null), 500);
    }
    if(opt!==seg.o[0]){const rest=spots.filter(x=>x.id!==seg.id&&!assigned[x.id]);setShown(Object.fromEntries(rest.map(x=>[x.id,1])));setAssigned(a=>({...a,[seg.id]:opt,...Object.fromEntries(rest.map(x=>[x.id,x.o[0]]))}))}
    else setAssigned((a) => ({ ...a, [seg.id]: opt }));
    setActive(null);
  };

  

  return (
    <div style={S.gameBox}>
      <div style={S.verseText}>
        {segments.map((seg, i) => {
          if (typeof seg === "string") return <span key={i}>{seg}</span>;
          const got = assigned[seg.id];
          const right = got && got === seg.o[0];
          const struck=false;
          return (
            <button
              key={i}
              className={"wm-spot" + (shake === seg.id ? " wm-shake" : "")}
              disabled={!!got}
              style={{
                ...S.spot,
                color: got&&!shown[seg.id] ? (right ? C.green : C.red) : C.amber,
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
          {sets[active].filter((o,k,arr)=>{const sg=spots.find(x=>x.id===active);return !fed||o===sg.o[0]||arr.filter(z=>z!==sg.o[0]).indexOf(o)>0}).map((o) => (
            <button key={o} className="wm-btn" style={S.pill} onClick={(e) => choose(o, e)}>
              {o}
            </button>
          ))}
        </div>
      )}

      <div style={{ marginTop: "0.8rem" }}>
        {spots
          .filter((seg) => assigned[seg.id])
          .map((seg) => (
            <div key={seg.id} className="wm-fade" style={{ ...S.feedback, color: shown[seg.id]?C.amber:assigned[seg.id] === seg.o[0] ? C.green : C.red }}>
              “{seg.text.trim()}” — {seg.o[0]}.{" "}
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

/* OddOneOut — each round shows four items; tap the one that doesn't belong. */
function OddOneOut({ rounds: rounds0, onComplete, fed }) {
  const [rounds] = useState(() => rounds0.map((x) => ({ ...x, items: shuffle(x.items) })));
  const [round, setRound] = useState(0);
  const [wrong, setWrong] = useState({});
  const [solved, setSolved] = useState(false);
  const [finished, setFinished] = useState(false);
  const [firstTry, setFirstTry] = useState(0);
  const [lost,setLost]=useState(false);
  useOnce(finished||lost, onComplete);
  const r = rounds[round];

  const tap = (i, e) => {
    e.currentTarget.blur();
    if (solved || wrong[i]) return;
    if (r.items[i].odd) {
      setSolved(true);
      if (Object.keys(wrong).length === 0) setFirstTry((n) => n + 1);
    } else {
      setWrong((w) => ({ ...w, [i]: true }));MISS();setLost(true);setSolved(true);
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
            if(fed&&!solved&&i===r.items.findIndex(z=>!z.odd))return null;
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
            <button className="wm-btn" hidden={lost} style={{ marginTop: "1rem" }} onClick={next}>
              {round + 1 >= rounds.length ? "See your score" : "Next round"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/* WordHunt — every word in a passage is tappable; find every target word. */
function WordHunt({ passage, refText, targets, findLabel, note, onComplete, fed }) {
  const tokens = passage.split(/(\s+)/);
  const clean = (w) => w.toLowerCase().replace(/[^a-z֐-׿Ͱ-Ͽ’']/g, "");
  const targetIdx = tokens.map((t, i) => (targets.includes(clean(t)) ? i : -1)).filter((i) => i >= 0);
  const [found, setFound] = useState({});
  const [shake, setShake] = useState(null);
  const [misses, setMisses] = useState(0);
  const [bad,setBad]=useState(null);
  const complete = Object.keys(found).length === targetIdx.length;
  useOnce(complete, onComplete);

  const dim=i=>fed&&!targetIdx.includes(i)&&(i/2|0)%4!==1;
  const tap = (i, e) => {
    e.currentTarget.blur();
    if (complete || found[i]) return;
    if (targetIdx.includes(i)) {
      setFound((f) => ({ ...f, [i]: true }));
    } else {
      setMisses((m) => m + 1);MISS();setBad(i);setFound(Object.fromEntries(targetIdx.map(t=>[t,true])));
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
              className={"wm-word" + (shake === i ? " wm-shake" : "")} disabled={dim(i)}
              style={{
                ...S.word,
                color: found[i] ? C.bg : bad === i ? C.red : C.cream,
                background: found[i] ? C.green : "transparent",
                opacity: dim(i)?0.3:1,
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
          {bad!==null?"The answer is marked in green.":targetIdx.length>1?`All ${targetIdx.length} found.`:"Found it."}{" "}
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
        setBusy(true);MISS();
        setTimeout(() => {
          setOpen([]);
          setBusy(false);
        }, 4000);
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
const CSS = `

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
export {Game,CSS,shuffle};
