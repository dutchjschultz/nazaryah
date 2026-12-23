// sanctuary-kids game 1222 V2.js
// V2 (Dutch 1222): all seven paths are open, and every piece has its simple description.
// V1 (Dutch 1222): the kids Sanctuary game, same play as Eden to Patmos Kids. Progress lives in the browser under nazaryah_kids_sanctuary_<path>_1. Never rename a key.
{const $=i=>document.getElementById('skg-'+i),SITE='https://nazaryah.com/';
// The seven paths, from the edge of the camp to the ark. Saved games live under `key`: never rename a key.
const PLACES=[
 {id:'camp',name:'The Camp of the Tribes',key:'nazaryah_kids_sanctuary_camp_1',qs:CAMP,about:'The twelve tribes, the Levites, and the cloud that led them.',grey:'The camp is waiting for its color'},
 {id:'court',name:'The Outer Court',key:'nazaryah_kids_sanctuary_court_1',qs:COURT,about:'The gate, the brazen altar, and the laver.',grey:'The court is waiting for its color'},
 {id:'offer',name:'The Offerings',key:'nazaryah_kids_sanctuary_offer_1',qs:OFFER,about:'The lamb, the goats, the birds, and the flour.',grey:'The offerings are waiting for their color'},
 {id:'tent',name:'The Tent and Its Coverings',key:'nazaryah_kids_sanctuary_tent_1',qs:TENT,about:'The curtains, the skins, the gold boards, and the silver sockets.',grey:'The tent is waiting for its color'},
 {id:'holy',name:'The Holy Place',key:'nazaryah_kids_sanctuary_holy_1',qs:HOLY,about:'The lampstand, the bread, the incense, and the priests who served there.',grey:'The Holy Place is waiting for its color'},
 {id:'most',name:'The Most Holy Place',key:'nazaryah_kids_sanctuary_most_1',qs:MOST,about:'The veil, the ark, and what was kept inside it.',grey:'The Most Holy Place is waiting for its color'},
 {id:'priest',name:'The Priesthood',key:'nazaryah_kids_sanctuary_priest_1',qs:PRIEST,about:'Aaron, his sons, and the clothes made for glory and for beauty.',grey:'The high priest is waiting for his color'}];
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
  const slots=el('div','wrap'+(q.list?' list':''));slots.id='skg-slots';const b=el('div','wrap');box.append(slots,b);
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
// The short description of a piece opens in a window of its own. The list of pieces stays off the screen while a question is open.
const short=id=>PIECES[id][0].replace(/ \(.*\)/,'');
function about(id){const[n,ref,was,kind,nt,rev,ch]=PIECES[id],d=$('piece'),sec=(t,x,c)=>{if(!x)return;const s=el('section',c);s.append(el('h3',null,t));if(t.startsWith('What it rep'))s.append(el('p','tag',kind==='named'?'The New Testament speaks of this directly.':'The New Testament does not name this piece. The meaning is drawn from related verses.'));const p=el('p');p.innerHTML=x;s.append(p);d.append(s)};
 d.replaceChildren(el('h2',null,n),el('p','ref',ref));sec('What it was',was);sec('What it represents in the New Testament',nt);sec('In Revelation',rev);sec('Where the church has it wrong',ch,'church');
 const a=el('div','act');a.append(btn('Close',()=>d.close(),'go'));d.append(a);d.showModal();d.scrollTop=0}
function shelf(){const s=el('details','shelf'),w=el('div','wrap');s.append(el('summary',null,'Read about the '+WALK[P.id].length+' pieces in '+P.name));w.append(...WALK[P.id].map(id=>btn(short(id),()=>about(id))));s.append(w);return s}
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
 msg(won?'good':'done',won?(p===2?'Right! You colored in '+piece()+'.':'You got it! You colored in '+piece()+'.'):'Not this time. Here is the answer.',[v,el('p',null,q.note),s,btn('About: '+short(q.p),()=>about(q.p),'about')]);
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
 const d=el('div','act');d.append(btn('Play game '+gameNo()+' of '+games(P),newGame,'go'),btn('Choose a path',board));e.append(d,shelf(),progress())}
function open(p){P=p;D=load(p);G=D.g;over=null;save();$('board').hidden=true;$('room').hidden=false;$('where').textContent=p.name;$('back').hidden=false;
 const s=$('art'),V=ART[p.id].view;s.setAttribute('viewBox',V);s.style.setProperty('--r',V.split(' ')[2]/V.split(' ')[3]);s.innerHTML=drawArt(p.id,'skb-',()=>false);s.setAttribute('aria-label',p.name+'. Each question won colors in one piece.');
 if(G){paint(G.res);ask(true)}else{paint([]);screen('start');$('hi').textContent=p.grey;$('begin').textContent='Play game '+gameNo()+' of '+games(p);$('past').replaceChildren(shelf(),progress())}top()}
$('begin').onclick=newGame;$('back').onclick=()=>board();
function board(){P=G=null;over=null;$('room').hidden=true;$('board').hidden=false;$('back').hidden=true;const full=PLACES.filter(p=>load(p).rounds).length;$('where').textContent=full===PLACES.length?'Every path is complete!':full?full+' of '+PLACES.length+' paths complete':'Choose a path';
 $('places').replaceChildren(...PLACES.map(p=>{const d=load(p),b=btn(null,()=>open(p),'place'),n=Math.floor(d.seen.length/SIZE),last=d.hist[d.hist.length-1],s=document.createElementNS('http://www.w3.org/2000/svg','svg');
  s.setAttribute('viewBox',ART[p.id].view);s.setAttribute('preserveAspectRatio',ART[p.id].crop+' slice');s.setAttribute('aria-hidden','true');s.innerHTML=thumb(p.id);const t=el('span','info');t.append(el('strong',null,p.name));
  if(d.rounds)t.append(el('em',null,d.rounds>1?'Complete, '+d.rounds+' times':'Complete'));t.append(el('span',null,p.about));
  t.append(el('span','st',d.hist.length?'Last score '+last.t+', best '+d.best+' of 20':d.best!=null?'Best score '+d.best+' of 20':p.qs.length+' questions, four games of 10'));
  const dots=el('span','dots');for(let i=0;i<games(p);i++)dots.append(el('i',i<n?'on':''));t.append(dots,el('span','play',d.g?'Keep going, question '+(d.g.i+1)+' of 10':'Play game '+(n+1)+' of '+games(p)));b.append(s,t);return b}))}
board();}
