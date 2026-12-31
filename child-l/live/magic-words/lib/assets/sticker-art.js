/* ==========================================================================
   Toybox Layer 1: Sticker art
   Hand-drawn sticker pictures (ported from Windy or Bouncy) for words that
   have no clear emoji: the bonus F/B words. Drawn in a 120x120 viewBox and
   styled by the .tb-art rules in theme.css.
   ========================================================================== */
(function (T) {
  'use strict';
const K = "#2B2420";
const f1 = n => (+n).toFixed(1);
const thick = (d, c, w) => `<path d="${d}" fill="none" style="stroke:${K};stroke-width:${w+4}"/><path d="${d}" fill="none" style="stroke:${c};stroke-width:${w}"/>`;
const heart = (x, y, c) => `<path transform="translate(${x} ${y})" d="M0 -3 C0 -9 -9 -9 -9 -3 C-9 3 0 8 0 9 C0 8 9 3 9 -3 C9 -9 0 -9 0 -3 Z" fill="${c}" style="stroke-width:2.5"/>`;
const bg = c => `<circle cx="60" cy="60" r="57" fill="${c}" class="n"/>`;
const shadow = (cx, cy, rx, ry) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry||4}" fill="#1E2A33" opacity=".14" class="n"/>`;
const shine = (cx, cy, rx, ry, rot) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#FFFFFF" opacity=".55" class="n" transform="rotate(${rot||0} ${cx} ${cy})"/>`;
const eye = (x, y, r) => { r=r||3.6; return `<circle cx="${x}" cy="${y}" r="${r}" fill="${K}" class="n"/><circle cx="${f1(x-r*0.3)}" cy="${f1(y-r*0.35)}" r="${f1(r*0.38)}" fill="#FFFFFF" class="n"/>`; };
const cheek = (x, y) => `<circle cx="${x}" cy="${y}" r="4" fill="#F28FA0" class="n" opacity=".65"/>`;
const segDx = y => Math.sqrt(57*57-(y-60)*(y-60));
const ground = (y, c) => { const dx=segDx(y); return `<path d="M${f1(60-dx)} ${y} A57 57 0 0 0 ${f1(60+dx)} ${y} Z" fill="${c}" class="n"/>`; };
const water = (y, c) => {
  const dx=segDx(y), l=60-dx, r=60+dx;
  let top=`M${f1(r)} ${y}`, x=r, first=true;
  while(x-12>l){ top += first ? ` Q${f1(x-6)} ${y-4} ${f1(x-12)} ${y}` : ` T${f1(x-12)} ${y}`; x-=12; first=false; }
  top += ` L${f1(l)} ${y}`;
  return `<path d="M${f1(l)} ${y} A57 57 0 0 0 ${f1(r)} ${y} ${top.replace(/^M[^ ]+ [^ ]+/,"")} Z" fill="${c}" class="n"/><path d="${top}" fill="none" style="stroke-width:3"/>`;
};
const sparkle = (x, y, s, c) => `<path transform="translate(${x} ${y}) scale(${s||1})" d="M0 -8 L2.2 -2.2 L8 0 L2.2 2.2 L0 8 L-2.2 2.2 L-8 0 L-2.2 -2.2 Z" fill="${c||"#FFFFFF"}" style="stroke-width:1.8"/>`;
const leaf = (x, y, r, c) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0 -11 Q9 -2 0 11 Q-9 -2 0 -11 Z" fill="${c}" style="stroke-width:2.5"/><path d="M0 -7 V8" fill="none" style="stroke-width:1.6"/></g>`;
const boneShapes = a => `<rect x="30" y="52" width="60" height="16" ${a}/><circle cx="30" cy="51" r="10" ${a}/><circle cx="30" cy="69" r="10" ${a}/><circle cx="90" cy="51" r="10" ${a}/><circle cx="90" cy="69" r="10" ${a}/>`;
/* side-view dog, feet at (0,0), facing right */
const dog = (x, y, s, c, dark) => `<g transform="translate(${x} ${y}) scale(${s})">
<path d="M-24 -36 Q-38 -46 -33 -58" fill="none" style="stroke:${K};stroke-width:9"/><path d="M-24 -36 Q-38 -46 -33 -58" fill="none" style="stroke:${c};stroke-width:5"/>
<rect x="-21" y="-24" width="8" height="24" rx="3.5" fill="${c}"/><rect x="-9" y="-24" width="8" height="24" rx="3.5" fill="${c}"/>
<rect x="8" y="-24" width="8" height="24" rx="3.5" fill="${c}"/><rect x="19" y="-24" width="8" height="24" rx="3.5" fill="${c}"/>
<ellipse cx="2" cy="-32" rx="28" ry="15" fill="${c}"/>
<circle cx="27" cy="-50" r="14" fill="${c}"/>
<ellipse cx="39" cy="-46" rx="9" ry="6.5" fill="#F6E7D2"/>
<circle cx="47" cy="-48" r="3.4" fill="${K}"/>
<path d="M20 -62 Q8 -60 12 -42 Q19 -44 22 -54 Z" fill="${dark}"/>
${eye(30,-53,2.8)}
<path d="M15 -38 Q25 -33 35 -38" fill="none" style="stroke:#E8463C;stroke-width:3.5"/></g>`;
const cookieD = "M72.4 70.9 A19 19 0 1 0 72.4 49.1 A7 7 0 0 1 77.5 60 A7 7 0 0 1 72.4 70.9 Z";

const ART = {
fig:`${bg("#E4DFF5")}
<path d="M40 30 Q38 22 44 18" fill="none" style="stroke:#6B4A2A;stroke-width:4"/>
<path d="M40 30 Q30 50 24 66 Q16 94 42 98 Q66 96 60 68 Q54 50 46 30 Z" fill="#7B4A8E"/>
${shine(32,62,3,10,15)}
<path d="M78 40 Q60 66 62 84 Q66 104 84 104 Q102 104 104 84 Q106 66 88 40 Z" fill="#7B4A8E"/>
<path d="M80 48 Q67 68 69 84 Q72 98 84 98 Q96 98 98 84 Q100 68 86 48 Z" fill="#F4E3C1" class="n"/>
<path d="M82 56 Q73 72 75 84 Q77 93 84 93 Q91 93 93 84 Q95 72 85 56 Z" fill="#E8738A" class="n"/>
<circle cx="80" cy="74" r="1.3" fill="#F4E3C1" class="n"/><circle cx="87" cy="78" r="1.3" fill="#F4E3C1" class="n"/><circle cx="81" cy="85" r="1.3" fill="#F4E3C1" class="n"/><circle cx="88" cy="87" r="1.3" fill="#F4E3C1" class="n"/><circle cx="84" cy="68" r="1.3" fill="#F4E3C1" class="n"/>`,
big:`${bg("#DDF1E4")}${ground(98,"#9BD18B")}
${dog(38,100,1.15,"#C98B4F","#8A5A30")}
${dog(96,100,0.42,"#C98B4F","#8A5A30")}`,
fun:`${bg("#FBF0C8")}${ground(104,"#9BD18B")}
<path d="M24 104 V36 M38 104 V36 M24 50 H38 M24 64 H38 M24 78 H38 M24 92 H38" fill="none" style="stroke:#4FA3D1;stroke-width:4"/>
<path d="M32 36 L42 34 Q60 34 80 70 Q90 90 104 96 L104 104 Q86 100 74 76 Q58 46 42 44 L32 44 Z" fill="#E8463C"/>
${thick("M56 46 L46 30 M66 46 L76 30","#F2C29A",4)}
<path d="M55 44 L67 44 L73 58 L55 60 Z" fill="#4FA3D1"/>
<circle cx="61" cy="35" r="10" fill="#F2C29A"/><path d="M51 33 Q52 22 62 23 Q71 24 71 33 Q66 27 57 29 Z" fill="#7A4A2A"/>
${eye(58,36,1.9)}${eye(65,36,1.9)}<path d="M57 40 Q61 44 66 40" fill="none" style="stroke-width:2"/>
<text x="97" y="58" text-anchor="middle" transform="rotate(-10 97 58)" font-family="Grandstander, Trebuchet MS, sans-serif" font-weight="800" font-size="14" fill="#CF4E1C">Whee!</text>`,
bun:`${bg("#FCE3D3")}${shadow(60,94,40,5)}
<rect x="20" y="70" width="80" height="18" rx="9" fill="#F0C27B"/>
<path d="M18 74 Q18 34 60 34 Q102 34 102 74 Z" fill="#D9963F"/>
${shine(42,48,12,5,-20)}
<g fill="#FFF6E0" class="n">${[[40,58,-20],[52,46,10],[64,52,-10],[78,48,25],[72,62,0],[50,64,30],[86,62,-15],[32,66,10],[60,40,0]].map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="3" ry="1.7" transform="rotate(${r} ${x} ${y})" fill="#FFF6E0" class="n"/>`).join("")}</g>`,
fed:`${bg("#DCEFF8")}${ground(100,"#E9DDC4")}
<path d="M18 60 Q4 52 10 40" fill="none" style="stroke:${K};stroke-width:9"/><path d="M18 60 Q4 52 10 40" fill="none" style="stroke:#C98B4F;stroke-width:5"/>
<rect x="18" y="66" width="8" height="34" rx="3.5" fill="#C98B4F"/><rect x="30" y="66" width="8" height="34" rx="3.5" fill="#C98B4F"/>
<rect x="50" y="66" width="8" height="34" rx="3.5" fill="#C98B4F"/><rect x="61" y="66" width="8" height="34" rx="3.5" fill="#C98B4F"/>
<ellipse cx="42" cy="62" rx="28" ry="15" fill="#C98B4F"/>
<circle cx="76" cy="78" r="13" fill="#C98B4F"/>
<path d="M70 68 Q60 70 64 86 Q70 84 72 76 Z" fill="#8A5A30"/>
<path d="M76 96 Q82 104 100 102 Q108 100 108 92 L74 92 Z" fill="#E8463C"/>
<ellipse cx="91" cy="92" rx="17" ry="4" fill="#B3352C"/>
<circle cx="84" cy="89" r="2.5" fill="#8A5A30" class="n"/><circle cx="92" cy="88" r="2.5" fill="#8A5A30" class="n"/><circle cx="99" cy="89" r="2.5" fill="#8A5A30" class="n"/>
<ellipse cx="86" cy="86" rx="8" ry="6" fill="#F6E7D2"/>
<path d="M26 28 C26 22 18 22 18 28 C18 33 26 36 26 38 C26 36 34 33 34 28 C34 22 26 22 26 28 Z" fill="#E8463C" style="stroke-width:2"/>`,
bed:`${bg("#E4DFF5")}${shadow(60,106,46,4)}
<rect x="14" y="42" width="12" height="62" rx="4" fill="#B07A45"/>
<rect x="96" y="62" width="10" height="42" rx="4" fill="#B07A45"/>
<rect x="20" y="70" width="82" height="18" rx="4" fill="#FFFFFF"/>
<ellipse cx="38" cy="66" rx="14" ry="8" fill="#FFFFFF"/>
<circle cx="31" cy="57" r="4" fill="#A26B42"/><circle cx="45" cy="57" r="4" fill="#A26B42"/>
<circle cx="38" cy="62" r="9" fill="#A26B42"/>
<path d="M35 61 Q37 63 39 61 M38 65 V66" fill="none" style="stroke-width:1.8"/>
<path d="M48 64 Q74 58 100 66 L100 84 Q74 80 48 86 Z" fill="#4FA3D1"/>
<path d="M52 72 Q74 67 98 73" fill="none" style="stroke:#2F7FA8;stroke-width:2"/>
<text x="76" y="40" text-anchor="middle" font-family="Grandstander, Trebuchet MS, sans-serif" font-weight="800" font-size="16" fill="#4C6573">Zzz</text>`,
fell:`${bg("#FCE3D3")}${ground(100,"#E9DDC4")}
<rect x="30" y="80" width="20" height="20" rx="2" fill="#E8463C"/><rect x="50" y="80" width="20" height="20" rx="2" fill="#4FA3D1"/>
<g transform="rotate(20 60 64)"><rect x="50" y="54" width="20" height="20" rx="2" fill="#F5C343"/></g>
<g transform="rotate(-25 78 44)"><rect x="68" y="34" width="20" height="20" rx="2" fill="#6DBE5A"/></g>
<g transform="rotate(35 92 72)"><rect x="82" y="62" width="20" height="20" rx="2" fill="#B57FD6"/></g>
<path d="M40 50 q-6 -8 0 -16 M58 30 q4 -8 12 -8 M100 46 q8 0 10 8" fill="none" style="stroke-width:2.5"/>
<path d="M76 100 L82 92 M86 100 L94 94 M24 100 L18 92" fill="none" style="stroke-width:2.5"/>`,
bell:`${bg("#DDF1E4")}
<path d="M52 24 Q60 14 68 24" fill="none" style="stroke-width:4"/>
<path d="M60 26 Q40 28 38 56 Q36 78 24 88 L96 88 Q84 78 82 56 Q80 28 60 26 Z" fill="#F2C14E"/>
<rect x="22" y="86" width="76" height="8" rx="4" fill="#D9A22B"/>
<circle cx="60" cy="98" r="6" fill="#D9A22B"/>
${shine(48,48,4,14,12)}
<path d="M48 22 L36 14 L38 28 Z M72 22 L84 14 L82 28 Z" fill="#E8463C" style="stroke-width:2.5"/><circle cx="60" cy="22" r="4" fill="#E8463C" style="stroke-width:2.5"/>
<path d="M18 56 q-6 8 0 16 M12 50 q-10 14 0 28 M102 56 q6 8 0 16 M108 50 q10 14 0 28" fill="none" style="stroke-width:2.5"/>`
};
  Object.keys(ART).forEach(id => T.pictures.add({
    id: id,
    svg: '<svg class="tb-art" viewBox="0 0 120 120" aria-hidden="true">' + ART[id] + '</svg>'
  }));
})(window.Toybox);
