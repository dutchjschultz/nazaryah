// sanctuary-game 0101 V9.js
// V9 (0101): the Offerings path opens on Dutch's painted board (offer-board.jpg): lamb, bullock, ram, sin-offering goat, scapegoat, red heifer, doves, meal offering, flocks, clean place outside the camp (nazaryah_sanctuary_game_offer).
// V8 (1227): the Outer Court path opens on Dutch's painted board (court-board.jpg): gate, hangings, pillars, pins and cords, altar, horns, fire, vessels, laver (nazaryah_sanctuary_game_court).
// V7 (Dutch 1223): "View the boards" becomes a For viewing only dropdown: pick any of the seven rooms, see its picture (smaller), and read the write-up on each piece (rooms.js and the *-board.jpg pictures). Nothing there is played.
// V6 (Dutch 1222): the painted Holy Place board (holy-board.jpg) shows twelve loaves, six in each stack (Leviticus 24:6); the bread outline and label sit higher to fit. Keep this picture in the next version.
// V5: the game opens a second path, the Most Holy Place, on Dutch's painted board (most-board.jpg). Each path keeps its own saved game
// (nazaryah_sanctuary_game_holy stays the Holy Place key; new paths use nazaryah_sanctuary_game_<path>; nazaryah_sanctuary_game_current remembers where the player stands).
// Load fix (1222): a V4 save resting on the lot screen may name a path not open yet; the lot is cast again. Keep this in the next version.
// The cast of lots lands only on open paths; after a badge the player casts the lot for the next one. V4: painted Holy Place board. V3: one-wrong-word game. V2: Rules, wash again, finished board. V1: Holy Place.
{
const KEY='nazaryah_sanctuary_game_holy';
const URL='/';
const $=id=>document.getElementById(id),app=$('ssg-app'),sheet=$('ssg-sheet');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const link=k=>'<a href="'+URL+SRC[k][0]+'" target="_blank" rel="noopener">'+esc(SRC[k][1])+'</a>';
const fresh=()=>({score:0,dealt:0,manna:5,won:{},seen:{},laverUsed:[],run:null,view:'board',misses:0,streak:0,best:0,done:false});
// Each path keeps its own saved game. The Holy Place keeps its first key so earlier saves still work.
const KEYP='nazaryah_sanctuary_game_',CKEY=KEYP+'current';
const keyOf=p=>p==='holy'?KEY:KEYP+p;
const ST={},load=p=>{if(!ST[p]){try{ST[p]=JSON.parse(localStorage.getItem(keyOf(p)))||fresh()}catch(e){ST[p]=fresh()}}return ST[p]};
let CUR='holy';try{CUR=localStorage.getItem(CKEY)||'holy'}catch(e){}
if(!PA[CUR])CUR='holy';
let S=load(CUR),ART=PA[CUR];
const pathOf=id=>PATHS.find(p=>p.id===id);
const switchTo=p=>{CUR=p;S=load(p);ART=PA[p];try{localStorage.setItem(CKEY,p)}catch(e){}};
const openPaths=()=>PATHS.filter(p=>p.id!==CUR&&PA[p.id]&&!load(p.id).done);
const HKEY='nazaryah_sanctuary_game_history';let H;try{H=JSON.parse(localStorage.getItem(HKEY))||{n:0}}catch(e){H={n:0}}
// H keeps when each question was last dealt, across replays, so fresh questions come first and repeats come late.
const mark=(id,i)=>{H.n++;(H[id]=H[id]||{})[i]=H.n;try{localStorage.setItem(HKEY,JSON.stringify(H))}catch(e){}};
const age=(id,i)=>(H[id]&&H[id][i])||0;
const freshest=(id,l)=>shuf(l).sort((x,y)=>age(id,x)-age(id,y));
const save=()=>{try{localStorage.setItem(keyOf(CUR),JSON.stringify(S));localStorage.setItem(CKEY,CUR)}catch(e){}};
const nextArt=()=>ART.find(a=>!S.won[a.id]);
const pct=()=>S.dealt?Math.max(0,Math.round(100*S.score/S.dealt)):0;
const grade=p=>GRADES.find(g=>p>=g[1]);

// ---------- pictures ----------
const ICON={
door:'<g><rect x="6" y="8" width="48" height="44" fill="#2c4a9a"/><rect x="16" y="8" width="10" height="44" fill="#5b2a6e"/><rect x="30" y="8" width="10" height="44" fill="#9a2a1e"/><rect x="44" y="8" width="6" height="44" fill="#f1ead8"/>'+[6,17,28,39,50].map(x=>'<rect x="'+x+'" y="6" width="4" height="48" fill="#d9b25c"/>').join('')+'</g>',
lampstand:'<g fill="none" stroke="#d9b25c" stroke-width="3" stroke-linecap="round"><path d="M30 14v36M20 50h20"/><path d="M30 34c-6 0-10-6-10-20M30 34c6 0 10-6 10-20M30 40c-11 0-17-10-17-26M30 40c11 0 17-10 17-26M30 46c-16 0-24-14-24-32M30 46c16 0 24-14 24-32"/></g><g fill="#ffb52e">'+[6,13,20,30,40,47,54].map(x=>'<ellipse cx="'+x+'" cy="10" rx="2.6" ry="4"/>').join('')+'</g>',
oil:'<g><path d="M22 14h16v6c6 3 9 9 9 16 0 10-7 16-17 16s-17-6-17-16c0-7 3-13 9-16z" fill="#c7a64a" stroke="#7a5a1c" stroke-width="2"/><rect x="24" y="8" width="12" height="7" rx="2" fill="#7a5a1c"/><path d="M18 36c4 3 20 3 24 0" stroke="#fff3c4" stroke-width="2" fill="none"/></g>',
table:'<g><rect x="6" y="20" width="48" height="7" fill="#d9b25c" stroke="#7a5a1c" stroke-width="1.5"/><rect x="4" y="17" width="52" height="4" fill="#f0cf73"/><rect x="10" y="27" width="4" height="25" fill="#c49a3a"/><rect x="46" y="27" width="4" height="25" fill="#c49a3a"/><rect x="10" y="40" width="40" height="3" fill="#c49a3a"/></g>',
bread:'<g fill="#e2b46c" stroke="#8a5a22" stroke-width="1.3">'+[0,1,2,3,4,5].map(i=>'<ellipse cx="16" cy="'+(50-i*7)+'" rx="11" ry="4"/><ellipse cx="44" cy="'+(50-i*7)+'" rx="11" ry="4"/>').join('')+'</g><g fill="#fff">'+'<circle cx="16" cy="9" r="2.5"/><circle cx="44" cy="9" r="2.5"/></g>',
vessels:'<g fill="#d9b25c" stroke="#7a5a1c" stroke-width="1.5"><path d="M8 26h24c0 9-5 14-12 14S8 35 8 26z"/><rect x="17" y="40" width="6" height="6"/><rect x="12" y="46" width="16" height="3"/><path d="M36 38h18l-3 8H39z"/><path d="M38 20c6-8 14-8 16-2l-6 3"/></g><path d="M44 22c0 6 2 10 2 14" stroke="#7a2a3a" stroke-width="3" fill="none"/>',
incense:'<g><path d="M14 44h32l-4 8H18z" fill="#d9b25c" stroke="#7a5a1c" stroke-width="1.5"/><circle cx="24" cy="42" r="3" fill="#f3efe4"/><circle cx="31" cy="41" r="3" fill="#cfc3a6"/><circle cx="37" cy="42" r="3" fill="#a89270"/></g><path d="M30 38c-6-6 6-10 0-16s6-10 0-16" stroke="#d8d4cc" stroke-width="3" fill="none" stroke-linecap="round"/>',
incensealtar:'<g><rect x="16" y="22" width="28" height="32" fill="#d9b25c" stroke="#7a5a1c" stroke-width="1.5"/><rect x="13" y="20" width="34" height="4" fill="#f0cf73"/><path d="M14 20l2-6 2 6M42 20l2-6 2 6" fill="#d9b25c" stroke="#7a5a1c"/></g><path d="M30 18c-5-4 5-7 0-11" stroke="#d8d4cc" stroke-width="3" fill="none" stroke-linecap="round"/>'
};
const icon=(id,size)=>{const z=size||46;if(ICON[id])return '<svg viewBox="0 0 60 60" width="'+z+'" height="'+z+'" aria-hidden="true">'+ICON[id]+'</svg>';
 const B=BOARDS[CUR],pts=B.ply[id].split(/[ |]/).map(t=>t.split(',').map(Number)),xs=pts.map(q=>q[0]),ys=pts.map(q=>q[1]);
 const x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys),sz=Math.max(x1-x0,y1-y0)+20;
 return '<svg viewBox="'+Math.round((x0+x1-sz)/2)+' '+Math.round((y0+y1-sz)/2)+' '+sz+' '+sz+'" width="'+z+'" height="'+z+'" aria-hidden="true"><image href="'+B.img+'" width="'+B.w+'" height="'+B.h+'"/></svg>'};
