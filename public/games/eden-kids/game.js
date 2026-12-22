// eden-kids game 1222 V3.js
// V3 (Dutch 1222): ten more places, Bethel to Patmos, so all twelve are open. Saved games from V1 and V2 carry over.
// V2 (Dutch 1221): place cards, two places, four games of 10 with no repeats, a Complete badge, and a progress card for each place.
// V1: the kids game. Progress lives in the browser under nazaryah_kids_<place>_1. Never rename a key.
{const $=i=>document.getElementById('ekg-'+i),SITE='https://nazaryah.com/';
// The open places. Saved games live under `key`: never rename a key. To open a place, add its question file, its picture in art.js, and a line here.
const PLACES=[
 {id:'eden',name:'Eden',key:'nazaryah_kids_eden_1',qs:EDEN,about:'The garden, Adam and Eve, Cain and Abel. Genesis 1 to 4.',grey:'The garden is waiting for its color'},
 {id:'ark',name:'The Ark',key:'nazaryah_kids_ark_1',qs:ARK,about:'Noah, the flood, and the bow in the cloud. Genesis 5 to 9.',grey:'The ark is waiting for its color'},
 {id:'bethel',name:'Bethel',key:'nazaryah_kids_bethel_1',qs:BETHEL,about:'Abraham, Isaac, and Jacob. Genesis 12 to 35.',grey:'The ladder is waiting for its color'},
 {id:'egypt',name:'Egypt',key:'nazaryah_kids_egypt_1',qs:EGYPT,about:'Joseph, Moses, and the first Pesach. Genesis 37 to Exodus 12.',grey:'Egypt is waiting for its color'},
 {id:'redsea',name:'The Red Sea',key:'nazaryah_kids_redsea_1',qs:REDSEA,about:'Israel goes free and walks through the sea. Exodus 12 to 15.',grey:'The sea is waiting for its color'},
 {id:'wild',name:'The Wilderness',key:'nazaryah_kids_wilderness_1',qs:WILD,about:'Manna, water from the rock, and forty years of walking.',grey:'The wilderness is waiting for its color'},
 {id:'sinai',name:'Sinai',key:'nazaryah_kids_sinai_1',qs:SINAI,about:'The Ten Commandments and the tabernacle. Exodus 19 to 40.',grey:'The mountain is waiting for its color'},
 {id:'jordan',name:'The Jordan',key:'nazaryah_kids_jordan_1',qs:JORDAN,about:'Joshua, Elijah, Elisha, Naaman, and John.',grey:'The river is waiting for its color'},
 {id:'jericho',name:'Jericho',key:'nazaryah_kids_jericho_1',qs:JERICHO,about:'Rahab, the falling wall, Zacchaeus, and the good Samaritan.',grey:'The city is waiting for its color'},
 {id:'jerusalem',name:'Jerusalem',key:'nazaryah_kids_jerusalem_1',qs:JERUSALEM,about:'David, Solomon, Nehemiah, and the days of Messiah.',grey:'The city is waiting for its color'},
 {id:'babylon',name:'Babylon',key:'nazaryah_kids_babylon_1',qs:BABYLON,about:'The tower of Babel, Daniel, and his three friends.',grey:'Babylon is waiting for its color'},
 {id:'patmos',name:'Patmos',key:'nazaryah_kids_patmos_1',qs:PATMOS,about:'What John saw. The book of Revelation.',grey:'The last picture is waiting for its color'}];
const SIZE=10,DEAL=[[1,3],[2,4],[3,3]];
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const sum=a=>a.reduce((x,y)=>x+y,0),pts=n=>n+(n===1?' point':' points');
let P=null,D=null,G=null,tries,clued,ui;
// What is saved for a place: seen = questions used this round, rounds = times all 40 were finished, g = the game in play, hist = one line per finished game
// (t points, f right on the first try, d day), best = best score.
const blank=()=>({v:2,seen:[],rounds:0,g:null,hist:[],best:null});
const today=()=>{const n=new Date();return n.getMonth()+1+'/'+n.getDate()};
function load(p){let d=null;try{d=JSON.parse(localStorage.getItem(p.key))}catch(e){}
 if(!d||typeof d!=='object')return blank();if(d.v===2)return d;
 // The first version had ten questions, the first ten of Eden today, played in order. Carry its game and best score over.
 const n=blank();n.best=d.best??null;const s=d.S;
 if(s&&Array.isArray(s.res)&&s.i>0){const g={q:[0,1,2,3,4,5,6,7,8,9],i:s.i,res:s.res,manna:s.manna??3};if(s.i<SIZE)n.g=g;else book(n,p,g,null)}
 return n}
const save=()=>{try{localStorage.setItem(P.key,JSON.stringify(D))}catch(e){}};
function book(d,p,g,day){const t=sum(g.res);d.hist.push({t,f:g.res.filter(x=>x===2).length,d:day});d.best=Math.max(d.best??0,t);
 d.seen=[...new Set([...d.seen,...g.q])];d.g=null;if(d.seen.length>=p.qs.length){d.rounds++;d.seen=[]}}
// Ten unseen questions: three easy, four middle, three hard, easiest first.
function deal(){const left=P.qs.map((q,i)=>i).filter(i=>!D.seen.includes(i));let out=[];
 DEAL.forEach(([lv,n])=>out.push(...shuf(left.filter(i=>P.qs[i].lv===lv)).slice(0,n)));
 if(out.length<SIZE)out.push(...shuf(left.filter(i=>!out.includes(i))).slice(0,SIZE-out.length));
 return{q:out,i:0,res:[],manna:3}}
const games=p=>p.qs.length/SIZE,gameNo=()=>Math.floor(D.seen.length/SIZE)+1;
const el=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e};
const btn=(txt,fn,cls)=>{const b=el('button',cls,txt);b.type='button';b.onclick=fn;return b};
const ready=v=>$('check').disabled=!v;
const Q=()=>P.qs[G.q[G.i]],piece=()=>ART[P.id].names[G.i];
function paint(res){document.querySelectorAll('[data-big] [data-pc]').forEach(e=>e.classList.toggle('off',!(res[e.dataset.pc]>0)));
 const n=res.filter(x=>x>0).length;$('won').textContent=n===SIZE?'The whole picture is in color!':n?n+' of 10 pieces colored in':'Ten pieces to color in'}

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
 sort(q,box){const rows=shuf(q.a).map(r=>({r,v:null,lock:false})),said='say' in q?q.say:q.opts.length>2;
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
function top(){$('pic').parentNode.scrollIntoView({block:'start'})}
function bar(){$('num').textContent='Question '+(G.i+1)+' of 10';const t=sum(G.res);$('pts').textContent=pts(t);$('manna').textContent='Manna ('+G.manna+' left)';$('manna').disabled=!G.manna||clued}
function ask(focus){const q=Q();tries=0;clued=false;screen('play');$('q').textContent=q.q;$('how').textContent=q.how;$('msg').hidden=true;$('next').hidden=true;$('check').hidden=$('manna').hidden=false;
 const box=el('div');$('area').replaceChildren(box);ui=F[q.t](q,box);bar();if(focus)$('q').focus({preventScroll:true})}
const study=(q,txt)=>{const a=el('a',null,txt);a.href=SITE+q.s[0]+'/';a.target='_blank';a.rel='noopener';return a};
let over=null;
function finish(won){const q=Q(),p=won?(tries===0?2:1):0;ui.show();G.res[G.i]=p;paint(G.res);bar();
 $('check').hidden=$('manna').hidden=true;$('next').hidden=false;$('next').textContent=G.i===SIZE-1?'See my score':'Next question';
 const v=el('p');v.append('“'+q.verse+'” ('+q.ref+(q.part?', part of the verse)':')'));const s=el('p');s.append('Read more: ',study(q,q.s[1]));
 msg(won?'good':'done',won?(p===2?'Right! You colored in '+piece()+'.':'You got it! You colored in '+piece()+'.'):'Not this time. Here is the answer.',[v,el('p',null,q.note),s]);
 G.i++;over=null;if(G.i===SIZE){over=G;const r=D.rounds;book(D,P,G,today());over.full=D.rounds>r}save();G.i--;$('next').focus({preventScroll:true});$('msg').scrollIntoView({block:'nearest'})}
$('check').onclick=()=>{if(ui.check())finish(true);else if(tries===0){tries=1;clued=true;bar();msg('','Not quite. Here is a clue.',[el('p',null,Q().clue),el('p',null,'You have one more try.')]);$('msg').scrollIntoView({block:'nearest'})}else finish(false)};
$('manna').onclick=()=>{if(clued||!G.manna)return;G.manna--;clued=true;save();bar();msg('','Manna',[el('p',null,Q().clue)])};
$('next').onclick=()=>{if(over)end();else{G.i++;ask(true)}top()};
function newGame(){G=D.g=deal();save();paint([]);ask(true);top()}
function progress(){const box=el('div','prog'),h=D.hist;if(!h.length&&D.best==null)return box;
 const last=h[h.length-1],prev=h[h.length-2],avg=h.length?sum(h.map(x=>x.t))/h.length:null,dl=el('dl');box.append(el('h3',null,'My progress in '+P.name));
 [['Last score',last?last.t+' of 20':null],['Best score',D.best+' of 20'],['Average',avg==null?null:Math.round(avg*10)/10+' of 20'],['Right on the first try',last?last.f+' of 10':null],['Games played',h.length||null]].forEach(([k,v])=>{if(v==null)return;const d=el('div');d.append(el('dt',null,k),el('dd',null,v));dl.append(d)});box.append(dl);
 if(prev){const c=last.t-prev.t;box.append(el('p',null,c>0?'Up '+pts(c)+' from the game before!':c<0?pts(-c)+' lower than the game before.':'The same score as the game before.'));
  const show=h.slice(-10),b=el('div','bars');b.setAttribute('role','img');b.setAttribute('aria-label','Scores, oldest to newest: '+show.map(x=>x.t).join(', '));
  show.forEach(x=>{const d=el('div'),i=el('i');i.style.height=Math.max(3,x.t*4.5)+'px';d.append(el('span',null,x.t),i,el('small',null,x.d||'\u00a0'));b.append(d)});box.append(b,el('p','cap',h.length>10?'Your last 10 games':'Every game you have finished'))}
 return box}
function end(){const g=over;over=null;G=null;screen('end');const miss=g.q.filter((x,i)=>!g.res[i]).map(i=>P.qs[i]),n=SIZE-miss.length,e=$('end');
 e.replaceChildren(el('h2',null,n===SIZE?'You brought the whole picture to life':n?'Pieces you brought to life: '+n:'The picture is still waiting for you'),el('p','big',sum(g.res)+' of 20'));
 if(g.full)e.append(el('p','full','You finished all '+P.qs.length+' questions in '+P.name+'! The next game starts over in a new order.'));
 if(miss.length){e.append(el('p',null,'Read these before you play again:'));const u=el('ul');miss.forEach(q=>{const l=el('li');l.append(study(q,q.ref+', '+q.s[1]));u.append(l)});e.append(u)}
 const d=el('div','act');d.append(btn('Play game '+gameNo()+' of '+games(P),newGame,'go'),btn('Choose a place',board));e.append(d,progress())}
function open(p){P=p;D=load(p);G=D.g;over=null;save();$('board').hidden=true;$('room').hidden=false;$('where').textContent=p.name;$('back').hidden=false;
 const s=$('art');s.innerHTML=drawArt(p.id,'ekb-',()=>false);s.setAttribute('aria-label',p.name+'. Each question won colors in one piece.');
 if(G){paint(G.res);ask(true)}else{paint([]);screen('start');$('hi').textContent=p.grey;$('begin').textContent='Play game '+gameNo()+' of '+games(p);$('past').replaceChildren(progress())}top()}
$('begin').onclick=newGame;$('back').onclick=()=>board();
function board(){P=G=null;over=null;$('room').hidden=true;$('board').hidden=false;$('back').hidden=true;const full=PLACES.filter(p=>load(p).rounds).length;$('where').textContent=full===PLACES.length?'Every place is complete!':full?full+' of '+PLACES.length+' places complete':'Choose a place';
 $('places').replaceChildren(...PLACES.map(p=>{const d=load(p),b=btn(null,()=>open(p),'place'),n=Math.floor(d.seen.length/SIZE),last=d.hist[d.hist.length-1],s=document.createElementNS('http://www.w3.org/2000/svg','svg');
  s.setAttribute('viewBox','0 0 600 470');s.setAttribute('preserveAspectRatio','xMidYMid slice');s.setAttribute('aria-hidden','true');s.innerHTML=drawArt(p.id,'ekt-'+p.id+'-',()=>true);const t=el('span','info');t.append(el('strong',null,p.name));
  if(d.rounds)t.append(el('em',null,d.rounds>1?'Complete, '+d.rounds+' times':'Complete'));t.append(el('span',null,p.about));
  t.append(el('span','st',d.hist.length?'Last score '+last.t+', best '+d.best+' of 20':d.best!=null?'Best score '+d.best+' of 20':p.qs.length+' questions, four games of 10'));
  const dots=el('span','dots');for(let i=0;i<games(p);i++)dots.append(el('i',i<n?'on':''));t.append(dots,el('span','play',d.g?'Keep going, question '+(d.g.i+1)+' of 10':'Play game '+(n+1)+' of '+games(p)));b.append(s,t);return b}))}
board();}
