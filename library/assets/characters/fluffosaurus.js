/**
 * @file assets/characters/fluffosaurus.js
 * @about Fluffosaurus, a ridiculous, extremely fluffy white bunny who looks adorable and is secretly a tiny wrecking ball. He can't stand houseplants, is strongly opposed to jazz, and steals chocolate every chance he gets. His violence is pure cartoon chaos (flying kicks, carrot nunchucks, flowerpots going flying), never gory. Draft 1: not in a game yet. He has T-Rexy's big shiny eyes and the same ten faces, plus two of his own: innocent (who, me?) and rampage. His long ears move with his mood. Poses for standing, running, hopping, sitting, and a flying kick. Looks: hats (anti-jazz earmuffs, viking helmet, flowerpot, carrot crown, innocent bow, pirate patch), things on his back (chocolate sack, carrot rocket), colors, and whole outfits (karate master, chocolate thief, undercover gardener). Also draws his three triggers: a houseplant, a saxophone, and a chocolate bar.
 * @provides Kit.art.fluffosaurus { COLORS, LOOKS, OUTFITS, FACES, POSES, g(options), svg(options, size), url(options, size), isTall(options), hatOf(options), view(options), headBox(options), headView(options, aspect), pilot(options), thing(name) }
 * @requires assets/style/ink.js
 *
 * options = { pose: stand | run1 | run2 | hop | sit | kick,
 *             face: smile | happy | excited | determined | blink | worried | surprised | think | dizzy | sleepy | innocent | rampage,
 *             acc: none | a hat from LOOKS.head, back: none | a back item from LOOKS.back, skin: a color from LOOKS.skin,
 *             outfit: an outfit from LOOKS.outfit, outfitHat: false to leave off its head piece, hold: none | chocolate | nunchucks,
 *             props: false to leave off what he holds, flip: true to face left }
 * The options work like T-Rexy's (assets/characters/trexy.js), so a game can swap one for the other.
 * Drawing space: facing right, feet at y = 0, his head about T-Rexy's height, with ears up to y = -124. isTall() is always true, so
 * his picture is 130 units tall. thing(name) draws houseplant | saxophone | chocolate, standing on y = 0, centered on x = 0.
 */