const POS={door:[180,452],lampstand:[84,250],oil:[84,360],table:[276,262],bread:[276,172],vessels:[276,360],incense:[180,230],incensealtar:[180,130]};
// Holy Place board: the painted picture (1219 V9). Every piece shows in grey until won; won pieces show in color.
const IMGDIR='/games/sanctuary/';
const BOARDIMG=IMGDIR+'holy-board.jpg';
const PLY={door:'70,628 470,628 470,1035 70,1035|985,628 1385,628 1385,1035 985,1035|690,628 760,628 760,1035 690,1035',
 lampstand:'275,220 555,220 555,492 275,492',oil:'270,455 455,455 455,615 270,615',
 table:'922,405 1248,405 1248,575 922,575',bread:'958,197 1118,197 1118,318 958,322',
 vessels:'995,312 1118,312 1118,220 1192,220 1192,352 1162,352 1162,405 995,405',
 incensealtar:'632,178 818,178 818,430 632,430',incense:'668,0 782,0 782,176 668,176'};
const LBL0={door:[723,690],lampstand:[415,204],oil:[362,646],table:[1085,606],bread:[985,188],vessels:[1078,440],incensealtar:[725,462],incense:[725,120]};
// Most Holy Place board: Dutch's painted picture (1221 V1, 1122 x 1402).
const BOARDS={holy:{img:BOARDIMG,w:1447,h:1087,ply:PLY,lbl:LBL0,walk:'The walk runs from the door to the altar of incense.'},
 most:{img:IMGDIR+'most-board.jpg',w:1122,h:1402,walk:'The walk runs from the inner veil to Aaron\u2019s rod.',
  ply:{veil:'0,895 480,895 480,1372 0,1372|640,895 1122,895 1122,1372 640,1372',ark:'205,620 895,620 895,935 205,935',
   mercyseat:'180,305 940,305 940,374 180,374',cherubim:'205,28 455,28 455,308 205,308|667,28 917,28 917,308 667,308',
   staves:'28,758 205,758 205,852 28,852|895,758 1092,758 1092,852 895,852',tables:'280,450 506,450 506,615 280,615',
   manna:'514,488 680,488 680,615 514,615',rod:'684,382 832,382 832,612 684,612'},
  lbl:{veil:[560,1000],ark:[550,720],mercyseat:[560,352],cherubim:[560,60],staves:[116,742],tables:[393,440],manna:[597,478],rod:[770,412]},
  fs:40,short:{veil:'Inner Veil',ark:'Ark',mercyseat:'Mercy Seat',cherubim:'Cherubims',staves:'Staves',tables:'Two Tables',manna:'Pot of Manna',rod:'Aaron\u2019s Rod'}},
 court:{img:IMGDIR+'court-board.jpg',w:1122,h:1402,walk:'The walk runs from the gate to the laver.',
  ply:{gate:'140,795 1000,795 1000,1032 140,1032',hangings:'262,185 298,185 292,330 45,805 0,805 0,560|0,826 140,826 140,1028 0,1028|1000,826 1122,826 1122,1028 1000,1028',
   posts:'838,160 885,160 1122,440 1122,720 1075,720 848,330',cords:'330,68 350,98 70,482 0,482 0,385',
   altar:'345,632 860,632 860,700 905,700 905,735 805,735 805,808 415,808 415,735 315,735 315,700 345,700',
   horns:'412,492 472,492 472,552 412,552|724,492 778,492 778,548 724,548|404,576 462,576 462,632 404,632|756,572 812,572 812,632 756,632',
   fire:'472,496 724,496 724,568 754,568 754,630 464,630 464,574 472,574',tools:'135,548 335,548 335,772 135,772',laver:'462,366 658,366 658,496 462,496'},
  lbl:{gate:[570,1075],hangings:[112,690],posts:[1040,300],cords:[150,250],altar:[610,770],horns:[870,520],fire:[600,600],tools:[235,815],laver:[560,350]},
  fs:34,short:{gate:'Gate',hangings:'Hangings',posts:'Pillars',cords:'Pins & Cords',altar:'Altar',horns:'Horns',fire:'Fire',tools:'Vessels',laver:'Laver'}},
 offer:{img:IMGDIR+'offer-board.jpg',w:1122,h:1402,walk:'The walk runs from the lamb to the clean place outside the camp.',
  ply:{lamb:'60,868 300,868 300,1080 60,1080',bullock:'15,625 375,625 375,690 318,700 318,865 15,865',ram:'320,690 592,690 592,935 320,935',
   goat:'598,665 852,665 852,920 598,920',scapegoat:'955,92 1090,92 1090,205 955,205',heifer:'232,92 375,92 375,215 232,215',
   doves:'858,705 1105,705 1105,882 858,882',flour:'700,886 1065,886 1065,1058 700,1058',flock:'675,58 905,58 905,182 675,182',ashes:'0,38 228,38 228,212 0,212'},
  lbl:{lamb:[180,1102],bullock:[200,612],ram:[456,958],goat:[724,946],scapegoat:[1012,232],heifer:[318,84],doves:[982,690],flour:[880,1088],flock:[790,208],ashes:[128,240]},
  fs:32,short:{lamb:'Lamb',bullock:'Bullock',ram:'Ram',goat:'Sin Goat',scapegoat:'Scapegoat',heifer:'Red Heifer',doves:'Doves',flour:'Meal',flock:'Flocks',ashes:'Clean Place'}}};
