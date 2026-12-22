// eden-kids game 1221 V1.js
// V1: the kids game. Progress lives in the browser under nazaryah_kids_eden_1. Never rename it.
{const $=i=>document.getElementById('ekg-'+i),KEY='nazaryah_kids_eden_1',SITE='https://nazaryah.com/';
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const fresh=()=>({i:0,res:[],manna:3});
let S=fresh(),best=null,tries,clued,ui;
try{const d=JSON.parse(localStorage.getItem(KEY));if(d){best=d.best??null;if(d.S&&Array.isArray(d.S.res))S=d.S}}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify({S,best}))}catch(e){}};
const total=()=>S.res.reduce((a,b)=>a+b,0);
const el=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e};
const btn=(txt,fn,cls)=>{const b=el('button',cls,txt);b.type='button';b.onclick=fn;return b};
const ready=v=>$('check').disabled=!v;
function paint(){QS.forEach((q,i)=>$('p'+i).classList.toggle('off',!(S.res[i]>0)));
 const n=S.res.filter(x=>x>0).length;$('won').textContent=n===10?'The whole garden is in color!':n?n+' of 10 pieces colored in':'Ten pieces to color in';}

// Each format returns {check(): all right?, keeping the right parts and clearing the wrong ones, show(): put up the full answer}
const F={
 seq(q,box){const right=q.a,bank=shuf(right);while(bank.every((x,i)=>x===right[i]))bank.reverse();let got=[],lock=0;
  const slots=el('div','wrap'+(q.list?' list':''));slots.id='ekg-slots';const b=el('div','wrap');box.append(slots,b);
  const draw=()=>{slots.replaceChildren(...got.map((x,i)=>{const e=btn((q.list?i+1+'. ':'')+x,()=>{got.splice(i,1);draw()},i<lock?'ok':'sel');e.disabled=i<lock;return e}));
   b.replaceChildren(...bank.filter(x=>!got.includes(x)).map(x=>btn(x,()=>{got.push(x);draw()})));ready(got.length===right.length)};draw();
  return{check(){let k=0;while(k<right.length&&got[k]===right[k])k++;const ok=k===right.length;lock=k;if(!ok)got=got.slice(0,k);draw();return ok},show(){got=[...right];lock=got.length;draw()}}},
 pick(q,box){let sel=null;const out=new Set(),c=el('div','col'),bs=shuf(q.a).map(x=>btn(x,()=>{sel=x;draw()}));c.append(...bs);box.append(c);let done=false;
  const draw=()=>{bs.forEach(b=>{const x=b.textContent;b.className=done&&x===q.a[0]?'ok':out.has(x)?'x':x===sel?'sel':'';b.disabled=done||out.has(x)});ready(sel!=null)};draw();
  return{check(){const ok=sel===q.a[0];if(!ok){out.add(sel);sel=null}else done=true;draw();return ok},show(){done=true;draw()}}},
 word(q,box){const words=q.verse.replace(new RegExp('\\b'+q.from+'\\b'),q.to).split(' '),bad=words.findIndex(w=>w.replace(/\W/g,'')===q.to);let sel=-1,done=false;const out=new Set(),p=el('p','verse');
  const bs=words.map((w,i)=>btn(w,()=>{sel=i;draw()},'w'));bs.forEach(b=>p.append(b,' '));box.append(p,el('p',null,q.ref));
  const draw=()=>{bs.forEach((b,i)=>{b.className='w '+(done&&i===bad?'ok':out.has(i)?'x':i===sel?'sel':'');b.disabled=done||out.has(i);if(done&&i===bad)b.textContent=q.from});ready(sel>=0)};draw();
  return{check(){const ok=sel===bad;if(ok)done=true;else{out.add(sel);sel=-1}draw();return ok},show(){done=true;draw()}}},
 sort(q,box){const rows=shuf(q.a).map(r=>({r,v:null,lock:false})),said=q.opts.length>2;
  const draw=()=>{box.replaceChildren(...rows.map(o=>{const d=el('div','row');d.append(el('span',null,said?'“'+o.r[0]+'”':o.r[0]));const w=el('div','wrap');
   q.opts.forEach((t,k)=>{const b=btn(t,()=>{o.v=k;draw()},o.lock&&k===o.r[1]?'ok':o.v===k?'sel':'');b.disabled=o.lock;w.append(b)});d.append(w);return d}));ready(rows.every(o=>o.v!=null))};draw();
  return{check(){let ok=true;rows.forEach(o=>{if(o.v===o.r[1])o.lock=true;else{ok=false;o.v=null}});draw();return ok},show(){rows.forEach(o=>{o.v=o.r[1];o.lock=true});draw()}}},
 gaps(q,box){const g=q.a.map(a=>({a,o:shuf(a),v:null,lock:false}));
  const draw=()=>{const p=el('p','verse');q.text.split(/\{(\d)\}/).forEach((s,i)=>{if(i%2)p.append(el('span','gap'+(g[s].lock?' ok':''),g[s].v||'\u00a0'));else p.append(s)});
   box.replaceChildren(p,...g.map((o,i)=>{const d=el('div','row');d.append(el('span',null,['First','Second','Third'][i]+' gap'));const w=el('div','wrap');o.o.forEach(t=>{const b=btn(t,()=>{o.v=t;draw()},o.lock&&t===o.a[0]?'ok':o.v===t?'sel':'');b.disabled=o.lock;w.append(b)});d.append(w);return d}));ready(g.every(o=>o.v))};draw();
  return{check(){let ok=true;g.forEach(o=>{if(o.v===o.a[0])o.lock=true;else{ok=false;o.v=null}});draw();return ok},show(){g.forEach(o=>{o.v=o.a[0];o.lock=true});draw()}}},
 pair(q,box){const L=shuf(q.a.map(p=>p[0])),Rt=shuf(q.a.map(p=>p[1])),key=Object.fromEntries(q.a),m={},lock=new Set();let on=L[0];
  const draw=()=>{const t=el('div','two'),a=el('div','col'),b=el('div','col');
   L.forEach(x=>{const e=btn(x,()=>{on=x;draw()},lock.has(x)?'ok':on===x?'sel':'');if(m[x])e.append(el('small',null,m[x]));e.disabled=lock.has(x);a.append(e)});
   Rt.forEach(y=>{const used=L.find(x=>m[x]===y),e=btn(y,()=>{if(!on)return;if(used)delete m[used];m[on]=y;on=L.find(x=>!m[x])||null;draw()},used?(lock.has(used)?'ok':'sel'):'');e.disabled=!!used&&lock.has(used);b.append(e)});
   t.append(a,b);box.replaceChildren(t);ready(L.every(x=>m[x]))};draw();
  return{check(){let ok=true;L.forEach(x=>{if(m[x]===key[x])lock.add(x);else{ok=false;delete m[x]}});on=L.find(x=>!m[x])||null;draw();return ok},show(){L.forEach(x=>{m[x]=key[x];lock.add(x)});on=null;draw()}}}
};
function msg(cls,head,parts){const m=$('msg');m.className=cls;m.hidden=false;m.replaceChildren(el('b',null,head),...parts)}
function screen(id){['start','play','end'].forEach(x=>$(x).hidden=x!==id)}
function bar(){$('num').textContent='Question '+(S.i+1)+' of 10';$('pts').textContent=total()+(total()===1?' point':' points');$('manna').textContent='Manna ('+S.manna+' left)';$('manna').disabled=!S.manna||clued}
function ask(focus){const q=QS[S.i];tries=0;clued=false;screen('play');$('q').textContent=q.q;$('how').textContent=q.how;$('msg').hidden=true;$('next').hidden=true;$('check').hidden=$('manna').hidden=false;
 const box=el('div');$('area').replaceChildren(box);ui=F[q.t](q,box);bar();if(focus)$('q').focus({preventScroll:true})}
