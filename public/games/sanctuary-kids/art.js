// sanctuary-kids art 1222 V2.js
// V2 (Dutch 1222): the board shows twelve loaves, six in each stack (Leviticus 24:6); the bread outline sits higher to fit.
// V1 (Dutch 1222): the painted Holy Place board (holy.jpg, a smaller copy of public/games/sanctuary/holy-board.jpg), colored in piece by piece.
// The painted board of the Holy Place, cut into ten pieces. `cut` holds the outline of each piece in the picture's own 1100 by 826 space.
// Piece 10 (the walls and floor) is the whole picture and is drawn first, so the other pieces lie on top of it. `draw` is that drawing order.
const VIEW='0 0 1100 826',IMG='/games/sanctuary-kids/';
const ART={holy:{img:'holy.jpg',names:['the door','the lampstand','the oil','the table','the bread','the gold bowls','the golden altar','the incense','the inner veil','the golden walls'],draw:[9,8,3,4,5,1,2,6,7,0],cut:[
['52,476 98,476 98,503 312,503 312,480 345,480 345,745 356,752 356,784 305,784 305,752 315,745 315,518 298,545 265,578 220,606 152,630 152,662 163,705 174,740 184,766 160,783 98,783 52,784','536,480 567,480 567,745 576,752 576,784 526,784 526,752 536,745','1046,476 1008,476 1008,503 786,503 786,480 753,480 753,745 746,752 746,784 796,784 796,752 785,745 785,518 802,545 835,578 880,606 948,630 948,662 936,705 924,740 912,766 938,783 1006,783 1051,784'],
['208,166 422,166 422,200 408,238 372,266 334,284 330,318 372,350 370,368 320,375 280,367 277,350 308,318 306,284 254,262 218,212'],
['212,344 298,344 300,392 298,420 344,424 344,456 330,465 304,462 284,467 236,467 216,430 207,392'],
['702,193 895,193 948,335 940,343 918,331 918,434 899,434 899,331 782,331 782,434 762,434 762,335 722,252 722,337 704,337'],
['742,149 786,149 797,162 834,160 858,172 858,246 796,250 731,243 729,176'],
['852,167 905,167 903,205 895,268 876,292 880,309 798,309 762,293 756,237 810,235 818,250 858,248 860,205'],
['482,132 620,132 620,182 607,182 607,218 597,218 597,326 504,326 504,218 496,216 496,182 482,182'],
['520,0 580,0 582,132 590,158 512,158 520,132'],
['252,0 848,0 848,195 252,195'],null]}};
const drawArt=(id,k,won)=>{const a=ART[id];return '<defs>'+a.cut.map((c,i)=>c?'<clipPath id="'+k+id+i+'">'+c.map(p=>'<polygon points="'+p+'"/>').join('')+'</clipPath>':'').join('')+'</defs>'+a.draw.map(i=>'<g class="pc'+(won(i)?'':' off')+'" data-pc="'+i+'"><image href="'+IMG+a.img+'" width="1100" height="826"'+(a.cut[i]?' clip-path="url(#'+k+id+i+')"':'')+'/></g>').join('')};