function boardSVG(){const B=BOARDS[CUR],PLY=B.ply,LBL=B.lbl,P=pathOf(CUR);
 const nx=nextArt(),allWon=!nx,won=ART.filter(a=>S.won[a.id]);
 const poly=id=>PLY[id].split('|').map(p=>'<polygon points="'+p+'"/>').join('');
 let s='<svg viewBox="0 0 '+B.w+' '+B.h+'" role="img" aria-label="'+esc(P.name)+' with its '+ART.length+' pieces">';
 s+='<defs><clipPath id="wonclip">'+won.map(a=>poly(a.id)).join('')+'</clipPath></defs>';
 s+='<image href="'+B.img+'" width="'+B.w+'" height="'+B.h+'"'+(allWon?'':' class="greyimg"')+'/>';
 if(!allWon&&won.length)s+='<image href="'+B.img+'" width="'+B.w+'" height="'+B.h+'" clip-path="url(#wonclip)"/>';
 ART.forEach((a,i)=>{const cls=S.won[a.id]?'won':(nx&&nx.id===a.id?'next':'later'),[x,y]=LBL[a.id],t=(i+1)+'. '+((B.short&&B.short[a.id])||a.name.replace(/^The /,'').replace(' and the Drink Offering',''));
  s+='<g class="spot '+cls+'" data-id="'+a.id+'" tabindex="0" role="button" aria-label="'+esc(a.name)+'">'+PLY[a.id].split('|').map(p=>'<polygon class="ring" points="'+p+'"/>').join('')+'<text x="'+x+'" y="'+y+'"'+(B.fs?' style="font-size:'+B.fs+'px"':'')+'>'+esc(t)+'</text></g>'});
 return s+'</svg>';
}
function shelf(){return '<div class="shelf">'+ART.map(a=>{const w=S.won[a.id];return '<button class="slot'+(w?' full'+(w=='washed'?' washed':''):'')+'" data-shelf="'+a.id+'">'+icon(a.id)+'<span>'+esc(a.name.replace(/^The /,'').replace(' and the Drink Offering',''))+'</span>'+(w?'<em>'+({washed:'Washed',miss:'After a miss',clean:'Clean'}[w])+'</em>':'')+'</button>'}).join('')+'</div>'}
function stats(){return '<div class="stats"><div class="stat"><b>'+S.score+'</b><small>points</small></div><div class="stat"><b>'+Object.keys(S.won).length+'/'+ART.length+'</b><small>on the shelf</small><small style="display:block">'+(S.slip?'free miss used':'1 free miss')+'</small></div><div class="stat"><small>manna</small><div class="jars">'+[0,1,2,3,4].map(i=>'<i class="'+(i<S.manna?'':'used')+'"></i>').join('')+'</div></div></div>'}
function pathsRow(){return '<div class="paths" aria-label="The seven paths">'+PATHS.map(p=>'<span class="'+(p.id==CUR?'on':'')+'">'+esc(p.name)+(p.id==CUR?' · you are here':!PA[p.id]?' · being built':load(p.id).done?' · badge earned':'')+'</span>').join('')+'</div>'}

// ---------- views ----------
function render(){
 if(S.view==='cast')return castView();
 if(S.done&&S.view!=='finished'){return badgeView()}
 if(S.view==='laver')return laverView();
 if(S.run)return runView();
 const nx=nextArt();
 app.innerHTML=pathsRow()+stats()+'<div class="board" id="bd">'+boardSVG()+'</div>'+
 (S.done?'<button class="go" id="seeb">See my badge</button>':'')+(nx?'<button class="go" id="enter">'+(S.seen[nx.id]&&S.seen[nx.id].length?'Return to ':'Walk to ')+esc(nx.name)+'</button>':'')+
 '<label class="viewsel"><span>For viewing only</span><select id="vboards"><option value="">Look at a room and read its pieces\u2026</option>'+PATHS.map(p=>'<option value="'+p.id+'">'+esc(p.name)+'</option>').join('')+'</select></label>'+
 '<h3>Your shelf</h3>'+shelf()+
 '<p class="note">You stay on this path until you miss. Each visit to a path allows one miss: it costs 1 point, the article is not won, and the lot deals it to you again. A second miss costs 1 point and sends you to the laver to wash, then the lot casts you to another path. Each article deals 1, 2 or 3 questions by lot. One question is a hard one; two or three are easier. You win the article by answering every one it deals.</p>';
 $('enter')&&($('enter').onclick=()=>startArt(nx.id));
 $('seeb')&&($('seeb').onclick=()=>{S.view='badge';save();render();window.scrollTo(0,0)});
 app.querySelectorAll('.spot').forEach(g=>{const f=()=>{const id=g.dataset.id;if(nx&&id===nx.id)startArt(id);else showInfo(id)};g.onclick=f;g.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();f()}}});
 $('vboards').onchange=e=>{const v=e.target.value;e.target.value='';if(v)showRoom(v)};
 bindShelf();
}
// View the boards: look at every path's board; only the cast of lots after a washing changes which one you play.
// For viewing only (Dutch 12-23): pick any of the seven rooms, see its picture, and read the write-up on each piece. Nothing here is played.
const ROOMIMG=p=>IMGDIR+p+'-board.jpg';
function loadRooms(cb){if(window.SSG_ROOMS)return cb();const t=document.createElement('script');t.src=IMGDIR+'rooms.js';t.onload=cb;t.onerror=()=>{sheet.innerHTML='<p class="note">The rooms could not be loaded. Please try again.</p><button id="shx">Close</button>';sheet.hidden=false;$('shx').onclick=()=>sheet.hidden=true};document.head.appendChild(t)}
function showRoom(pid,wid){loadRooms(()=>{const R=window.SSG_ROOMS,P=pathOf(pid),ids=R.rooms[pid];
 let h='<p class="note viewonly">For viewing only. The questions are played on the path you are walking.</p><select id="roomsel" aria-label="Choose a room">'+PATHS.map(p=>'<option value="'+p.id+'"'+(p.id===pid?' selected':'')+'>'+esc(p.name)+(p.id===CUR?' (you are here)':'')+'</option>').join('')+'</select>'+
 '<img class="roomimg" src="'+ROOMIMG(pid)+'" alt="'+esc(P.name)+'"><h3>The pieces</h3><div class="roomlist">'+ids.map(id=>'<button data-w="'+id+'"'+(id===wid?' class="on"':'')+'>'+esc(R.w[id][0])+'</button>').join('')+'</div>';
 if(wid){const w=R.w[wid];h+='<div class="wu" id="wu"><h2>'+esc(w[0])+'</h2>'+w[1]+(w[2]?'':'<p class="note">The full study of this piece is still being written.</p>')+'<button id="wuback">Back to the pieces</button></div>'}
 h+='<button id="shx">Close</button>';sheet.innerHTML=h;sheet.hidden=false;sheet.classList.add('tall');
 $('shx').onclick=()=>{sheet.hidden=true;sheet.classList.remove('tall')};$('roomsel').onchange=e=>showRoom(e.target.value);
 sheet.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>showRoom(pid,b.dataset.w));$('wuback')&&($('wuback').onclick=()=>sheet.querySelector('.roomlist').scrollIntoView({block:'start'}));
 if(wid)$('wu').scrollIntoView({block:'start'});else{sheet.scrollTop=0;$('roomsel').focus({preventScroll:true})}})}