(function (Kit) {
  "use strict";
  const art = Kit.art = Kit.art || {};
  const ink = art.ink, INK = ink.INK, { star, sparkle } = ink;
  const COLORS = {
    fluffosaurus: { body: "#ffffff", belly: "#ffeaf1", bump: "#d9cfe4", line: "#5b3550", ear: "#ffb3cb", cheek: "#ff8fb1" },
    cocoa: { body: "#b9794a", belly: "#f3d5b0", bump: "#91572f", line: "#3d1f10", ear: "#ffb3a0", cheek: "#ff8f8f" },
    lavender: { body: "#c9a8ff", belly: "#f0e6ff", bump: "#a27fe6", line: "#3a2068", ear: "#ffc2ec", cheek: "#ff8fd1" },
    mint: { body: "#9df0cf", belly: "#e8fff5", bump: "#66cfa6", line: "#17523f", ear: "#ffc0d2", cheek: "#ff8fb1" },
    midnight: { body: "#5a5a94", belly: "#b9bbe8", bump: "#40406f", line: "#15132e", ear: "#ff9fc6", cheek: "#ff7aa8" }
  };
  const LOOKS = {
    head: { earmuffs: "Anti-Jazz Earmuffs", viking: "Viking Helmet", flowerpot: "Flowerpot Hat", crown: "Carrot Crown", bow: "Innocent Bow", patch: "Pirate Patch" },
    back: { sack: "Chocolate Sack", carrot: "Carrot Rocket" },
    skin: { cocoa: "Cocoa Brown", lavender: "Lavender Fluff", mint: "Mint Chip", midnight: "Midnight Ninja" },
    outfit: { karate: "Karate Master", thief: "Chocolate Thief", gardener: "Undercover Gardener" }
  };
  const OUTFITS = { karate: { hat: "headband" }, thief: { hat: "mask" }, gardener: { hat: "strawhat" } };
  const FACES = ["smile", "happy", "excited", "determined", "blink", "worried", "surprised", "think", "dizzy", "sleepy", "innocent", "rampage"];
  const POSES = ["stand", "run1", "run2", "hop", "sit", "kick"];
  const hatOf = (o = {}) => o.acc && o.acc !== "none" ? o.acc : (OUTFITS[o.outfit] && o.outfitHat !== false && OUTFITS[o.outfit].hat) || "none";
  const isTall = () => true;

  // A fluffy outline: an ellipse whose edge is a ring of soft tufts.
  function fluff(cx, cy, rx, ry, n, puff = .62, turn = 0) {
    const p = i => { const a = (turn + i * 360 / n) * Math.PI / 180; return [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]; };
    let d = "M" + p(0).map(v => v.toFixed(1)).join(" ");
    for (let i = 1; i <= n; i++) {
      const a = p(i - 1), b = p(i), r = (Math.hypot(b[0] - a[0], b[1] - a[1]) * puff).toFixed(1);
      d += ` A${r} ${r} 0 0 1 ${b.map(v => v.toFixed(1)).join(" ")}`;
    }
    return d + " Z";
  }
  const stroke = (d, color, w, extra = "") => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
  const tube = (d, line, fill, w) => stroke(d, line, w + 3.8) + stroke(d, fill, w);

  // Ears: [far, near] angles in degrees, 0 = straight up, negative = back.
  const EARS = { smile: [8, -10], happy: [14, -16], excited: [6, -4], determined: [-34, -48], blink: [8, -10], worried: [-58, -78], surprised: [3, -3],
    think: [22, -14], dizzy: [42, -62], sleepy: [-62, -84], innocent: [16, -18], rampage: [-56, -70] };
  function ear(x, y, a, c, far) {
    return `<g transform="translate(${x},${y}) rotate(${a}) scale(.96)"><path d="M-6 4 C-11 -14 -8 -36 0 -38 C8 -36 11 -14 6 4 Z" fill="${far ? c.bump : c.body}" stroke="${c.line}" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M-2.8 0 C-5.6 -14 -4 -29 0 -31 C4 -29 5.6 -14 2.8 0 Z" fill="${c.ear}" opacity="${far ? .6 : .95}"/></g>`;
  }
  function leg(x, y, a, c, far, long = 0) {
    return `<g transform="translate(${x},${y}) rotate(${a})"><path d="M-5.5 -4 H5.5 V${5 + long} Q15 ${4.6 + long} 16.4 ${9 + long} Q16.6 ${13 + long} 12 ${13 + long} H-3 Q-6.6 ${13 + long} -6.4 ${9 + long} Z" fill="${far ? c.bump : c.body}" stroke="${c.line}" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M11 ${12.4 + long} v-3 M7 ${12.4 + long} v-3" stroke="${c.line}" stroke-width="1.4" stroke-linecap="round"/></g>`;
  }

  // Faces. The eye is T-Rexy's: same size, same place, same two highlights.
  function face(f, c) {
    const L = c.line;
    const low = m => `<g transform="translate(0 1.8)">${m}</g>`;
    const brow = d => low(stroke(d, L, 2.6));
    const cheek = (k = .88, marks = false) => ink.blush({ cx: 30, cy: -56, color: c.cheek, k, marks });
    const eye = ({ rx = 9.4, ry = 10.2, px = 22.4, py = -69.6, pr = 6.4, star = false } = {}) => low(ink.eye({ cx: 20, cy: -70, rx, ry, px, py, pr, line: L, star }));
    const closed = (d = "M12 -70 Q20 -63.8 28 -70") => low(stroke(d, L, 3));
    const nose = `<path d="M39.6 -64.6 Q43 -66.6 46.4 -64.6 Q46 -60.8 43 -59.8 Q40 -60.8 39.6 -64.6 Z" fill="#ff6f9c" stroke="${L}" stroke-width="1.5" stroke-linejoin="round"/>${ink.glint(41.8, -63.8, .8)}`;
    const whiskers = stroke("M33.5 -60.4 L25.5 -62.6 M33.5 -58 L26 -57.4", L, 1, 'opacity=".5"');
    const lip = stroke("M43 -59.6 V-56", L, 1.8);
    const buck = (y = -54.6) => `<path d="M38.6 ${y} h6 v4.6 q0 1.2 -1.2 1.2 h-3.6 q-1.2 0 -1.2 -1.2 Z M41.6 ${y} v5.4" fill="#fff" stroke="${L}" stroke-width="1.2" stroke-linejoin="round"/>`;
    const smile = buck() + stroke("M32.6 -56.4 Q37.4 -51.6 43 -55.8 Q45.4 -53.6 47.6 -55.6", L, 2.2) + lip;
    const open = `<path d="M31 -56.4 Q38 -53.4 47.6 -56 Q46 -43.4 38.6 -43.8 Q32.4 -45 31 -56.4 Z" fill="#7a1f3d" stroke="${L}" stroke-width="2" stroke-linejoin="round"/><path d="M34.6 -47.4 Q38.6 -50 43.4 -47 Q41 -43.8 38.4 -44.4 Q36 -45 34.6 -47.4 Z" fill="#ff7aa0"/>${buck(-55.4)}${lip}`;
    const base = whiskers + nose;
    const angryLid = low(`<path d="M10.4 -76.4 L29.6 -70.4 L29.6 -82 L10.4 -82 Z" fill="${c.body}"/>${stroke("M10.6 -76 L29.4 -70", L, 2.6)}`);
    switch (f) {
      case "happy": return closed("M12.5 -69 Q20 -78 27.5 -69") + brow("M13.5 -81.4 Q19.5 -84.4 25.5 -82.4") + cheek(.95, true) + base + open;
      case "excited": return eye({ rx: 9.8, ry: 10.6, pr: 6.6, star: true }) + brow("M14 -83 Q20 -86 26 -84") + cheek(.95, true) + base + open + sparkle(50, -80) + sparkle(-12, -52, 2.2);
      case "determined": return eye({ px: 24.4, py: -69, pr: 6 }) + low(`<path d="M9.8 -74 Q20 -78 30.2 -72 L30 -82 L10 -82 Z" fill="${c.body}"/>${stroke("M11 -74 Q20 -77.4 29 -72.4", L, 2.4)}`) + brow("M11.5 -82.4 Q19 -81.8 27.5 -77.6") + cheek(.6) + base + smile;
      case "blink": return closed() + brow("M13 -80.6 Q19.5 -83.6 26 -81.2") + cheek() + base + smile;
      case "worried": return eye({ px: 19.4, py: -67.4, pr: 5.6 }) + brow("M12 -80.6 Q19 -82 27 -84.6") + cheek(.6) + base + lip + stroke("M32 -54 q2.8 -2.6 5.4 0 t5.4 0 t4.6 -.6", L, 2.2)
        + `<path d="M50.5 -86 Q46.8 -79.6 50.5 -77.6 Q54.2 -79.6 50.5 -86 Z" fill="#8fe6ff" stroke="#1b4a6a" stroke-width="1"/>`;
      case "surprised": return eye({ rx: 10.2, ry: 10.9, px: 21, py: -70, pr: 4.4 }) + brow("M14 -83.4 Q20 -86.4 26.5 -84.4") + cheek(.7) + base + `<ellipse cx="41" cy="-51.6" rx="3.6" ry="4.6" fill="#7a1f3d" stroke="${L}" stroke-width="1.8"/>`;
      case "think": return eye({ px: 24.2, py: -74, pr: 5.4 }) + brow("M14 -81.8 Q20.5 -85.4 26.5 -84.2") + cheek(.6) + base + lip + stroke("M35 -54.6 L45.6 -55.8", L, 2.4);
      case "dizzy": return stroke("M20 -70 m-6 0 a6 6 0 1 1 6 6 a4 4 0 1 1 -4 -4 a2 2 0 1 1 2 2", L, 2.2) + cheek(.5) + base + lip + stroke("M31 -53.4 q2.7 -2.8 5.4 0 t5.4 0 t5.4 0", L, 2.2) + sparkle(50, -82, 2.6) + sparkle(-13, -56, 2);
      case "sleepy": return closed("M12.5 -68 Q20 -64 27.5 -68") + brow("M13 -79.8 Q19 -81.2 26 -80.4") + cheek(.7) + base + smile;
      // Who, me? Huge eye looking up, tiny polite mouth, a halo of sparkles. Nobody has ever been less innocent.
      case "innocent": return eye({ rx: 10.6, ry: 11.4, px: 22.6, py: -72.6, pr: 7.8, star: true }) + brow("M13 -83.6 Q19 -87.4 26 -87") + cheek(1, true) + base + lip + stroke("M37.6 -55.6 Q40.4 -52.4 43 -55.4 Q45 -53 46.8 -55", L, 2) + sparkle(50, -82, 3) + sparkle(-13, -54, 2.4) + sparkle(54, -70, 1.8);
      // The fluff was a lie: a tiny pupil, a slanted lid, a zigzag grin, and a steam puff.
      case "rampage": return eye({ rx: 10, ry: 10.6, px: 24, py: -67.6, pr: 3.6 }) + angryLid + stroke("M10 -78.6 L29.6 -72.2", L, 4) + base
        + `<path d="M28.6 -56.6 Q38 -53 48.6 -57.6 Q47.6 -44.6 38.6 -44.4 Q30.4 -45 28.6 -56.6 Z" fill="#fff" stroke="${L}" stroke-width="2.2" stroke-linejoin="round"/>${stroke("M29.8 -50.8 l3.4 -1.8 l3 2.6 l3.4 -2.6 l3.4 2.6 l3.8 -3", L, 1.6)}`
        + stroke("M1 -72.5 l5 1.6 l-1.8 -5 M6 -70.9 m-4.6 5 l4.4 -1.8 l-.6 4.8", "#e8364f", 2.2)
        + [[48.4, -72, 3.2], [51.6, -77.4, 2.2]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="${L}" stroke-width="1.4"/>`).join("");
      default: return eye() + brow("M13 -80.6 Q19.5 -83.6 26 -81.2") + cheek() + base + smile;
    }
  }

  const carrot = (len, w) => `<path d="M${-w} 0 Q${-w} ${len * .6} 0 ${len} Q${w} ${len * .6} ${w} 0 Q0 ${-w * .8} ${-w} 0 Z" fill="#ff9130" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/><path d="M${w * .3} ${-w * .3} Q${w * .5} ${len * .5} 0 ${len} Q${w} ${len * .6} ${w} 0 Z" fill="#d96a12" opacity=".7"/>${stroke(`M${-w * .7} ${len * .3} h${w * .6} M${-w * .4} ${len * .55} h${w * .5}`, INK, 1)}`;
  const leaves = (y = 0) => `<path d="M0 ${y} Q-7 ${y - 5} -6 ${y - 11} Q-2 ${y - 8} 0 ${y - 13} Q2 ${y - 8} 6 ${y - 11} Q7 ${y - 5} 0 ${y} Z" fill="#4ecb5a" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/>`;

  function hat(h, c) {
    switch (h) {
      case "earmuffs": return `<g>${tube("M4 -66 C-2 -92 26 -98 34 -84", INK, "#ff3ec8", 3)}<circle cx="2" cy="-62" r="9" fill="#3ef2ff" stroke="${INK}" stroke-width="2.2"/><path d="M-4 -56 A9 9 0 0 0 10.6 -59 A10 10 0 0 1 -4 -56 Z" fill="#1fb4c9"/>${stroke("M-2 -66 L6 -58 M6 -66 L-2 -58", INK, 2.4)}${ink.shine("M-4 -66 Q-2.6 -69 0 -69.6", 1.3, .9)}</g>`;
      case "viking": return `<g transform="rotate(4 19 -82)"><path d="M4 -86 Q-9 -88 -9 -103 Q-1 -97 8 -95 Z M34 -86 Q47 -88 47 -103 Q39 -97 30 -95 Z" fill="#fff3d6" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
        <path d="M0 -80 Q0 -104 19 -104 Q38 -104 38 -80 Z" fill="#b9c0d8" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/><path d="M24 -103 Q38 -100 38 -80 H30 Q32 -94 24 -103 Z" fill="#8d95b3" opacity=".8"/>
        <rect x="-2" y="-84" width="42" height="6.4" rx="3" fill="#ffb800" stroke="${INK}" stroke-width="1.8"/>${ink.shine("M6 -88 Q7 -96 12 -99", 1.8, .8)}</g>`;
      case "flowerpot": return `<g transform="rotate(8 19 -84)"><path d="M3 -86 L8 -108 H30 L35 -86 Z" fill="#d9703f" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/><path d="M24 -108 H30 L35 -86 H28 Z" fill="#a84e27" opacity=".8"/>
        <rect x="-1" y="-89" width="40" height="8" rx="2" fill="#e98452" stroke="${INK}" stroke-width="2"/>${ink.shine("M10 -103 L8 -93", 1.6, .6)}${stroke("M21 -108 l-3 6 l4 4 l-2 5", INK, 1.4)}</g>`;
      case "crown": return `<g transform="rotate(4 19 -84)">${[5, 19, 33].map((x, i) => `<g transform="translate(${x},${-86}) rotate(${(i - 1) * 9}) scale(1,-1)">${carrot(i === 1 ? 24 : 18, 5)}</g>`).join("")}<rect x="-2" y="-88" width="42" height="7.4" rx="2.4" fill="#ffd43b" stroke="${INK}" stroke-width="2"/><circle cx="8" cy="-84.3" r="1.9" fill="#ff3ec8"/><circle cx="19" cy="-84.3" r="1.9" fill="#3ef2ff"/><circle cx="30" cy="-84.3" r="1.9" fill="#5cffb0"/></g>`;
      case "bow": return `<g transform="translate(6,-86) rotate(-10) scale(1.35)"><path d="M0 0 L-10 -6 L-10 6 Z M0 0 L10 -6 L10 6 Z" fill="#ff5fa2" stroke="${INK}" stroke-width="1.5" stroke-linejoin="round"/><path d="M-8.4 -3.4 V1" stroke="#fff" stroke-width="1.2" stroke-linecap="round" opacity=".6"/><circle r="2.8" fill="#ffd1e6" stroke="${INK}" stroke-width="1.3"/></g>`;
      case "patch": return `<g>${stroke("M-7 -58 Q8 -80 40 -82", INK, 2.6)}<path d="M9 -76 Q20 -84 31.4 -77 Q32 -58 20 -56 Q9 -59 9 -76 Z" fill="${INK}" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/>${star(20, -69, 5.4, "#fff", INK, .6)}${ink.shine("M12.4 -74 Q15 -77 18 -77.6", 1.3, .6)}</g>`;
      case "headband": return `<g><path d="M-8 -73 L-22 -80 L-19 -71 L-25 -65 L-9 -68 Z" fill="#e8364f" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/><path d="M-9 -74 Q18 -92 42 -78 L43 -72.6 Q18 -86 -10.4 -67.6 Z" fill="#e8364f" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>${ink.shine("M4 -78.6 Q12 -82 20 -82", 1.2, .6)}</g>`;
      case "mask": return `<path fill-rule="evenodd" d="M-10.6 -66 Q14 -88 45 -73 Q46 -62 33 -60 Q18 -53 -11 -61 Z M9.6 -68.2 a10.4 11.2 0 1 0 20.8 0 a10.4 11.2 0 1 0 -20.8 0 Z" fill="#30264a" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>`;
      case "strawhat": return `<g transform="rotate(-4 19 -83)"><path d="M3 -84 Q4 -103 19 -103 Q34 -103 35 -84 Z" fill="#ffd97a" stroke="${INK}" stroke-width="2.2"/><path d="M25 -102 Q34 -99 35 -84 H28 Q30 -94 25 -102 Z" fill="#d9a83f" opacity=".7"/><path d="M3 -90 Q19 -86 35 -90 L35 -84 H3 Z" fill="#4ecb5a" stroke="${INK}" stroke-width="1.4"/><ellipse cx="19" cy="-83" rx="31" ry="5.6" fill="#ffe29a" stroke="${INK}" stroke-width="2.2"/>${stroke("M-4 -83.6 Q8 -86 20 -86", "#fff", 1.4, 'opacity=".6"')}</g>`;
      default: return "";
    }
  }

  function back(b, moving) {
    if (b === "sack") return `<g transform="translate(-26,-36) rotate(-12)"><path d="M-3 -17 Q-22 -4 -17 13 Q-6 23 11 15 Q19 0 5 -17 Z" fill="#c79a63" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/><path d="M-17 13 Q-6 23 11 15 Q15 8 14 1 Q4 14 -17.6 7 Z" fill="#94683a" opacity=".75"/>
      <g transform="translate(1,-19) rotate(12)"><rect x="-7" y="-13" width="13" height="16" rx="1.6" fill="#7a4524" stroke="${INK}" stroke-width="1.6"/>${stroke("M-7 -7.6 H6 M-.5 -13 V0", INK, 1)}</g><path d="M-6 -17 Q1 -12 8 -17 L6 -11 Q1 -8 -4 -11 Z" fill="#e8364f" stroke="${INK}" stroke-width="1.6"/>${ink.shine("M-13 -1 Q-13 -6 -8 -10", 1.6, .5)}</g>`;
    if (b === "carrot") return `<g transform="translate(-25,-48) rotate(14)"><path d="M-6 27 Q0 ${moving ? 52 : 44} 6 27 Z" fill="#ff9a3c"/><path d="M-3 27 Q0 ${moving ? 43 : 37} 3 27 Z" fill="#ffe94a"/>
      <g transform="translate(0,27) scale(1,-1)">${carrot(50, 9)}</g>${stroke("M-9 26 H9", INK, 5.4)}${stroke("M-9 26 H9", "#4ecb5a", 2.6)}${ink.shine("M-5 14 L-3.6 -2", 1.8, .6)}</g>`;
    return "";
  }

  const BODY = { cx: -1, cy: -25, rx: 21, ry: 20 };
  const bodyLine = fluff(BODY.cx, BODY.cy, BODY.rx, BODY.ry, 15, .6, 8), headLine = fluff(18, -63, 28, 22.5, 19, .58, 5);
  let clipId = 0;
  function clothes(fit) {
    if (!fit) return "";
    const id = "fluffClip" + (++clipId), clip = m => `<clipPath id="${id}"><path d="${bodyLine}"/></clipPath><g clip-path="url(#${id})">${m}</g><path d="${bodyLine}" fill="none" stroke="${INK}" stroke-width="2"/>`;
    const shade = `<path d="${ink.crescent({ cx: -1, cy: -25, rx: 24, ry: 23, a0: 95, a1: 215, dx: 5, dy: -4 })}" fill="${INK}" opacity=".16"/>`;
    if (fit === "karate") return clip(`<rect x="-30" y="-54" width="60" height="60" fill="#fbfbff"/>${stroke("M-2 -50 L15 -24 M22 -48 L9 -28", INK, 2)}${shade}<rect x="-30" y="-24" width="60" height="7" fill="#26213b"/>`) + `<path d="M8 -23 L3 -8 L8 -9 L11 -18 L16 -8 L19 -11 L12 -23 Z" fill="#26213b" stroke="${INK}" stroke-width="1.4" stroke-linejoin="round"/>`;
    if (fit === "thief") return clip(`<rect x="-30" y="-54" width="60" height="60" fill="#fff"/>${[-47, -36.5, -26, -15.5, -5].map(y => `<path d="M-30 ${y} Q0 ${y + 6} 30 ${y}" fill="none" stroke="#30264a" stroke-width="5"/>`).join("")}${shade}`);
    return clip(`<path d="M-30 -27 Q0 -21 30 -27 V6 H-30 Z" fill="#4f7fe0"/><path d="M-12 -52 L-9 -24 M14 -52 L15 -24" stroke="#4f7fe0" stroke-width="6"/>${stroke("M-30 -27 Q0 -21 30 -27", INK, 1.6)}<rect x="-2" y="-19" width="13" height="10" rx="2" fill="#6f9bf0" stroke="${INK}" stroke-width="1.5"/>${shade}`) + `<circle cx="-9.4" cy="-25" r="2.3" fill="#ffd43b" stroke="${INK}" stroke-width="1"/><circle cx="14.6" cy="-25" r="2.3" fill="#ffd43b" stroke="${INK}" stroke-width="1"/><path d="M2 -19 q-1 -6 2.4 -8 q3 3 1.4 8 Z" fill="#4ecb5a" stroke="${INK}" stroke-width="1.2"/>`;
  }

  const bar = `<g transform="rotate(14)"><rect x="-6" y="-19" width="13" height="20" rx="1.6" fill="#7a4524" stroke="${INK}" stroke-width="1.7"/>${stroke("M.5 -19 V-6 M-6 -13 H7", INK, 1)}<path d="M-6 -8 l3 2 l3.4 -2 l3.4 2 l3.2 -2 V1 H-6 Z" fill="#ff3ec8" stroke="${INK}" stroke-width="1.5" stroke-linejoin="round"/>${ink.shine("M-3.8 -16.6 V-14.8", 1.2, .6)}</g>`;
  const nunchucks = `<g><g transform="translate(1,-3) rotate(150)">${carrot(21, 4.4)}${leaves(-2)}</g>${stroke("M3 -5 Q14 -16 20 -9", INK, 3.4)}${stroke("M3 -5 Q14 -16 20 -9", "#dfe3f2", 1.6, 'stroke-dasharray="1.6 2.6"')}<g transform="translate(20,-7) rotate(-32)">${carrot(21, 4.4)}${leaves(-2)}</g></g>`;

  // The whole bunny, as SVG markup with no <svg> wrapper.
  function g(o = {}) {
    const c = COLORS[o.skin] || COLORS.fluffosaurus, L = c.line, pose = o.pose || "stand", f = FACES.includes(o.face) ? o.face : "smile";
    const fit = OUTFITS[o.outfit] ? o.outfit : "", up = pose === "hop" || pose === "kick", moving = up || pose === "run1" || pose === "run2";
    const legs = {
      stand: [leg(-9, -13, 0, c, true), leg(4, -13, 0, c, false)], run1: [leg(-9, -14, 32, c, true), leg(5, -14, -30, c, false)],
      run2: [leg(-9, -14, -24, c, true), leg(5, -14, 26, c, false)], hop: [leg(-11, -12, 42, c, true), leg(1, -11, 34, c, false)],
      sit: [leg(-2, -13, 0, c, true), `<ellipse cx="0" cy="-8" rx="12" ry="8" fill="${c.body}" stroke="${L}" stroke-width="2.4"/><path d="M2 -7 H18 Q23 -6 22 -2 Q21 0 17 0 H0 Q-4 -4 2 -7 Z" fill="${c.body}" stroke="${L}" stroke-width="2.4" stroke-linejoin="round"/>`],
      kick: [leg(-10, -14, 30, c, true), leg(12, -17, -84, c, false, 14)]
    }[pose] || [];
    const lift = { hop: -5, run1: -2, run2: -2, kick: -4 }[pose] || 0, lean = { kick: -13, hop: -5, run1: 4, run2: 4 }[pose] || 0;
    const [farEar, nearEar] = EARS[f], swing = moving ? -12 : 0;
    const armD = { hop: "M12 -36 Q20 -42 25 -43", kick: "M10 -36 Q18 -42 24 -43" }[pose] || "M12 -34 Q19 -33 23 -29", hand = { hop: [25, -43], kick: [24, -43] }[pose] || [23, -29];
    const sleeve = { karate: "#fbfbff", thief: "#30264a" }[fit];
    const held = o.props === false ? "" : o.hold === "chocolate" ? bar : o.hold === "nunchucks" ? nunchucks : "";
    const hatId = hatOf(o), under = hatId === "patch" || hatId === "mask" ? hat(hatId, c) : "";
    const body = `<g transform="translate(0,${lift}) rotate(${lean} 0 -25)">
      ${back(o.back, moving)}
      ${legs[0] || ""}
      <path d="${fluff(-25, -17, 7.6, 7.6, 8, .62)}" fill="${c.belly}" stroke="${L}" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="${bodyLine}" fill="${c.body}" stroke="${L}" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="${ink.crescent({ cx: -1, cy: -25, rx: 21, ry: 20, a0: 95, a1: 215, dx: 4, dy: -3.4 })}" fill="${c.bump}" opacity=".75"/>
      <path d="${fluff(7, -25, 9.6, 12, 11, .6)}" fill="${c.belly}"/>
      ${clothes(fit)}
      ${legs[1] || ""}
      ${o.back === "sack" ? tube("M-17 -37 Q-2 -34 14 -40", INK, "#94683a", 2.4) : o.back === "carrot" ? tube("M-17 -37 Q-2 -32 14 -28", INK, "#4ecb5a", 2.4) : ""}
      <g data-part="head">${ear(15, -82, farEar + swing, c, true)}${ear(4, -80, nearEar + swing, c, false)}
      <ellipse cx="37" cy="-54" rx="13.4" ry="11.4" fill="${c.body}" stroke="${L}" stroke-width="2.4"/>
      <path d="${headLine}" fill="${c.body}" stroke="${L}" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="${ink.crescent({ cx: 18, cy: -63, rx: 28, ry: 22.5, a0: 60, a1: 200, dx: 3, dy: -4 })}" fill="${c.bump}" opacity=".65"/>
      <ellipse cx="37" cy="-54" rx="12.2" ry="10.2" fill="${c.body}"/>
      ${ink.gloss(2, -76, 5.6, 2.4, -34)}
      <path d="M8 -84 Q8 -92 14 -92 Q13 -88 17 -88 Q21 -92 25 -89 Q21 -87 22 -83 Z" fill="${c.body}" stroke="${L}" stroke-width="2" stroke-linejoin="round"/>
      ${under}${face(f, c)}</g>
      <g data-part="hat">${under ? (hatId === "patch" ? under : "") : hat(hatId, c)}</g>
      <g transform="translate(${hand[0]},${hand[1]})">${held}</g>
      ${stroke(armD, L, 9.6)}${stroke(armD, c.body, 5.8)}${sleeve ? stroke(armD.replace(/Q.*/, m => { const n = m.match(/-?[\d.]+/g); return `L${n[0]} ${n[1]}`; }), INK, 10) + stroke(armD.replace(/Q.*/, m => { const n = m.match(/-?[\d.]+/g); return `L${n[0]} ${n[1]}`; }), sleeve, 6.6) : ""}
    </g>`;
    return o.flip ? `<g transform="scale(-1,1)">${body}</g>` : body;
  }

  // The things that set him off (and the one he steals).
  function thing(name) {
    if (name === "houseplant") return `<g>${[[-34, 21], [-14, 27], [12, 27], [34, 21], [0, 22]].map(([a, h]) => `<path transform="translate(0,-20) rotate(${a})" d="M0 0 Q-9 ${-h * .55} 0 ${-h} Q9 ${-h * .55} 0 0 Z M0 0 V${-h * .8}" fill="#4ecb5a" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>`).join("")}
      <path d="M-11 -18 H11 L8 0 H-8 Z" fill="#d9703f" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/><path d="M5 -18 H11 L8 0 H4 Z" fill="#a84e27" opacity=".8"/><rect x="-13" y="-22" width="26" height="6" rx="2" fill="#e98452" stroke="${INK}" stroke-width="2"/></g>`;
    if (name === "saxophone") return `<g>${tube("M-16 -44 Q-9 -49 -6 -42 L-1 -14 Q2 -3 10 -6 Q15 -9 15 -18", INK, "#ffcf3b", 6)}<path d="M9 -17 L4.6 -29 Q15 -34 26 -28 L20.6 -16 Q15 -13.6 9 -17 Z" fill="#ffcf3b" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/><ellipse cx="15.4" cy="-29" rx="10.6" ry="3.6" fill="#a86f00" stroke="${INK}" stroke-width="1.8"/>
      ${stroke("M-16 -44 L-21 -41", INK, 5)}${[[-5.4, -36], [-4, -28.6], [-2.6, -21]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.1" fill="#fff3c4" stroke="${INK}" stroke-width="1.1"/>`).join("")}</g>`;
    if (name === "chocolate") return `<g transform="translate(0,-3) scale(1.7)">${bar}</g>`;
    return "";
  }

  const headBox = (o = {}) => ({ x: -16, y: -124, w: 74, h: 88 });
  function headView(o = {}, aspect = 1) {
    let { x, y, w, h } = headBox(o);
    if (w / h < aspect) { const nw = h * aspect; x -= (nw - w) / 2; w = nw; } else { const nh = w / aspect; y -= (nh - h) / 2; h = nh; }
    if (o.flip) x = -x - w;
    return [x, y, w, h].map(n => +n.toFixed(1)).join(" ");
  }
  const pilot = (o = {}) => ({ g: g({ ...o, pose: "stand", back: "", flip: false, props: false }), box: headBox(o) });
  const view = (o = {}) => `${o.flip ? -60 : -62} -126 122 130`;
  const svg = (o = {}, size = 120) => `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${Math.round(size * 130 / 122)}" viewBox="${view(o)}">${g(o)}</svg>`;
  const url = (o, size) => "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg(o, size));

  art.fluffosaurus = { COLORS, LOOKS, OUTFITS, FACES, POSES, g, svg, url, isTall, hatOf, view, headBox, headView, pilot, thing };
})(window.Kit = window.Kit || {});
