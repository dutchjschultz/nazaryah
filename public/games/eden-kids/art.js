// eden-kids art 1221 V1.js
// V1: the garden picture, one piece per question.
{let seed=7;const R=(a,b)=>{seed=(seed*16807)%2147483647;return a+(b-a)*seed/2147483647},N=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const c=(x,y,r,f,o=1)=>`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="${f}" opacity="${o}"/>`;
const crown=(x,y,w,h,cols,n)=>cols.map((col,k)=>N(n,()=>{const a=R(0,6.28),d=Math.sqrt(R(0,1));return c(x+Math.cos(a)*d*w-k*w*.13,y+Math.sin(a)*d*h-k*h*.2,R(11,21)-k*3,col)})).join('');
const P=[
// the light
`<rect width="600" height="300" fill="url(#ekg-dawn)"/><circle cx="420" cy="232" r="150" fill="url(#ekg-glow)"/><circle cx="420" cy="232" r="33" fill="#fff3c4"/>`,
// the river
`<path d="M418 262C400 285 452 298 420 322C376 352 300 350 268 392C248 420 262 450 268 470H452C426 440 424 414 452 386C486 354 500 330 466 304C440 286 446 274 436 262Z" fill="url(#ekg-riv)"/>${[[400,340,60],[330,380,70],[310,425,86],[436,300,24],[350,452,60]].map(([x,y,w])=>`<path d="M${x} ${y}q${w/2} -7 ${w} 0" stroke="#fff2cf" stroke-width="3" fill="none" stroke-linecap="round" opacity=".75"/>`).join('')}`,
// the stars
N(34,()=>c(R(10,590),R(8,125),R(.9,2.3),'#fffbe6'))+`<path d="M112 44a24 24 0 1 0 22 36a20 20 0 0 1 -22 -36Z" fill="#fff6d8"/>`,
// the hills
`<rect y="284" width="600" height="186" fill="#3a7a45"/><path d="M0 262C70 205 140 214 210 246C280 200 350 216 420 262H600V300H0Z" fill="#7fa58a"/><path d="M440 264C500 214 560 218 600 240V310H420Z" fill="#6a967c"/><path d="M0 286C110 246 230 262 330 300C300 330 250 350 230 400C222 430 230 455 236 470H0Z" fill="#4d8a4f"/><path d="M600 280C540 272 500 290 480 304C510 330 496 356 462 388C440 412 446 440 470 470H600Z" fill="#418048"/><path d="M0 380C70 360 150 372 226 412V470H0Z" fill="#37713f"/>`,
// the tree of life
`<path d="M188 392C204 340 196 300 190 262L214 240L222 282L250 246L262 256C236 296 232 344 254 394C232 384 212 386 188 392Z" fill="#7a4b2b"/><path d="M188 392C204 340 196 300 190 262L200 254C214 310 214 350 206 387Z" fill="#a56e42"/>${crown(220,196,92,58,['#1f6b3d','#349a50','#7cc862'],34)}${N(17,()=>{const a=R(0,6.28),d=Math.sqrt(R(.05,1));const x=216+Math.cos(a)*d*84,y=192+Math.sin(a)*d*50;return c(x,y,6.5,'#e8472f')+c(x-2,y-2.2,2,'#ffd0a8')})}`,
// the serpent
`<path d="M56 440C84 410 112 452 138 430C160 410 176 440 196 424C206 414 206 402 196 396" fill="none" stroke="#5b2a63" stroke-width="13" stroke-linecap="round"/><path d="M56 440C84 410 112 452 138 430C160 410 176 440 196 424" fill="none" stroke="#d9a441" stroke-width="4" stroke-dasharray="5 9" stroke-linecap="round"/><ellipse cx="190" cy="392" rx="13" ry="8.5" fill="#5b2a63"/>${c(186,390,1.9,'#ffe08a')}<path d="M177 393h-9l-5 -3m5 3l-5 4" stroke="#e8472f" stroke-width="1.8" fill="none"/>`,
// the deer
`<g transform="translate(486 318)"><path d="M8 40C6 26 20 22 40 23C50 23 56 18 58 6L62 -6C66 -12 76 -10 82 -3L80 3L72 5C72 18 70 32 62 40L62 74H57L55 46C44 50 32 49 24 46L20 74H15L15 50C10 48 8 45 8 40Z" fill="#b8713a"/><path d="M8 40C6 26 20 22 40 23C50 23 56 18 58 6L61 -3C66 14 58 34 30 36C20 36 12 36 8 40Z" fill="#d99455"/><path d="M63 -7C58 -18 60 -26 54 -34M60 -22L50 -24M66 -8C68 -18 74 -22 72 -34M70 -23L80 -28" stroke="#6b4426" stroke-width="3" fill="none" stroke-linecap="round"/>${c(72,-3,1.8,'#24150b')}${[[22,30],[32,28],[42,30],[28,35]].map(([x,y])=>c(x,y,1.8,'#fbe6c6')).join('')}</g>`,
// the fig tree
`<path d="M58 396C64 366 58 346 50 326L60 322L70 344L86 322L93 328C80 350 78 372 84 398Z" fill="#8a7358"/>${crown(70,302,50,34,['#2b5f3a','#4d8b46','#86ad4c'],16)}${N(8,()=>`<path transform="translate(${R(32,104).toFixed(0)} ${R(282,326).toFixed(0)})" d="M0 -7C2 -2 7 1 6 6C4 12 -4 12 -6 6C-7 1 -2 -2 0 -7Z" fill="#6a2f69"/>`)}`,
// the flowers
N(30,i=>{const l=i<17,x=l?R(8,215):R(480,592),y=l?R(418,462):R(408,462),f=['#ff8fa3','#fff1f0','#ffc53d','#c79bff'][i%4];return `<path d="M${x} ${y}v14" stroke="#1f5a30" stroke-width="2"/>`+[0,1,2,3,4].map(k=>c(x+4.6*Math.cos(k*1.257),y+4.6*Math.sin(k*1.257),3.4,f)).join('')+c(x,y,2.6,'#8a4b12')}),
// the flaming sword
`<ellipse cx="548" cy="196" rx="42" ry="100" fill="url(#ekg-fglow)"/><path d="M548 88C566 116 556 128 568 148C580 172 570 206 556 226H540C524 206 518 176 530 150C540 130 534 114 548 88Z" fill="#ff8a2b"/><path d="M548 112C558 134 552 144 560 160C566 182 560 206 553 224H543C534 206 530 182 538 160C544 146 540 132 548 112Z" fill="#ffd257"/><path d="M548 126L554 142V226H542V142Z" fill="#fffdf0"/><path d="M548 126L554 142V226H548Z" fill="#d8dfe4"/><rect x="528" y="225" width="40" height="7" rx="3.5" fill="#b9822b"/><rect x="544" y="231" width="8" height="24" rx="3" fill="#7a4b2b"/>${c(548,258,6,'#b9822b')}`
];
const order=[0,2,3,1,9,7,4,6,5,8];
document.getElementById('ekg-art').innerHTML=`<defs><linearGradient id="ekg-dawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2e4d7d"/><stop offset=".45" stop-color="#b77a9c"/><stop offset=".72" stop-color="#ffb37a"/><stop offset="1" stop-color="#ffe3a0"/></linearGradient><radialGradient id="ekg-glow"><stop offset="0" stop-color="#fff0b0" stop-opacity=".95"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient><radialGradient id="ekg-fglow"><stop offset="0" stop-color="#ffb04a" stop-opacity=".8"/><stop offset="1" stop-color="#ff8a2b" stop-opacity="0"/></radialGradient><linearGradient id="ekg-riv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd9a0"/><stop offset=".4" stop-color="#5fb0c4"/><stop offset="1" stop-color="#1f7396"/></linearGradient></defs><rect width="600" height="470" fill="#22384a"/>`+order.map(i=>`<g class="pc off" id="ekg-p${i}">${P[i]}</g>`).join('');}