const RULES='<h2>How to play</h2><ul class="rules">'+
 '<li><b>Goal:</b> walk every piece on the path and set each one on your shelf. A full shelf earns the path\u2019s badge. Seven paths, seven badges.</li>'+
 '<li><b>The walk:</b> the glowing piece is your next stop. Tap it, or the blue Walk button.</li>'+
 '<li><b>For viewing only:</b> pick any of the seven rooms to see its picture and read the write-up on each piece. Nothing there is played; only the lot after a washing moves you to another path.</li>'+
 '<li><b>The lot:</b> each piece deals 1, 2 or 3 questions. One question is a hard one (3 to 5 points); two or three are easier (1 to 3 points). Answer every one to win the piece.</li>'+
 '<li><b>Points:</b> shown before you answer. A right answer earns them. A miss costs 1 point.</li>'+
 '<li><b>Free miss:</b> one each time you are on a path. You stay, the piece is not won, and the lot deals it again.</li>'+
 '<li><b>Second miss:</b> go to the laver and answer one question from anywhere in the Bible. Miss it and you wash again (\u22121 point each time) until you answer one right.</li>'+
 '<li><b>Cast of lots:</b> after washing, the lot sends you to another open path. The path you left waits where you left it. Paths still being built are passed over.</li>'+
 '<li><b>After a badge:</b> cast the lot to walk to the next open path.</li>'+
 '<li><b>Manna:</b> 5 jars for each path. A jar gives part of the answer: it clears wrong choices, places words, or matches a pair. One jar per question.</li>'+
 '<li><b>Lock in my answer:</b> checks the games where you place, sort, light, or pick out a wrong word first.</li>'+
 '<li><b>Your shelf:</b> each piece is marked Clean, After a miss, or Washed. Tap a piece to read its study.</li>'+
 '<li><b>Badge grade:</b> points earned out of points dealt. Gold is every answer right, then Fine Linen 92%, Blue 84%, Brass 75%, Silver 65%, Scarlet 50%, and Goats\u2019 Hair below that.</li>'+
 '<li><b>Saving:</b> your place is saved after every answer.</li></ul><button id="shx">Close</button>';
function showRules(){sheet.innerHTML=RULES;sheet.classList.remove('tall');sheet.hidden=false;$('shx').onclick=()=>sheet.hidden=true;$('shx').focus({preventScroll:true});sheet.scrollTop=0}
function bindShelf(){app.querySelectorAll('[data-shelf]').forEach(b=>b.onclick=()=>showInfo(b.dataset.shelf))}
function showInfo(id){const a=ART.find(x=>x.id===id),w=S.won[id],nx=nextArt();
 sheet.innerHTML='<h2>'+esc(a.name)+'</h2><p class="note">'+esc(a.sub)+'</p><p>'+(w?({washed:'Won after washing at the laver.',miss:'Won after your one allowed miss.',clean:'Won clean, no misses.'}[w]):(nx&&nx.id===id?'This is your next stop on the walk.':'Comes later in the walk. '+BOARDS[CUR].walk))+'</p><h3>Read the study</h3><p>'+a.study.map(link).join('<br>')+'</p><button id="shx">Close</button>';
 sheet.classList.remove('tall');sheet.hidden=false;$('shx').onclick=()=>sheet.hidden=true;$('shx').focus()}

function startArt(id){sheet.hidden=true;S.redeal=null;const a=ART.find(x=>x.id===id),n=1+Math.floor(Math.random()*3);
 // One question: a hard one (3-5 points). Two or three: easier ones (1-3), now and then one 4.
 const fit=i=>n===1?a.q[i].p>=3:(a.q[i].p<=3),pref=l=>freshest(id,l);
 // Almost every question stays on the article itself; one that wanders (x) is dealt only now and then, never more than one.
 const stray=Math.random()<.15,all=a.q.map((q,i)=>i).filter(i=>!a.q[i].x);let deal=pref(all.filter(fit)).slice(0,n);
 if(stray){const w=pref(a.q.map((q,i)=>i).filter(i=>a.q[i].x&&fit(i)));if(w.length)deal[deal.length-1]=w[0]}
 if(n>1&&Math.random()<.25){const four=pref(all.filter(i=>a.q[i].p===4));if(four.length)deal[deal.length-1]=four[0]}
 if(deal.length<n)deal=deal.concat(pref(all.filter(i=>!deal.includes(i))).slice(0,n-deal.length));
 deal=shuf(deal);
 deal.forEach(i=>mark(id,i));S.run={id,deal,pos:0,cast:true,earned:0,manna:false};save();render();window.scrollTo(0,0)}

