// roadApp 1219 V6.jsx
// V6: manna wording for the wrong-word game.
// V5 (Dutch 1218): find the water before it dries up. The rock hides under one camp and flows only for the first five camps played.
//     A win marks one unplayed camp as dry ground. Reach the rock in time and choose: speak (easier, +2, a miss costs nothing)
//     or strike (harder, +5, a miss costs 5). Replaces "counts double". Bonus questions live in eden-to-patmos-rock.js.
// V4: a place card starts fresh after every full round, and past rounds stay in a Past rounds list. The water from the rock shows itself when its camp is opened.
// V3: more than one place. Each open place has its own camps, multiplier, and saved scores (PLACES in the data file).
// V2: no camp repeats until all 40 are played; then the card is marked Complete and the camps return in a new order.
// V1: the board, the scoring, manna, the pillar of fire, and the score tally.
// Scores are kept in the player's own browser, one key per place (eden_to_patmos_wilderness, eden_to_patmos_eden, ...).
import React from "react";import {createRoot} from "react-dom/client";import {flushSync} from "react-dom";
import {Game,CSS,shuffle,bus} from "./roadGames.jsx";import {S,PLACES} from "../../data/eden-to-patmos.js";import {ROCK} from "../../data/eden-to-patmos-rock.js";
const I={tree:'M30 44V24M30 28l-9-7M30 26l9-8M30 24C12 26 10 12 20 10C24 0 40 2 41 11C52 13 48 27 30 24',ark:'M6 28h48l-7 14H13zM16 28V16h28v12M12 16l18-9 18 9',lad:'M20 44L26 4M40 44L34 4M21 36h18M22 27h16M24 18h12M25 10h10',pyr:'M4 42L26 8l22 34zM26 8l8 34M42 33l6-9 10 18',sea:'M4 42c0-22 4-32 16-36-5 10 0 18 4 36M56 42c0-22-4-32-16-36 5 10 0 18-4 36M27 42l3-12 3 12',tent:'M6 42L30 12l24 30zM30 12v30M30 12V5M22 42l8-14 8 14',mt:'M3 42L22 12l9 13 7-9 19 26zM24 6l4-4M30 8l5-3M18 6l-3-4',riv:'M22 4c-8 10 14 14 4 24-5 6-8 8-8 16M38 4c-8 10 14 14 4 24-5 6-6 8-6 16',wall:'M6 42V16h8v6h8v-6h8v6h8v-6h8v6h8v20zM26 42V32h8v10',tem:'M6 42h48M10 38V20M22 38V20M38 38V20M50 38V20M6 20h48L30 6z',tow:'M14 42h32M17 42V32h26v10M20 32v-9h20v9M23 23v-8h14v8M26 15V7h8v8',isl:'M6 38c8-5 14 3 24-1s16 4 24 0M14 34c4-14 12-20 18-20s10 8 14 20M34 5l2 4M44 8l-2 4M24 7l2 4'};
const PL=[['Eden',1,'tree'],['The Ark',1,'ark'],['Bethel',1,'lad'],['Egypt',2,'pyr'],['The Red Sea',2,'sea'],['The Wilderness',2,'tent'],['Sinai',3,'mt'],['The Jordan',3,'riv'],['Jericho',3,'wall'],['Jerusalem',4,'tem'],['Babylon',4,'tow'],['Patmos',5,'isl']],N=10,FLOW=5,SPEAK=2,STRIKE=5;
let HERE,M,KEY,Q,st;const states={};

