// eden-kids art 1221 V2.js
// V2 (Dutch 1221): two pictures, Eden and The Ark, also used small on the place cards.
// V1: the garden picture, one piece per question.
// The two pictures. Each has ten pieces, listed in the order a game colors them in; `draw` is the order they are painted, back to front.
const ART={};
{let seed=7;const R=(a,b)=>{seed=(seed*16807)%2147483647;return a+(b-a)*seed/2147483647},N=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const c=(x,y,r,f,o=1)=>`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="${f}" opacity="${o}"/>`;
const crown=(x,y,w,h,cols,n)=>cols.map((col,k)=>N(n,()=>{const a=R(0,6.28),d=Math.sqrt(R(0,1));return c(x+Math.cos(a)*d*w-k*w*.13,y+Math.sin(a)*d*h-k*h*.2,R(11,21)-k*3,col)})).join('');
ART.eden={names:['the light','the river','the stars','the hills','the tree of life','the serpent','the deer','the fig tree','the flowers','the flaming sword'],draw:[0,2,3,1,9,7,4,6,5,8],sky:'#22384a',
defs:`<linearGradient id="@dawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2e4d7d"/><stop offset=".45" stop-color="#b77a9c"/><stop offset=".72" stop-color="#ffb37a"/><stop offset="1" stop-color="#ffe3a0"/></linearGradient><radialGradient id="@glow"><stop offset="0" stop-color="#fff0b0" stop-opacity=".95"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient><radialGradient id="@fglow"><stop offset="0" stop-color="#ffb04a" stop-opacity=".8"/><stop offset="1" stop-color="#ff8a2b" stop-opacity="0"/></radialGradient><linearGradient id="@riv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd9a0"/><stop offset=".4" stop-color="#5fb0c4"/><stop offset="1" stop-color="#1f7396"/></linearGradient>`,
p:[
// the light
`<rect width="600" height="300" fill="url(#@dawn)"/><circle cx="420" cy="232" r="150" fill="url(#@glow)"/><circle cx="420" cy="232" r="33" fill="#fff3c4"/>`,
// the river
`<path d="M418 262C400 285 452 298 420 322C376 352 300 350 268 392C248 420 262 450 268 470H452C426 440 424 414 452 386C486 354 500 330 466 304C440 286 446 274 436 262Z" fill="url(#@riv)"/>${[[400,340,60],[330,380,70],[310,425,86],[436,300,24],[350,452,60]].map(([x,y,w])=>`<path d="M${x} ${y}q${w/2} -7 ${w} 0" stroke="#fff2cf" stroke-width="3" fill="none" stroke-linecap="round" opacity=".75"/>`).join('')}`,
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
`<ellipse cx="548" cy="196" rx="42" ry="100" fill="url(#@fglow)"/><path d="M548 88C566 116 556 128 568 148C580 172 570 206 556 226H540C524 206 518 176 530 150C540 130 534 114 548 88Z" fill="#ff8a2b"/><path d="M548 112C558 134 552 144 560 160C566 182 560 206 553 224H543C534 206 530 182 538 160C544 146 540 132 548 112Z" fill="#ffd257"/><path d="M548 126L554 142V226H542V142Z" fill="#fffdf0"/><path d="M548 126L554 142V226H548Z" fill="#d8dfe4"/><rect x="528" y="225" width="40" height="7" rx="3.5" fill="#b9822b"/><rect x="544" y="231" width="8" height="24" rx="3" fill="#7a4b2b"/>${c(548,258,6,'#b9822b')}`
]};
const arc=(r,col)=>`<path d="M${300-r} 330A${r} ${r} 0 0 1 ${300+r} 330" fill="none" stroke="${col}" stroke-width="11"/>`;
const sheep=(x,y,s,f)=>`<g transform="translate(${x} ${y}) scale(${f?-s:s} ${s})"><path d="M-15 8V25M-6 10V26M7 10V26M15 8V25" stroke="#4b3a30" stroke-width="4" stroke-linecap="round"/>${[[-15,0,10],[-6,-6,11],[6,-6,11],[15,0,10],[-7,5,11],[7,5,11]].map(a=>c(a[0],a[1],a[2],'#f4ead8')).join('')}<path d="M20 -13C29 -17 37 -11 36 -3C35 4 28 6 23 2C18 -2 16 -9 20 -13Z" fill="#4b3a30"/><path d="M21 -12L13 -9L20 -5Z" fill="#4b3a30"/>${c(30,-8,1.6,'#fff')}</g>`;
ART.ark={names:['the sky','the waters','the far mountains','the rain clouds','the raven','the dove','the ark','the sheep','the altar','the bow in the cloud'],draw:[0,9,3,2,1,6,8,7,4,5],sky:'#22384a',
defs:`<linearGradient id="@sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f7fb4"/><stop offset=".6" stop-color="#9fd0dc"/><stop offset="1" stop-color="#fdeec0"/></linearGradient><linearGradient id="@wa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fcbd3"/><stop offset="1" stop-color="#1d6a8c"/></linearGradient><linearGradient id="@hu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b87440"/><stop offset="1" stop-color="#6d3f22"/></linearGradient>`,
p:[
// the sky
`<rect width="600" height="340" fill="url(#@sk)"/>`,
// the waters
`<rect y="296" width="600" height="174" fill="url(#@wa)"/>${[[20,318,70],[120,336,90],[30,366,80],[470,314,80],[528,342,60],[96,398,70],[10,430,90]].map(([x,y,w])=>`<path d="M${x} ${y}q${w/4} -8 ${w/2} 0t${w/2} 0" stroke="#eefaf6" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>`).join('')}`,
// the far mountains
`<path d="M0 300L62 226L98 262L150 196L214 300Z" fill="#7d8fae"/><path d="M150 196L214 300H164L142 250Z" fill="#65779a"/><path d="M150 196L170 229L156 224L146 234L132 219Z" fill="#fff"/><path d="M438 300L508 214L540 250L570 222L600 252V300Z" fill="#7d8fae"/><path d="M508 214L540 250L570 300H520L500 252Z" fill="#65779a"/><path d="M508 214L526 235L512 232L502 241L491 235Z" fill="#fff"/>`,
// the rain clouds
[[96,70,1.25],[486,58,1.15],[300,34,.85]].map(([x,y,s])=>`<g transform="translate(${x} ${y}) scale(${s})">${[[-46,8,24],[-18,-8,32],[20,-4,30],[48,10,22]].map(a=>c(a[0],a[1],a[2],'#7f8ea3')).join('')}<rect x="-68" y="6" width="136" height="26" rx="13" fill="#6b7a91"/>${[[-50,4,17],[-20,-14,22],[18,-10,20]].map(a=>c(a[0]-4,a[1]-4,a[2],'#a9b6c6')).join('')}</g>`).join(''),
// the raven
`<g transform="translate(92 176)"><path d="M-6 4C-26 -26 -54 -30 -72 -20C-52 -16 -40 -4 -30 10Z" fill="#14161f"/><path d="M4 2C16 -30 44 -44 66 -38C48 -28 38 -8 24 10Z" fill="#232838"/><path d="M-46 24L-22 8C-8 -2 14 -2 28 6L44 8L30 14C16 24 -8 24 -20 20L-42 32Z" fill="#1b1e2a"/>${c(27,6,1.8,'#f5d98a')}</g>`,
// the dove
`<g transform="translate(420 158)"><path d="M6 2C-4 -30 -32 -46 -56 -40C-38 -28 -30 -8 -18 10Z" fill="#fff"/><path d="M-4 4C10 -28 40 -36 60 -26C42 -20 32 -4 22 12Z" fill="#e3ecf2"/><path d="M46 24L22 8C8 -2 -14 -2 -28 6L-42 9L-29 14C-16 24 8 24 20 20L42 34Z" fill="#fff"/><path d="M-40 9C-52 6 -60 12 -66 22M-50 10C-54 2 -62 2 -66 4C-64 10 -58 12 -50 10ZM-58 15C-56 24 -62 29 -67 30C-68 23 -65 17 -58 15Z" stroke="#3f7d3b" stroke-width="2" fill="#5fa04e"/>${c(-29,6,1.8,'#24303a')}<path d="M-34 6L-43 9L-34 12Z" fill="#e79a3c"/></g>`,
// the ark, resting on the mountain
`<path d="M150 470C176 410 214 372 262 352C330 330 420 334 470 366C520 398 560 430 600 440V470Z" fill="#6f7f52"/><path d="M262 352C330 330 420 334 470 366C430 372 400 392 376 420C352 392 310 366 262 352Z" fill="#8c9c63"/><path d="M196 268H452L436 338C432 352 424 358 410 358H238C224 358 216 352 212 338Z" fill="url(#@hu)"/><path d="M196 268H452L449 281H199ZM203 300H444.500L441.500 313H206ZM210 330H437.500L434 343H214Z" fill="#8a5230" opacity=".75"/><path d="M226 222H424L438 268H210Z" fill="#9a5f36"/><path d="M212 222L228 204H422L438 222Z" fill="#d39a5c"/>${N(8,i=>`<rect x="${240+i*22}" y="232" width="13" height="13" rx="1.500" fill="#3a2115"/>`)}<path d="M340 286H386V350H340Z" fill="#3a2115"/><path d="M340 350L318 386H366L386 350Z" fill="#c08a50"/><path d="M335 359H381M329 368H376M324 377H371" stroke="#7b4a29" stroke-width="2.500"/>`,
// the sheep
sheep(424,414,1.05,1)+sheep(476,432,1.2,0),
// the altar
`<path d="M228 430L236 396H296L304 430Z" fill="#a7a08f"/><path d="M296 396L304 430H284L280 396Z" fill="#847d6e"/><path d="M232 413H300M254 396V413M276 396V413M243 413V430M266 413V430M288 413V430" stroke="#6b6558" stroke-width="2.500"/><path d="M242 394L290 386M242 386L290 394" stroke="#5a3620" stroke-width="6" stroke-linecap="round"/><path d="M266 340C278 356 288 362 284 378C281 390 251 390 248 378C245 364 262 360 266 340Z" fill="#ff8a2b"/><path d="M266 360C272 368 276 372 274 380C272 387 260 387 258 380C257 372 264 370 266 360Z" fill="#ffe07a"/>`,
// the bow in the cloud
`<g opacity=".92">${[['#d8463c',256],['#f08a35',245],['#f7cf4a',234],['#5cae5a',223],['#3f86c6',212],['#6a55a8',201]].map(([k,r])=>arc(r,k)).join('')}</g>`
]};
}
// id prefix k keeps two pictures on one page apart; won(i) says whether piece i is in color.
const drawArt=(id,k,won)=>{const a=ART[id];return(`<defs>${a.defs}</defs><rect width="600" height="470" fill="${a.sky}"/>`+a.draw.map(i=>`<g class="pc${won(i)?'':' off'}" data-pc="${i}">${a.p[i]}</g>`).join('')).replaceAll('@',k)};
