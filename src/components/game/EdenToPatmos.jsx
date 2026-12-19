// EdenToPatmos 1218 V5.jsx
// V5: the water from the rock rule (find it before it dries up; speak or strike).
// V4: the camp count and the number of games per round come from the board; the water from the rock has its own banner.
// V3: the open places and the map heading are filled in by roadApp, so new places need no change here.
// V2: the map text tells of forty camps and no repeats.
// V1: puts the game on the page. Use with client:only="react".
import React, { useEffect, useRef } from "react";
import { mount } from "./roadApp.jsx";
import "./eden-to-patmos.css";

const SHELL = `<div class="wtr-main">
<section id="home">
<h2 class="big">Choose your place</h2>
<p>Every place gives you 10 games about that place alone, drawn from all over the website. Each one is worth 1 to 5 points by how hard it is. When you finish, your points are multiplied by the place: the farther down the road, the harder the games and the bigger the number.</p>
<div id="grid"></div>
<p class="note" id="opennote" style="margin-top:16px"></p>
</section>
<section id="map" hidden>
<div class="top"><button class="plain" id="back0">All places</button><div id="score0"></div></div>
<h2 class="big" id="mapt" style="margin-top:14px"></h2>
<p><span id="mapd"></span> Pick any camp, in any order. Win it and you gain the number. Lose it and you lose the number.</p>
<p id="beat"></p><div class="state" id="state"></div><div id="camps"></div>
<ul><li><b>Manna.</b> You have three helpings. Each one gives you part of an answer, or a little more room on the matching games.</li><li><b>Pillar of fire.</b> Win three in a row to light it. The next camp is double or nothing: win it for twice the points, or miss it and lose none. Then the fire starts over.</li><li><b>Water from the rock.</b> It is hidden under one camp, and it flows only for the first five camps you play. Each camp you win marks another as dry ground. Reach the water in time and you choose: speak to the rock for an easier question that costs nothing to miss, or strike it for a harder one that can win or lose you five points.</li><li><b>Slips.</b> Only the matching games have them. Everywhere else, one miss ends the camp and shows the answer. Where you see “Lock in my answer,” you can change anything until you tap it.</li><li><b>Your score.</b> Every answer is locked in. If you start over early, the score you have at that moment goes on your record, so a slow start is worth playing out.</li></ul>
</section>
<section id="play" hidden>
<div class="top"><button class="plain" id="back">Back to the camps</button><div id="score"></div></div>
<div id="fire2"></div><div id="water" role="status" hidden></div><p id="kind" style="margin-top:22px"></p><h2 id="q"></h2><p id="how"></p>
<div id="area"></div><div id="act"><span id="slips" role="status"></span><button class="plain" id="manna"></button></div>
<div id="fb" role="status" hidden></div>
</section>
<section id="end" hidden>
<h2 class="big" id="rank"></h2><div id="final"></div><p id="sum"></p><div class="bt"><button class="go" id="again">Play it again</button><button class="plain" id="home2">All places</button></div><div id="missw"><h2 style="margin-top:34px">Studies to read before the next round</h2><ul id="miss"></ul></div>
</section>
</div>`;

export default function EdenToPatmos({ keys }) {
  const ref = useRef(null);
  useEffect(() => mount(ref.current, { keys }), []);
  return <div id="wtr" ref={ref} dangerouslySetInnerHTML={{ __html: SHELL }} />;
}