export function mount(el,opt={}){
const $=i=>el.querySelector('#'+i),esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
let live=false;
const sty=document.createElement('style');sty.textContent=CSS;document.head.appendChild(sty);
const deal=used=>shuffle([1,2,3,4,5].flatMap(p=>shuffle(Q.map((_,i)=>i).filter(i=>Q[i].p==p)).sort((x,y)=>(used[x]||0)-(used[y]||0)).slice(0,2)));
const fresh=(used={},hist=[],past=[])=>{const lay=deal(used);return{lay,used,hist,past,res:{},miss:{},fed:{},manna:3,m3:1,streak:0,rock:lay[Math.random()*N|0],wet:'',dry:[],bon:0}};
let cur=null,done=false,root=null;
const use=p=>{HERE=p;Q=PLACES[p].q;KEY=(opt.keys&&opt.keys[p])||PLACES[p].key;M=PL.find(x=>x[0]==p)[1];st=states[p]};
for(const p of Object.keys(PLACES)){use(p);st=fresh();
try{const o=JSON.parse(localStorage.getItem(KEY)||'null');if(o&&o.lay?.length==N&&o.lay.every(i=>Q[i])){if(!o.m3){o.manna++;o.m3=1}if(!o.hist){o.hist=o.best!=null?[o.best]:[];o.used=Object.fromEntries(Object.keys(o.res).map(i=>[i,1]))}if(o.wet==null){const k=Object.keys(o.res);o.dry=[];o.bon=0;o.wet=o.rock in o.res?'old':k.length>=FLOW?'dry':''}st=o}}catch(e){}
states[p]=st}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}};
const n=()=>Object.keys(st.res).length,total=()=>Object.values(st.res).reduce((a,b)=>a+b,0)+(st.bon||0),atRock=()=>['found','speak','strike'].includes(st.wet),sg=x=>x>0?'+'+x:x<0?'\u2212'+-x:'0',lit=()=>st.streak>=3;
const fire=()=>{const k=Math.min(st.streak,3);return`<div class="fire ${k>2?'lit':''}" role="img" aria-label="${k} of 3 wins toward the pillar of fire">${[0,1,2].map(i=>`<svg viewBox="0 0 24 32" class="${i<k?'on':''}"><path d="M12 1c2 6 9 9 9 18a9 9 0 0 1-18 0c0-4 2-6 4-9 1 3 2 4 3 4 2-3 2-8 2-13z"/></svg>`).join('')}<span>${k>2?'<b>The pillar of fire is lit.</b> Your next camp is double or nothing.':'Win three in a row to light the pillar of fire.'}</span></div>`};
const left=()=>Q[cur].slip+(st.fed[cur]?{flip:2,match:1}[Q[cur].g.type]||0:0)-(st.miss[cur]||0);
function show(v){for(const x of['home','map','play','end'])$(x).hidden=x!==v;if(v!='play'&&root){root.unmount();root=null}const hd=document.getElementById('wtr-head');if(hd)hd.hidden=v!='home';if(live&&(el.getBoundingClientRect().top<0||el.getBoundingClientRect().top>innerHeight/2))scrollTo(0,Math.max(0,el.getBoundingClientRect().top+scrollY-110));save()}
const all=()=>[...(st.past||[]).flat(),...st.hist];
const avg=h=>Math.round(h.reduce((x,y)=>x+y,0)/h.length);
const laps=()=>Math.min(...Q.map((_,i)=>st.used[i]||0)),walked=()=>Q.filter((_,i)=>(st.used[i]||0)>laps()).length;
const badge=()=>{const l=laps(),w=walked();return`${l?`<p class="done">Complete${l>1?' \u00d7'+l:''}</p>`:''}<small>${l?`Round ${l+1}: ${w} of ${Q.length} camps`:`${w} of ${Q.length} camps walked`}</small>`};
function card(a){use(a);const h=st.hist,g=n(),mid=g>0&&g<N;return`<button class="popen" data-p="${a}">${top(a)}<em>${mid?`Keep going, ${g} of ${N}`:all().length?'Play again':'Play'}</em></button>${badge()}${h.length?stats(h)+`<small>${h.length} game${h.length>1?'s':''} this round</small>`:''}${past()}${mid?`<button class="pover" data-p="${a}">Start over</button>`:''}`}
const stats=h=>`<dl><div><dt>High</dt><dd>${sg(Math.max(...h))}</dd></div><div><dt>Low</dt><dd>${sg(Math.min(...h))}</dd></div><div><dt>Average</dt><dd>${sg(avg(h))}</dd></div></dl>`;
const past=()=>{const P=(st.past||[]).filter(r=>r.length);return P.length?`<details class="past"><summary>Past rounds</summary>${P.map((r,k)=>`<p>Round ${k+1}, ${r.length} game${r.length>1?'s':''}</p>${stats(r)}`).join('')}</details>`:''};
const top=a=>{const [,m,i]=PL.find(x=>x[0]==a);return`<svg viewBox="0 0 60 46" aria-hidden="true"><path d="${I[i]}"/></svg><span>${a}</span><b>×${m}</b>`};
function home(){const here=HERE;$('grid').innerHTML=PL.map(([a])=>PLACES[a]?`<div class="place open">${card(a)}</div>`:`<div class="place">${top(a)}</div>`).join('');
 const op=PL.map(x=>x[0]).filter(a=>PLACES[a]);$('opennote').textContent=`${op.length>1?op.slice(0,-1).join(', ')+' and '+op[op.length-1]+' are':op[0]+' is'} open now. The other places are on the way.`;
 el.querySelectorAll('.popen').forEach(b=>b.onclick=()=>{use(b.dataset.p);if(n()>=N)again();else map()});
 el.querySelectorAll('.pover').forEach(b=>b.onclick=()=>{use(b.dataset.p);if(b.dataset.y){st.hist.push(total()*M);again()}else{if(st.wet=='strike'){st.wet='lost';st.bon=-STRIKE;save()}b.dataset.y=1;b.textContent=`Lock in ${sg(total()*M)} and start over?`}});
 if(here)use(here);show('home')}