function runView(){const r=S.run,a=ART.find(x=>x.id===r.id);
 if(r.cast){app.innerHTML='<h2>'+esc(a.name)+'</h2><div class="card" style="text-align:center">'+icon(a.id,84)+'<p>The lot is cast for how many questions this article deals.</p><div class="lotrow">'+[1,2,3].map(n=>'<div class="lot" id="lot'+n+'">'+n+'</div>').join('')+'</div><p id="lotmsg" class="q">&nbsp;</p><button class="go" id="lotgo" disabled>Begin</button></div>';
  const n=r.deal.length;let k=0;const steps=still?0:9;
  const spin=()=>{document.querySelectorAll('.lot').forEach(l=>l.classList.remove('hit'));
   if(k<steps){$('lot'+[1,2,3][k%3]).classList.add('hit');k++;setTimeout(spin,110+k*12)}
   else{$('lot'+n).classList.add('hit');$('lotmsg').textContent='The lot falls: '+n+(n===1?' question, a hard one,':' questions')+' at '+a.name.replace(/^The /,'the ')+'.';$('lotgo').disabled=false;$('lotgo').focus()}};
  spin();$('lotgo').onclick=()=>{r.cast=false;save();render()};return}
 const qi=r.deal[r.pos],q=a.q[qi];
 app.innerHTML='<div class="qhead"><span>'+esc(a.name)+' · question '+(r.pos+1)+' of '+r.deal.length+'</span><span>'+q.p+' pt <span class="pips">'+[1,2,3,4,5].map(i=>'<i class="'+(i<=q.p?'f':'')+'"></i>').join('')+'</span></span></div>'+
 '<div class="card"><p class="note" style="margin:0">The lot dealt a '+q.p+'-point question.</p><p class="q">'+esc(q.q)+'</p><div id="game"></div><div class="tools"><button id="manna">Use manna ('+S.manna+' left)</button><button id="lock" hidden>Lock in my answer</button></div><div id="fb"></div></div>'+
 '<p class="note">Points on this path: '+S.score+'. Articles on the shelf: '+Object.keys(S.won).length+'/'+ART.length+'.</p>';
 const G=GAMES[q.k](q,$('game'),ok=>finish(q,ok));
 const mb=$('manna');mb.disabled=!S.manna||r.manna||!G.manna;
 mb.onclick=()=>{if(!S.manna||r.manna)return;S.manna--;r.manna=true;save();G.manna();mb.disabled=true;mb.textContent='Manna used ('+S.manna+' left)'};
 const lk=$('lock');if(G.lock){lk.hidden=false;lk.onclick=()=>G.lock()}
}
function finish(q,ok){const r=S.run,a=ART.find(x=>x.id===r.id);
 document.querySelectorAll('#game button,#manna,#lock').forEach(b=>b.disabled=true);
 S.dealt+=q.p;const qi=r.deal[r.pos];S.seen[a.id]=[...new Set([...(S.seen[a.id]||[]),qi])];
 let covered=false;
 if(ok){S.score+=q.p;r.earned+=q.p;S.streak++;S.best=Math.max(S.best,S.streak)}else{S.score-=1;S.misses++;S.streak=0;if(!S.slip){S.slip=true;covered=true;S.covered=[...new Set([...(S.covered||[]),a.id])]}}
 r.manna=false;
 const last=r.pos+1>=r.deal.length;
 let next;
 if(!ok&&!covered){next='Go to the laver';S.run=null;S.view='laver';S.pending=a.id}
 else if(!ok){next='Deal this article again';S.run=null;S.view='board';S.redeal=a.id}
 else if(last){next='Place it on the shelf';S.won[a.id]=(S.washed||[]).includes(a.id)?'washed':(S.covered||[]).includes(a.id)?'miss':'clean';S.run=null;S.view='placed';S.placed=a.id}
 else{r.pos++;next='Next question'}
 save();
 $('fb').innerHTML='<div class="fb '+(ok?'ok':'no')+'"><b>'+(ok?'Right. +'+q.p+' points':covered?'Missed. −1 point. The article is not won. This was your one allowed miss on this path, so you stay here and the lot deals this article again.':'Missed again. −1 point. Time to wash at the laver.')+'</b><p>'+esc(q.w)+'</p><p class="note">Read more: '+link(q.s||a.study[a.study.length>1?1:0])+'</p></div><button class="go" id="nx">'+next+'</button>';
 $('nx').onclick=()=>{if(S.view==='placed'){S.view='board';save();placedView(a)}else if(S.redeal){const id=S.redeal;S.redeal=null;startArt(id)}else render();window.scrollTo(0,0)};$('nx').focus({preventScroll:true});
}
function placedView(a){const w=S.won[a.id];
 if(!nextArt()){S.done=true;save();return render()}
 app.innerHTML='<h2>'+esc(a.name)+' is on your shelf</h2><div class="card" style="text-align:center">'+icon(a.id,96)+'<p>'+({washed:'Won after washing at the laver.',miss:'Won after your one allowed miss.',clean:'Won clean.'}[w])+'</p><p>Read the study: '+a.study.map(link).join(' · ')+'</p></div><h3>Your shelf</h3>'+shelf()+'<button class="go" id="bk">Walk on to '+esc(nextArt().name)+'</button>';
 bindShelf();$('bk').onclick=()=>startArt(nextArt().id)}

function laverView(){
 if(S.laverQ==null){S.laverQ=freshest('laver',LAVER.map((q,i)=>i))[0];mark('laver',S.laverQ);save()}
 const q=LAVER[S.laverQ],again=(S.laverTries||0)>0;
 app.innerHTML='<h2>The laver</h2><div class="laver"><p style="margin:0">'+(again?'Not clean yet. Wash again: answer this one to go on. A miss here costs 1 point.':'A miss means washing before you go on. Answer one question from anywhere in the Bible. A miss here costs 1 point, and you wash again until you answer one right.')+'</p><p class="q">'+esc(q.q)+'</p><div id="game"></div><div id="fb"></div></div>';
 (GAMES[q.k||'choice'])(q,$('game'),ok=>{document.querySelectorAll('#game button').forEach(b=>b.disabled=true);
  S.laverUsed.push(S.laverQ);S.laverQ=null;
  if(ok){S.laverTries=0;S.washed=[...new Set([...(S.washed||[]),S.pending])];S.view='cast'}else{S.laverTries=(S.laverTries||0)+1;S.score-=1;S.laverMiss=(S.laverMiss||0)+1}
  save();
  $('fb').innerHTML='<div class="fb '+(ok?'ok':'no')+'"><b>'+(ok?'Washed. You are clean.':'Not clean yet. −1 point.')+'</b><p>'+esc(q.w)+'</p>'+(q.s?'<p class="note">Read more: '+link(q.s)+'</p>':'')+'</div><button class="go" id="nx">'+(ok?'Cast the lot':'Wash again')+'</button>';
  $('nx').onclick=()=>{render();window.scrollTo(0,0)}})}
function castView(){const others=PATHS.filter(p=>p.id!==CUR),open=openPaths(),here=pathOf(CUR);
 if(S.castTo==null||!PA[S.castTo]){S.castTo=open.length?open[Math.floor(Math.random()*open.length)].id:CUR;save()}
 const land=pathOf(S.castTo),stay=S.castTo===CUR;
 const tag=p=>!PA[p.id]?'still being built':load(p.id).done?'badge earned':p.n+' articles';
 app.innerHTML='<h2>The lot is cast</h2><p>You leave '+esc(here.name.replace(/^The /,'the '))+'. The lot decides which path you walk next. Paths still being built, and paths whose badge you have earned, are passed over.</p><div class="castlist">'+others.map(p=>'<div id="c_'+p.id+'">'+esc(p.name)+' <span class="note">('+tag(p)+')</span></div>').join('')+'</div><p id="cm" class="q">&nbsp;</p><button class="go" id="cg" disabled>'+(stay?'Return to ':'Walk to ')+esc(land.name.replace(/^The /,'the '))+'</button>';
 let k=0;const steps=still?0:14;
 const spin=()=>{document.querySelectorAll('.castlist div').forEach(d=>d.classList.remove('hit'));
  if(k<steps){$('c_'+others[k%others.length].id).classList.add('hit');k++;setTimeout(spin,90+k*10)}
  else{if(!stay)$('c_'+land.id).classList.add('hit');$('cm').textContent=stay?'No other open path is ready yet, so the lot brings you back to '+here.name.replace(/^The /,'the ')+', which waits where you left it.':'The lot fell to '+land.name+'.'+(S.done?'':' '+here.name+' waits where you left it.');$('cg').disabled=false}};
 spin();$('cg').onclick=()=>{const to=S.castTo;S.castTo=null;S.view=S.done?'finished':'board';save();if(to!==CUR)switchTo(to);S.slip=false;if(S.view==='cast')S.view='board';save();render();window.scrollTo(0,0)}}