function finish(won){const q=QS[S.i],pts=won?(tries===0?2:1):0;ui.show();S.res[S.i]=pts;S.manna=Math.max(0,S.manna);paint();bar();
 $('check').hidden=$('manna').hidden=true;$('next').hidden=false;$('next').textContent=S.i===9?'See the garden':'Next question';
 const v=el('p');v.append('“'+q.verse+'” ('+q.ref+(q.part?', part of the verse)':')'));const a=el('a',null,q.s[1]);a.href=SITE+q.s[0]+'/';a.target='_blank';a.rel='noopener';const s=el('p');s.append('Read more: ',a);
 msg(won?'good':'done',won?(pts===2?'Right! You colored in '+q.piece+'.':'You got it! You colored in '+q.piece+'.'):'Not this time. Here is the answer.',[v,el('p',null,q.note),s]);
 S.i++;save();S.i--;$('next').focus({preventScroll:true});$('msg').scrollIntoView({block:'nearest'})}
$('check').onclick=()=>{if(ui.check())finish(true);else if(tries===0){tries=1;clued=true;bar();msg('','Not quite. Here is a clue.',[el('p',null,QS[S.i].clue),el('p',null,'You have one more try.')]);$('msg').scrollIntoView({block:'nearest'})}else finish(false)};
$('manna').onclick=()=>{if(clued||!S.manna)return;S.manna--;clued=true;save();bar();msg('','Manna',[el('p',null,QS[S.i].clue)])};
$('next').onclick=()=>{S.i++;save();S.i<10?ask(true):end();$('pic').parentNode.scrollIntoView({block:'start'})};
function end(){screen('end');const t=total();if(best==null||t>best)best=t;save();const miss=QS.filter((q,i)=>!S.res[i]),e=$('end');
 e.replaceChildren(el('h2',null,miss.length===10?'The garden is still waiting for you':miss.length?'Pieces of the garden you brought to life: '+(10-miss.length):'You brought the whole garden to life'),el('p','big',t+' of 20'),el('p',null,'Your best score: '+best));
 if(miss.length){e.append(el('p',null,'Read these before you try again:'));const u=el('ul');miss.forEach(q=>{const l=el('li'),a=el('a',null,q.ref);a.href=SITE+q.s[0]+'/';a.textContent=q.ref+', '+q.s[1];a.target='_blank';a.rel='noopener';l.append(a);u.append(l)});e.append(u)}
 const d=el('div','act');d.append(btn('Play again',()=>{S=fresh();save();paint();ask(true)},'go'));e.append(d)}
$('begin').onclick=()=>ask(true);
paint();if(S.i>=10)end();else if(S.i>0)ask();else screen('start');}