function map(){if(atRock())return rock();$('mapt').textContent=HERE;const c=Q.length,g=Math.ceil(c/N);$('mapd').textContent=`${c==100?'A hundred':c==40?'Forty':c} camps, every one about ${PLACES[HERE].about}, dealt ten at a time. No camp comes back until all ${c} have been played, so ${['','one','two','three','four','five','six','seven','eight','nine','ten'][g]||g} games walk the whole place.`;$('score0').innerHTML=sg(total())+`<small>${n()} of ${N} camps</small>`;
 $('beat').textContent=all().length?`High score to beat: ${sg(Math.max(...all()))}`:'';
 $('state').innerHTML=`<span>Manna left: ${st.manna}</span>`+fire()+`<div class="wet ${st.wet}">${wetNote()}</div>`;
 $('camps').innerHTML=st.lay.map(i=>{const r=st.res[i];return`<button class="camp ${r>0?'ok':r!=null&&r<=0?'no':'new'}${i==st.rock&&st.wet&&st.wet!='old'?st.wet=='dry'?' dried':' rock':''}${r==null&&!st.wet&&st.dry.includes(i)?' dry':''}" data-i="${i}" ${r!=null?'disabled':''}><b>${r!=null?sg(r):Q[i].p}</b>${Q[i].c}${i==st.rock&&st.wet=='dry'?'<i>The water was here</i>':r==null&&!st.wet&&st.dry.includes(i)?'<i>Dry ground</i>':''}</button>`}).join('');show('map')}
const wetNote=()=>{const k=FLOW-n();return{'':`<b>The water is hidden.</b> It flows for ${k==1?'only one more camp':`${k} more camps`}.`,won:'<b>You found the water</b> and answered at the rock.',lost:'<b>You found the water,</b> but missed at the rock.',dry:'<b>The water has dried up.</b> Look for it again in your next game.',old:'The water comes back in your next game.'}[st.wet]};
$('camps').onclick=e=>{const b=e.target.closest('button');if(b&&!b.disabled)ask(+b.dataset.i)};
function ask(i){const q=Q[i];cur=i;done=false;bus.miss=()=>{if(done)return;st.miss[cur]=(st.miss[cur]||0)+1;save();bar()};
 $('kind').textContent=`${q.c} · ${q.k} · Worth ${q.p}${lit()?`, double or nothing for ${q.p*2}`:''}`;$('fire2').innerHTML=fire();$('q').textContent=q.q;$('how').textContent=q.h;$('fb').hidden=true;$('act').hidden=false;$('water').hidden=true;$('back').textContent='Back to the camps';
 show('play');head();bar();root=createRoot($('area'));render()}