function badgeView(){const p=pct(),g=grade(p);
 app.innerHTML=pathsRow()+'<h2>'+esc(pathOf(CUR).name)+' badge</h2><div class="medal" style="background:'+g[2]+';color:'+(['Blue','Scarlet',"Goats' Hair"].includes(g[0])?'#fff':'#1b1208')+'">'+esc(g[0])+'</div>'+
 '<p style="text-align:center">'+S.score+' points of '+S.dealt+' dealt ('+p+'%). '+S.misses+' miss'+(S.misses==1?'':'es')+'. Longest run without a miss: '+S.best+'.</p>'+
 '<div class="ladder">'+GRADES.map(x=>'<div class="'+(x===g?'me':'')+'"><i style="background:'+x[2]+'"></i><span>'+esc(x[0])+'</span><span>'+(x[1]==100?'every answer right':x[1]?x[1]+'% and up':'below 50%')+'</span></div>').join('')+'</div>'+
 '<h3>Your shelf</h3>'+shelf()+'<p class="note">'+(openPaths().length?'The next badge waits on whichever path the lot gives you.':'The other paths are still being built. Each one opens as soon as it is ready.')+' Start over opens only after all seven badges.</p>'+(openPaths().length?'<button class="go" id="castnext">Cast the lot for your next path</button>':'')+'<button class="go" id="fin">See the finished board</button>';bindShelf();$('castnext')&&($('castnext').onclick=()=>{S.view='cast';save();render();window.scrollTo(0,0)});$('fin').onclick=()=>{S.view='finished';save();render();window.scrollTo(0,0)}}

// ---------- the games ----------
const GAMES={
choice(q,el,done){const o=shuf(q.o.map((t,i)=>({t,r:i===0})));
 el.innerHTML='<div class="opts">'+o.map((x,i)=>'<button data-i="'+i+'">'+esc(x.t)+'</button>').join('')+'</div>';
 const bs=[...el.querySelectorAll('button')];
 bs.forEach(b=>b.onclick=()=>{const x=o[b.dataset.i];b.classList.add(x.r?'right':'wrong');if(!x.r)bs[o.findIndex(y=>y.r)].classList.add('right');done(x.r)});
 return{manna(){let n=o.length>3?2:1;o.forEach((x,i)=>{if(!x.r&&n>0){bs[i].classList.add('gone');n--}})}}},
multi(q,el,done){const it=shuf(q.items.map(([t,r])=>({t,r:!!r,on:false,lock:false})));
 const draw=()=>{el.innerHTML='<p class="note">Choose every one that belongs, then lock in.</p><div class="chips">'+it.map((x,i)=>x.gone?'':'<button class="chip'+(x.on?' sel':'')+(x.lock?' lock':'')+'" data-i="'+i+'">'+esc(x.t)+'</button>').join('')+'</div>';
  el.querySelectorAll('.chip').forEach(b=>b.onclick=()=>{const x=it[b.dataset.i];if(x.lock)return;x.on=!x.on;draw()})};draw();
 return{lock(){const ok=it.every(x=>x.on===x.r);el.querySelectorAll('.chip').forEach(b=>{const x=it[b.dataset.i];if(x.r)b.classList.add('right');else if(x.on)b.classList.add('wrong');b.disabled=true});done(ok)},
  manna(){const r=it.find(x=>x.r&&!x.on);if(r){r.on=true;r.lock=true}const w=it.filter(x=>!x.r&&!x.gone);w.slice(0,2).forEach(x=>{x.gone=true});draw()}}},
buckets(q,el,done){const it=shuf(q.items.map(([t,b])=>({t,b,pick:null,lock:false})));
 const na=it.filter(x=>x.b=='a').length;const draw=()=>{el.innerHTML='<p class="note">'+esc(q.a[0])+' ('+esc(q.a[1])+') or '+esc(q.b[0])+' ('+esc(q.b[1])+')? Set each one, then lock in.</p><p class="hint">Hint: '+na+' go to '+esc(q.a[0])+' and '+(it.length-na)+' to '+esc(q.b[0])+'.</p>'+it.map((x,i)=>'<div class="sortrow" data-row="'+i+'"><span>'+esc(x.t)+'</span><span class="two"><button data-i="'+i+'" data-b="a" class="'+(x.pick=='a'?'sel':'')+'">'+esc(q.a[0])+'</button><button data-i="'+i+'" data-b="b" class="'+(x.pick=='b'?'sel':'')+'">'+esc(q.b[0])+'</button></span></div>').join('');
  el.querySelectorAll('.two button').forEach(b=>b.onclick=()=>{const x=it[b.dataset.i];if(x.lock)return;x.pick=b.dataset.b;draw()})};draw();
 return{lock(){if(it.some(x=>!x.pick)){$('fb').innerHTML='<p class="note">Set every line first.</p>';return}const ok=it.every(x=>x.pick===x.b);el.querySelectorAll('.sortrow').forEach(r=>{const x=it[r.dataset.row];r.classList.add(x.pick===x.b?'right':'wrong')});done(ok)},
  manna(){it.filter(x=>!x.lock).slice(0,Math.ceil(it.length/3)).forEach(x=>{x.pick=x.b;x.lock=true});draw()}}},
lamps(q,el,done){const it=shuf(q.items.map(([t,r])=>({t,r:!!r,on:false,lock:false})));
 const fl='<svg viewBox="0 0 34 40" aria-hidden="true"><path class="fl" d="M17 3c5 7 7 11 7 15a7 7 0 0 1-14 0c0-4 2-8 7-15z"/><path d="M4 28h26l-4 8H8z" fill="#d9b25c"/></svg>';
 const nt=it.filter(x=>x.r).length;const draw=()=>{el.innerHTML='<p class="note">Tap a lamp to light it. Tap again to put it out. Then lock in.</p><p class="hint">Hint: '+nt+' of the '+it.length+' are true.</p><div class="lamps">'+it.map((x,i)=>'<button class="lamp'+(x.on?' lit':'')+'" data-i="'+i+'">'+fl+'<span>'+esc(x.t)+'</span></button>').join('')+'</div>';
  el.querySelectorAll('.lamp').forEach(b=>b.onclick=()=>{const x=it[b.dataset.i];if(x.lock)return;x.on=!x.on;draw()})};draw();
 return{lock(){const ok=it.every(x=>x.on===x.r);el.querySelectorAll('.lamp').forEach(b=>{const x=it[b.dataset.i];b.classList.add(x.on===x.r?'right':'wrong');b.disabled=true});done(ok)},
  manna(){const a=it.find(x=>x.r&&!x.lock),b=it.find(x=>!x.r&&!x.lock);if(a){a.on=true;a.lock=true}if(b){b.on=false;b.lock=true}draw()}}},
order(q,el,done){const pool=shuf(q.items.map((t,i)=>({t,i}))),seq=[pool.find(x=>x.i===0)];let fixed=1;
 const draw=()=>{el.innerHTML='<p class="note">Tap the steps in order. Tap a placed step to take it back.</p><p class="hint">Hint: the first step is placed for you.</p><div class="build" data-ph="Your order builds here">'+seq.map((x,k)=>'<button class="chip'+(k<fixed?' lock':'')+'" data-k="'+k+'" style="width:100%;text-align:left"><span class="ordernum">'+(k+1)+'</span>'+esc(x.t)+'</button>').join('')+'</div><div class="chips">'+pool.filter(x=>!seq.includes(x)).map(x=>'<button class="chip" data-p="'+x.i+'" style="text-align:left">'+esc(x.t)+'</button>').join('')+'</div>';
  el.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{const k=+b.dataset.k;if(k<fixed)return;seq.splice(k,1);draw()});
  el.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{seq.push(pool.find(x=>x.i==b.dataset.p));draw()})};draw();
 return{lock(){if(seq.length<pool.length){$('fb').innerHTML='<p class="note">Place every step first.</p>';return}const ok=seq.every((x,k)=>x.i===k);el.querySelectorAll('[data-k]').forEach(b=>{const k=+b.dataset.k;b.classList.add(seq[k].i===k?'right':'wrong')});
  if(!ok)el.insertAdjacentHTML('beforeend','<p class="note">The order: '+q.items.map((t,i)=>(i+1)+'. '+esc(t)).join(' ')+'</p>');done(ok)},
  manna(){seq.length=0;seq.push(pool.find(x=>x.i===0),pool.find(x=>x.i===1),pool.find(x=>x.i===2));fixed=3;draw()}}},