const render=()=>flushSync(()=>root.render(<Game key={cur} spec={Q[cur].g} fed={!!st.fed[cur]} onComplete={finishOne}/>));
function head(){$('score').innerHTML=sg(total())+`<small>${n()} of ${N} camps</small>`}
function bar(){const q=Q[cur],l=left(),f=q.g.type=='flip';
 $('slips').textContent=f?(l<0?'Out of turns. Finish it and see the answer.':`Wrong turns left: ${l}`):q.g.type=='match'?(l<0?'Missed. Finish it and see the answer.':`Slips left: ${l}`):'';$('slips').className=l<0?'out':'';
 $('manna').textContent=st.fed[cur]?'Manna eaten here':`Eat manna (${st.manna} left)`;$('manna').disabled=!!st.fed[cur]||!st.manna||l<0}
$('manna').onclick=()=>{const q=Q[cur];if(st.fed[cur]||!st.manna||done)return;st.manna--;st.fed[cur]=1;bar();render();
 $('how').textContent={guess:'Manna took away a wrong word.',flip:'Manna gave you two more wrong turns.',match:'Manna gave you one more slip.',spot:'Manna took a wrong choice away from every phrase.',sort:'Manna took a wrong choice away from every line.',timeline:'Manna put the first and last pieces in place.',builder:'Manna placed the first two phrases.',buckets:'Manna answered two lines for you.',odd:'Manna took one away from every round.',hunt:'Manna dimmed most of the wrong words.',wrong:'Manna struck out most of the words that belong.'}[q.g.type];save()};
const link=s=>`<a href="/${S[s][0]}/" target="_blank" rel="noopener">${S[s][1]}</a>`;
function finishOne(){if(done)return;const q=Q[cur],ok=left()>=0;done=true;const hot=lit(),g=ok?q.p*(hot?2:1):hot?0:-q.p;
 st.res[cur]=g;st.streak=ok&&!hot?st.streak+1:0;const last=n()>=N,l0=laps();st.used[cur]=(st.used[cur]||0)+1;if(laps()>l0)st.lap=1;const water=tide(ok);if(last)st.hist.push(total()*M);save();head();$('act').hidden=true;$('fire2').innerHTML=fire();
 const f=$('fb');f.className=ok?'':'bad';f.hidden=false;f.innerHTML=`<h3>${ok?'You won this camp. ':'You lost this camp. '}${sg(g)}</h3>${hot?ok?'<p>Double or nothing, and you took the double. The fire goes back to the start.</p>':'<p>Double or nothing, so you lose no points. The fire goes back to the start.</p>':''}${water}${ok&&lit()?'<p>Three in a row. The pillar of fire is lit, and your next camp is double or nothing.</p>':''}<p>${q.w}</p><p>From the website: ${link(q.s)}</p><button class="go" id="next">${atRock()?'Go to the rock':last?'See the score':'Back to the camps'}</button>`;
 $('next').onclick=()=>last?finish():map()}
// After each camp: is the water here, is the ground marked, or has it dried up?
function tide(ok){if(st.wet)return'';
 if(cur==st.rock){st.wet='found';return'<p class="wetmsg"><b>Water from the rock!</b> You found it before it dried up.</p>'}
 if(n()>=FLOW){st.wet='dry';return`<p class="wetmsg dry"><b>The water has dried up.</b> It was under “${Q[st.rock].c}.”</p>`}
 if(!ok)return'';
 const c=shuffle(st.lay.filter(i=>!(i in st.res)&&i!=st.rock&&!st.dry.includes(i)))[0];if(c==null)return'';
 st.dry.push(c);return`<p class="wetmsg"><b>A clue.</b> There is no water under “${Q[c].c}.” It is marked as dry ground.</p>`}