verse(q,el,done){const words=q.text.split(' ');let chips=shuf(words.map((w,i)=>({w,i})).concat(q.decoys.slice(0,2).map((w,i)=>({w,i:-1-i}))));
 const give=Math.min(4,words.length-2);const seq=[];for(let i=0;i<give;i++)seq.push(chips.find(x=>x.i===i));let fixed=give;
 const draw=()=>{el.innerHTML='<p class="note">Tap the words in order. Two words do not belong. Tap a placed word to take it back.</p><p class="hint">Hint: the first '+give+' words are placed for you.</p><div class="build" data-ph="The verse builds here">'+seq.map((x,k)=>'<button class="chip'+(k<fixed?' lock':'')+'" data-k="'+k+'">'+esc(x.w)+'</button>').join('')+'</div><div class="chips">'+chips.filter(x=>!seq.includes(x)).map(x=>'<button class="chip" data-p="'+x.i+'">'+esc(x.w)+'</button>').join('')+'</div>';
  el.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{const k=+b.dataset.k;if(k<fixed)return;seq.splice(k,1);draw()});
  el.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{seq.push(chips.find(x=>x.i==b.dataset.p));draw()})};draw();
 return{lock(){const got=seq.map(x=>x.w).join(' '),ok=got===q.text;el.querySelector('.build').classList.add(ok?'right':'wrong');el.querySelectorAll('[data-k]').forEach(b=>b.classList.add(ok?'right':'wrong'));
  if(!ok)el.insertAdjacentHTML('beforeend','<p class="note">The verse: "'+esc(q.text)+'"</p>');done(ok)},
  manna(){chips=chips.filter(x=>x.i>=0);seq.length=0;const n=Math.min(words.length-1,give+Math.max(2,Math.ceil(words.length/4)));for(let i=0;i<n;i++)seq.push(chips.find(x=>x.i===i));fixed=n;draw()}}},
// Shared: a verse with blanks, filled by tapping a blank and then a word tile (Guess the Greek, Spot the Name, Sort the Verses).
blanks(rows,opts,el,done,note,hint){const B=[];rows.forEach(r=>r.seg.forEach(x=>{if(typeof x!=='string')B.push({a:x.a,v:null,lock:false})}));let cur=0;const gone=new Set();
 const tiles=shuf(opts.map((t,i)=>({t,i})));
 const draw=()=>{let k=0;el.innerHTML='<p class="note">'+note+'</p>'+(hint?'<p class="hint">'+hint+'</p>':'')+rows.map(r=>'<div class="vtext">'+r.seg.map(x=>{if(typeof x==='string')return esc(x);const i=k++,b=B[i];return '<button class="blank'+(i===cur?' cur':'')+(b.v?' got':'')+(b.lock?' lock':'')+'" data-b="'+i+'">'+(b.v?esc(b.v):'&nbsp;?&nbsp;')+'</button>'}).join('')+(r.ref?' <span class="ref">('+esc(r.ref)+')</span>':'')+'</div>').join('')+
  '<div class="chips tiles">'+tiles.filter(x=>!gone.has(x.t)).map(x=>'<button class="chip'+(B.some(b=>b.v===x.t)?' used':'')+'" data-t="'+x.i+'">'+esc(x.t)+'</button>').join('')+'</div>';
  el.querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>{const i=+b.dataset.b;if(B[i].lock)return;if(B[i].v&&cur===i)B[i].v=null;cur=i;draw()});
  el.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{const t=opts[+b.dataset.t];if(B[cur].lock)return;B.forEach(x=>{if(x.v===t&&!x.lock)x.v=null});B[cur].v=t;const nx=B.findIndex(x=>!x.v);cur=nx<0?cur:nx;draw()})};draw();
 return{lock(){if(B.some(x=>!x.v)){$('fb').innerHTML='<p class="note">Fill every blank first.</p>';return}$('fb').innerHTML='';const ok=B.every(x=>x.v===x.a);
  el.querySelectorAll('[data-b]').forEach(b=>{const x=B[+b.dataset.b];b.classList.add(x.v===x.a?'right':'wrong');if(x.v!==x.a)b.insertAdjacentHTML('afterend','<span class="fix">'+esc(x.a)+'</span>')});el.querySelectorAll('button').forEach(b=>b.disabled=true);done(ok)},
  manna(){const x=B.find(x=>!x.lock&&x.v!==x.a);if(x){B.forEach(y=>{if(y.v===x.a&&!y.lock)y.v=null});x.v=x.a;x.lock=true}const used=new Set(B.map(x=>x.a));const w=shuf(opts.filter(t=>!used.has(t)&&!gone.has(t)));w.slice(0,Math.max(1,w.length-1)).forEach(t=>gone.add(t));const nx=B.findIndex(x=>!x.v);cur=nx<0?0:nx;draw()}}},
fill(q,el,done){return GAMES.blanks([{seg:[q.before,{a:q.o[0]},q.after],ref:q.ref}],q.o,el,done,'Tap the word that fills the blank, then lock in.')},
spot(q,el,done){const n=q.seg.filter(x=>typeof x!=='string').length;return GAMES.blanks([{seg:q.seg,ref:q.ref}],q.opts,el,done,'Tap a blank, then the word that belongs there. Lock in when every blank is filled.','Hint: '+n+' of the '+q.opts.length+' words are used.')},
sortv(q,el,done){return GAMES.blanks(q.items.map(([a,b,c,r])=>({seg:[a,{a:b},c],ref:r})),q.opts,el,done,'Each verse is missing a word. Tap a blank, then its word. Lock in when every blank is filled.','Hint: '+q.items.length+' of the '+q.opts.length+' words are used, one per verse.')},
odd(q,el,done){el.innerHTML='<p class="note">Which one does not belong?</p><div id="oddc"></div>';return GAMES.choice(q,el.querySelector('#oddc'),done)},
hunt(q,el,done){const toks=q.text.split(/\s+/);const clean=t=>t.toLowerCase().replace(/[^a-z]/g,'');const find=new Set(q.find.map(clean));
 const W=toks.map(t=>({t,on:false,lock:false,r:false}));const seenW=new Set();W.forEach(w=>{const c=clean(w.t);if(find.has(c)&&!seenW.has(c)){w.r=true;seenW.add(c)}});
 const draw=()=>{el.innerHTML='<p class="note">Tap each word you are hunting for. Tap again to let it go. Then lock in.</p><p class="hint">Hint: find '+q.find.length+' words.</p><div class="vtext hunt">'+W.map((w,k)=>'<button class="hw'+(w.on?' sel':'')+'" data-w="'+k+'">'+esc(w.t)+'</button>').join(' ')+' <span class="ref">('+esc(q.ref)+')</span></div>';
  el.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{const w=W[+b.dataset.w];if(w.lock)return;w.on=!w.on;draw()})};draw();
 return{lock(){if(!W.some(w=>w.on)){$('fb').innerHTML='<p class="note">Tap the words first.</p>';return}$('fb').innerHTML='';
  const on=W.filter(w=>w.on).map(w=>clean(w.t));const ok=on.every(c=>find.has(c))&&[...find].every(f=>on.includes(f));
  el.querySelectorAll('[data-w]').forEach(b=>{const w=W[+b.dataset.w];const want=find.has(clean(w.t));if(w.on)b.classList.add(want?'right':'wrong');else if(w.r)b.classList.add('missed');b.disabled=true});done(ok)},
  manna(){for(let n=0;n<Math.max(1,Math.floor(find.size/2));n++){const w=W.find(w=>w.r&&!w.on);if(w){w.on=true;w.lock=true}}draw()}}},
flip(q,el,done){const cards=shuf(q.pairs.flatMap((p,i)=>[{t:p[0],i},{t:p[1],i}]));let open=[],turns=4,busy=false,got=0;const doneSet=new Set();
 el.innerHTML='<p class="note">Turn two cards at a time. Match each pair. Four wrong turns are allowed.</p><p class="note" id="slip">Wrong turns left: 4</p><div class="flip">'+cards.map((c,k)=>'<button class="card2" data-c="'+k+'" data-i="'+c.i+'"><span>'+esc(c.t)+'</span></button>').join('')+'</div>';
 const bs=[...el.querySelectorAll('[data-c]')];
 const show=(k,on)=>bs[k].classList.toggle('up',on);
 const matched=i=>{doneSet.add(i);cards.forEach((c,k)=>{if(c.i===i){bs[k].classList.add('up','done');bs[k].disabled=true}});got++;if(got===q.pairs.length)done(true)};
 bs.forEach((b,k)=>b.onclick=()=>{if(busy||open.includes(k)||doneSet.has(cards[k].i))return;show(k,true);open.push(k);
  if(open.length===2){const [x,y]=open;open=[];if(cards[x].i===cards[y].i){matched(cards[x].i)}else{busy=true;turns--;$('slip').textContent='Wrong turns left: '+Math.max(0,turns);
   if(turns<0){busy=false;bs.forEach((b,k)=>{b.classList.add('up');b.disabled=true;if(!doneSet.has(cards[k].i))b.classList.add('wrong')});
    el.insertAdjacentHTML('beforeend','<p class="note">The pairs: '+q.pairs.map(p=>esc(p[0])+' = '+esc(p[1])).join('; ')+'</p>');done(false);return}
   setTimeout(()=>{show(x,false);show(y,false);busy=false},still?400:1100)}}});
 return{manna(){const i=q.pairs.findIndex((p,i)=>!doneSet.has(i));open.forEach(k=>show(k,false));open=[];if(i>=0)matched(i)}}},
wrong(q,el,done){const clean=t=>t.toLowerCase().replace(/[^a-z]/g,'');let hit=false;
 const W=q.text.split(/\s+/).map(t=>{let trap=false;if(!hit&&clean(t)===q.from.toLowerCase()){hit=true;trap=true;t=t.replace(new RegExp(q.from,'i'),q.to)}return {t,trap,gone:false}});let sel=-1;
 const draw=()=>{el.innerHTML='<p class="note">Tap the word that is not in the verse, then lock in.</p><div class="vtext hunt">'+W.map((w,k)=>'<button class="hw'+(k===sel?' sel':'')+(w.gone?' gone':'')+'" data-w="'+k+'"'+(w.gone?' disabled':'')+'>'+esc(w.t)+'</button>').join(' ')+' <span class="ref">('+esc(q.ref)+')</span></div>';
  el.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{sel=+b.dataset.w;draw()})};draw();
 return{lock(){if(sel<0){$('fb').innerHTML='<p class="note">Tap a word first.</p>';return}$('fb').innerHTML='';const ok=W[sel].trap;
  el.querySelectorAll('[data-w]').forEach(b=>{const w=W[+b.dataset.w];if(+b.dataset.w===sel)b.classList.add(ok?'right':'wrong');else if(w.trap)b.classList.add('missed');b.disabled=true});
  el.insertAdjacentHTML('beforeend','<p class="note">The wrong word was "'+esc(q.to)+'". The verse says "'+esc(q.from)+'".</p>');done(ok)},
  manna(){const others=shuf(W.filter(w=>!w.trap&&!w.gone));others.slice(0,Math.floor(others.length*2/3)).forEach(w=>w.gone=true);if(sel>=0&&W[sel].gone)sel=-1;draw()}}},
match(q,el,done){const L=shuf(q.pairs.map((p,i)=>({t:p[0],i}))),R=shuf(q.pairs.map((p,i)=>({t:p[1],i})));let sel=null,slips=1,got=0;const doneSet=new Set();
 el.innerHTML='<p class="note">Tap a name, then what goes with it. One slip is allowed.</p><p class="note" id="slip">Slips left: 1</p><div class="match"><div>'+L.map(x=>'<button data-l="'+x.i+'">'+esc(x.t)+'</button>').join('')+'</div><div>'+R.map(x=>'<button data-r="'+x.i+'">'+esc(x.t)+'</button>').join('')+'</div></div>';
 const lb=[...el.querySelectorAll('[data-l]')],rb=[...el.querySelectorAll('[data-r]')];
 const pair=i=>{doneSet.add(i);lb.find(b=>b.dataset.l==i).className='done';rb.find(b=>b.dataset.r==i).className='done';got++;if(got===q.pairs.length)done(true)};
 lb.forEach(b=>b.onclick=()=>{if(doneSet.has(+b.dataset.l))return;lb.forEach(x=>x.classList.remove('sel'));b.classList.add('sel');sel=+b.dataset.l});
 rb.forEach(b=>b.onclick=()=>{const i=+b.dataset.r;if(sel==null||doneSet.has(i))return;
  if(i===sel){pair(i);sel=null}else{b.classList.add('flash');setTimeout(()=>b.classList.remove('flash'),500);slips--;$('slip').textContent='Slips left: '+Math.max(0,slips);
   if(slips<0){q.pairs.forEach((p,k)=>{if(!doneSet.has(k)){lb.find(x=>x.dataset.l==k).className='done';rb.find(x=>x.dataset.r==k).className='done'}});done(false)}}});
 return{manna(){const k=q.pairs.findIndex((p,k)=>!doneSet.has(k));if(k>=0)pair(k)}}}
};
if(S.view==='placed'){S.view='board'}
$('ssg-rules')&&($('ssg-rules').onclick=showRules);
render();
}