const SPRING='<svg viewBox="0 0 120 60" aria-hidden="true"><path class="rk" d="M4 58L18 20l22-8 22 6 16 22 10 18z"/><path class="fl" d="M56 24c2 10-2 18 0 34"/><path class="fl f2" d="M62 26c3 12-1 20 1 32"/><g class="dr"><circle cx="58" cy="40" r="2"/><circle cx="63" cy="48" r="1.6"/><circle cx="55" cy="52" r="1.4"/></g></svg>';
// The rock: choose, then one bonus question. The question is picked once and saved, so leaving and coming back does not change it.
function rock(){if(root){root.unmount();root=null}done=false;$('back').textContent='All places';$('act').hidden=true;$('fb').hidden=true;$('fire2').innerHTML='';
 const w=$('water');w.hidden=false;w.innerHTML=SPRING+'<div><b>Water from the rock.</b> You reached it while it was flowing.</div>';
 if(st.wet=='found'){$('kind').textContent='The Rock';$('q').textContent='Will you speak to the rock, or strike it?';$('how').textContent='At Kadesh Moses was told to speak to the rock. He struck it. The water still came, but it cost him the land (Numbers 20:8–12).';
  $('area').innerHTML=`<div class="rockpick"><button id="speak"><b>Speak to the rock</b><span>An easier question. Win ${SPEAK} points, or lose nothing.</span></button><button id="strike"><b>Strike the rock</b><span>A harder question. Win ${STRIKE} points, or lose ${STRIKE}.</span></button></div>`;
  for(const k of['speak','strike'])$(k).onclick=()=>{const L=ROCK[HERE][k],key=i=>k+i;st.bi=shuffle(L.map((_,i)=>i)).sort((x,y)=>(st.used[key(x)]||0)-(st.used[key(y)]||0))[0];st.used[key(st.bi)]=(st.used[key(st.bi)]||0)+1;st.wet=k;save();rock()};
  show('play');head();return}
 const k=st.wet,b=ROCK[HERE][k][st.bi],worth=k=='speak'?SPEAK:STRIKE;let miss=0;bus.miss=()=>{miss++};
 $('kind').textContent=k=='speak'?`You spoke to the rock · Win ${SPEAK}, lose nothing`:`You struck the rock · Win ${STRIKE} or lose ${STRIKE}`;$('q').textContent=b.q;$('how').textContent=b.h;$('area').innerHTML='';show('play');head();
 root=createRoot($('area'));flushSync(()=>root.render(<Game key={k+st.bi} spec={b.g} onComplete={()=>{if(done)return;done=true;const ok=!miss;st.bon=ok?worth:k=='strike'?-STRIKE:0;st.wet=ok?'won':'lost';if(!ok)st.bs=b.s;save();head();
  const f=$('fb');f.className=ok?'':'bad';f.hidden=false;f.innerHTML=`<h3>${ok?`The water flows. ${sg(worth)}`:k=='strike'?`You struck the rock and missed. ${sg(-STRIKE)}`:'You missed, and it cost you nothing.'}</h3><p>${b.w}</p><p>From the website: ${link(b.s)}</p><button class="go" id="next">Back to the camps</button>`;$('next').onclick=map}}/>));
}
function finish(){const s=total(),H=all(),last=H[H.length-2],up=s*M-last,old=H.slice(0,-1),r=Object.values(st.res).filter(x=>x>0).length;$('rank').textContent=r==N?'Ready with an answer, every time':r>=8?'Ready to give an answer':r>=6?'Well along the road':r>=4?'On the road':'Just setting out';$('final').textContent=sg(s*M);$('sum').textContent=`${sg(s)} points, times ${M} for ${HERE}. You won ${r} of ${N} camps.${st.wet=='won'?` The rock gave you ${st.bon} more.`:st.bon<0?` Striking the rock cost you ${-st.bon}.`:''}${old.length?s*M>Math.max(...old)?' That is a new high score!':up>0?` That is ${up} better than your last game.`:'':''}${st.hist.length>1?` High ${sg(Math.max(...st.hist))}, low ${sg(Math.min(...st.hist))}, average ${sg(avg(st.hist))} over ${st.hist.length} games.`:''}${st.lap?` You have walked all ${Q.length} camps of ${HERE}. The place is marked Complete, the camps come back in a new order, and the card starts a new round. This round’s scores stay under Past rounds.`:''}`;if(st.lap){(st.past=st.past||[]).push(st.hist);st.hist=[]}st.lap=0;
 const m=[...new Set(Q.filter((_,i)=>i in st.res&&st.res[i]<=0).map(q=>q.s).concat(st.bs||[]))];$('missw').hidden=!m.length;$('miss').innerHTML=m.map(x=>`<li>${link(x)}</li>`).join('');show('end')}
const again=()=>{st=fresh(st.used,st.hist,st.past||[]);states[HERE]=st;map()};
$('again').onclick=again;$('back').onclick=()=>atRock()?home():n()>=N?finish():map();$('back0').onclick=$('home2').onclick=home;
home();live=true;
return()=>{if(root)root.unmount();sty.remove()};
}
