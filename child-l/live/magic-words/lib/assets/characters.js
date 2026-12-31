/* ==========================================================================
   Toybox Layer 1: Characters
   Each character is data plus one small render() that returns markup.
   Keep looks, names and voices stable: familiarity is the point.
   A character definition:
     id, name, role, look, personality,
     voice: {pitch, rate}            (browser voice settings)
     render(): markup                (uses .tb-host-* classes from theme.css)
     lines: {kind: ['text with {vars}', ...]}
   Line kinds the game types and shell ask for:
     hello, whichOne, find, praise, oops, sayPrompt, abracadabra, mixup,
     close, tryAgain, newOne, jarFull, sortAsk, nom, sortOops, readPrompt,
     readOk, readHelp, and 'intro:<mechanic id>'.
   Vars available: {word}, {Word} (capitalized), {other}, {child}, {bowl}.
   Hosts can show moods: the engine adds .tb-happy or .tb-oops to .tb-host
   for a moment (see T.ui.promptRow), and the drawing reacts.
   ========================================================================== */
(function (T) {
  'use strict';

  function starPath(cx, cy, R) {
    let d = '';
    for (let i = 0; i < 10; i++) {
      const r = i % 2 ? R * 0.45 : R;
      const a = (-90 + i * 36) * Math.PI / 180;
      d += (i ? 'L' : 'M') + (cx + r * Math.cos(a)).toFixed(1) + ' ' + (cy + r * Math.sin(a)).toFixed(1) + ' ';
    }
    return d + 'Z';
  }

  /* Biscuit: a round cream puppy with floppy caramel ears, a patch over one
     eye, big shiny eyes, rosy cheeks and a tiny tongue, in a pink wizard hat.
     Parts with classes animate: ears sway, eyes blink, tail-less (head only). */
  const INK = 'var(--tb-ink)';
  const biscuit =
    '<svg class="tb-biscuit" viewBox="0 0 140 150" aria-hidden="true">' +
    // ears (behind the head)
    '<g class="bq-ear bq-ear-l"><path d="M34 62 C14 60 6 84 12 108 C16 122 30 122 36 108 C40 96 42 80 44 70 Z" fill="#d99a5b" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M30 74 C20 78 16 94 20 106" fill="none" stroke="#b97a3f" stroke-width="4" stroke-linecap="round"/></g>' +
    '<g class="bq-ear bq-ear-r"><path d="M106 62 C126 60 134 84 128 108 C124 122 110 122 104 108 C100 96 98 80 96 70 Z" fill="#d99a5b" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M110 74 C120 78 124 94 120 106" fill="none" stroke="#b97a3f" stroke-width="4" stroke-linecap="round"/></g>' +
    // head
    '<ellipse cx="70" cy="92" rx="44" ry="40" fill="#fff1d9" stroke="' + INK + '" stroke-width="4"/>' +
    // caramel patch over his right eye (viewer's left)
    '<path d="M38 72 C44 60 62 62 64 76 C66 90 50 96 42 90 C36 86 35 78 38 72 Z" fill="#efc48e"/>' +
    // fur tuft peeking out under the hat
    '<path d="M62 54 C64 46 70 46 70 54 C72 46 78 47 78 55" fill="#fff1d9" stroke="' + INK + '" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>' +
    // eyes: open (default) and happy arcs (shown when .tb-happy)
    '<g class="bq-eyes">' +
      '<g class="bq-eye"><ellipse cx="52" cy="84" rx="8.5" ry="10" fill="#2a2036"/><circle cx="49" cy="80" r="3.6" fill="#fff"/><circle cx="55.5" cy="88.5" r="1.7" fill="#fff"/></g>' +
      '<g class="bq-eye"><ellipse cx="88" cy="84" rx="8.5" ry="10" fill="#2a2036"/><circle cx="85" cy="80" r="3.6" fill="#fff"/><circle cx="91.5" cy="88.5" r="1.7" fill="#fff"/></g>' +
    '</g>' +
    '<g class="bq-eyes-happy" fill="none" stroke="#2a2036" stroke-width="4.5" stroke-linecap="round">' +
      '<path d="M43 87 Q52 75 61 87"/><path d="M79 87 Q88 75 97 87"/>' +
    '</g>' +
    '<g class="bq-eyes-oops" fill="none" stroke="#2a2036" stroke-width="4" stroke-linecap="round">' +
      '<path d="M44 80 L59 84 L44 89"/>' +
      '<ellipse cx="88" cy="84" rx="7" ry="9" fill="#2a2036" stroke="none"/><circle cx="85.5" cy="81" r="3" fill="#fff" stroke="none"/>' +
    '</g>' +
    // cheeks
    '<ellipse cx="40" cy="102" rx="8" ry="5.5" fill="#ff8fb1" opacity=".7"/>' +
    '<ellipse cx="100" cy="102" rx="8" ry="5.5" fill="#ff8fb1" opacity=".7"/>' +
    // snout, nose, mouth, tongue
    '<ellipse cx="70" cy="106" rx="18" ry="13" fill="#fffaf0"/>' +
    '<path d="M63 97 C63 93 77 93 77 97 C77 102 72 105 70 105 C68 105 63 102 63 97 Z" fill="#3a2a2a" stroke="' + INK + '" stroke-width="2"/>' +
    '<ellipse cx="67.5" cy="97" rx="2.4" ry="1.4" fill="#fff" opacity=".8"/>' +
    '<path class="bq-tongue" d="M66 112 C66 120 74 120 74 112 Z" fill="#ff7a9a" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>' +
    '<path d="M70 105 V109 M60 108 Q65 114 70 109 Q75 114 80 108" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' +
    // wizard hat
    '<g class="bq-hat" transform="rotate(-14 70 50)">' +
      '<path d="M70 2 C75 22 86 40 100 54 L40 54 C54 40 65 22 70 2Z" fill="var(--tb-candy)" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/>' +
      '<ellipse cx="70" cy="56" rx="40" ry="9" fill="var(--tb-candy-deep)" stroke="' + INK + '" stroke-width="4"/>' +
      '<path d="' + starPath(68, 36, 7) + ' ' + starPath(73, 18, 4) + ' ' + starPath(56, 46, 3.6) + '" fill="var(--tb-sun)"/>' +
      '<circle cx="70" cy="3" r="5" fill="var(--tb-sun)" stroke="' + INK + '" stroke-width="3"/>' +
    '</g>' +
    '</svg>';

  T.characters.add({
    id: 'biscuit',
    name: 'Biscuit',
    role: 'Wizard pup. Host of every game so far.',
    look: 'Round cream puppy with floppy caramel ears, a caramel patch over one eye, big shiny eyes, pink cheeks and a little tongue, in a tilted pink wizard hat with yellow stars. Blinks and wiggles his ears.',
    personality: 'Cheerful, silly, a little clumsy with magic. Loves jokes and treats. Never scolds.',
    voice: { pitch: 1.35, rate: 0.95 },
    render() {
      return '<span class="tb-host-inner tb-host-drawn">' + biscuit + '</span>';
    },
    lines: {
      hello: ["Hi {child}! I'm Biscuit, a wizard pup. My magic works best with your best sounds. Pick a game!",
              "Yip yip! Hi {child}! Wanna play with me?",
              "Hi {child}! Boop my nose any time. Let's play!"],
      'intro:listen-tap': ["Listen game! I'll say a word. You tap the picture."],
      'intro:say-it': ['Magic word game! You say the word, and a grown-up listens.'],
      'intro:treat-sort': ['Treat time! I say a word. Put the treat in the bowl for its first sound.'],
      'intro:read-it': ['Reading game! Tap each letter to hear its sound. Then say the word!'],
      whichOne: ['Which one did I say?'],
      find: ['Tap the picture for', 'Show me'],
      praise: ['{Word}! You got it!', 'Yes! {Word}!', 'Woof woof! {Word}!', 'Yip yip! {Word}! Pawsome!'],
      oops: ['Oops, that one says {other}! Listen again.'],
      sayPrompt: ['Say the magic word!', 'Your turn! Say the magic word!'],
      abracadabra: ['Abracadabra! {Word}!', 'Poof! {Word}!', 'Woof-a-cadabra! {Word}!'],
      mixup: ['Whoops! You said {other}! My magic got mixed up!'],
      close: ['So close! Try one more time.'],
      tryAgain: ['Try again!'],
      newOne: ['Great trying! Here comes a new one.'],
      jarFull: ['You filled the candy jar! Joke time!'],
      sortAsk: ['Which bowl?', 'Where does it go?'],
      nom: ['Nom nom nom! {Word}!', 'Yum! {Word} goes in the {bowl}!', 'Crunch crunch! {Word}!'],
      sortOops: ['Hmm, listen. {Word}.'],
      readPrompt: ['Tap the letters. Then say the word!'],
      readOk: ['You read it! {Word}!', 'Wow! {Word}!'],
      readHelp: ['It says {word}. Good trying!']
    }
  });

  /* ---------- sound mascots (from Windy or Bouncy) ----------
     Windy blows air like F. Bouncy pops like B. Packs point at them with
     sounds[i].mascot ('windy' | 'bouncy'). */
  T.mascots = {
    windy: '<svg class="tb-art tb-mascot" viewBox="0 0 140 100" aria-hidden="true">' +
      '<path class="tb-wind" d="M100 48 H130"/><path class="tb-wind" d="M102 60 H122 Q134 60 134 68 Q134 76 125 74"/><path class="tb-wind" d="M98 72 H114"/>' +
      '<path d="M26 76 Q8 76 8 62 Q8 48 24 48 Q26 28 46 30 Q56 16 76 24 Q96 20 98 40 Q114 42 112 60 Q112 76 96 76 Z" fill="#F7FCFE"/>' +
      '<path d="M38 52 Q43 46 48 52 M60 50 Q65 44 70 50" fill="none" style="stroke-width:3"/>' +
      '<circle cx="38" cy="64" r="8" fill="#F5B3C2" class="n" opacity=".85"/><circle cx="72" cy="62" r="8" fill="#F5B3C2" class="n" opacity=".85"/>' +
      '<ellipse cx="91" cy="60" rx="6" ry="5" fill="#2B2420"/></svg>',
    bouncy: '<svg class="tb-art tb-mascot" viewBox="0 0 140 100" aria-hidden="true">' +
      '<ellipse cx="70" cy="94" rx="24" ry="4" fill="#B7CAD3" class="n"/>' +
      '<path class="tb-bounce-lines" d="M28 28 V48 M18 40 V58 M112 28 V48 M122 40 V58"/>' +
      '<g class="tb-bouncer"><circle cx="70" cy="54" r="30" fill="#E66A35"/>' +
      '<circle cx="60" cy="48" r="4" fill="#2B2420" class="n"/><circle cx="80" cy="48" r="4" fill="#2B2420" class="n"/>' +
      '<path d="M58 60 Q70 72 82 60" fill="none"/>' +
      '<circle cx="56" cy="38" r="5" fill="#FFFFFF" class="n" opacity=".7"/></g></svg>',
    /* Gliding sheet sounds: Tiger growls R, Kissy puckers for W, Tippy lifts the
       tongue tip for L, Smiley stretches a smile for Y. */
    tiger: '<svg class="tb-art tb-mascot" viewBox="0 0 140 100" aria-hidden="true">' +
      '<circle cx="42" cy="24" r="12" fill="#F2932F"/><circle cx="98" cy="24" r="12" fill="#F2932F"/>' +
      '<circle cx="42" cy="24" r="5" fill="#FBD9B5" class="n"/><circle cx="98" cy="24" r="5" fill="#FBD9B5" class="n"/>' +
      '<ellipse cx="70" cy="54" rx="42" ry="38" fill="#F2932F"/>' +
      '<path d="M70 17 V30 M58 19 L61 29 M82 19 L79 29 M29 50 L41 53 M30 62 L41 62 M111 50 L99 53 M110 62 L99 62" fill="none"/>' +
      '<ellipse cx="70" cy="68" rx="24" ry="18" fill="#FFF3E2" class="n"/>' +
      '<circle cx="54" cy="44" r="4.5" fill="#2B2420" class="n"/><circle cx="86" cy="44" r="4.5" fill="#2B2420" class="n"/>' +
      '<path d="M65 54 H75 L70 60 Z" fill="#2B2420"/>' +
      '<path d="M55 66 Q70 62 85 66 Q84 86 70 86 Q56 86 55 66 Z" fill="#A8323E"/>' +
      '<path d="M60 65 L63 72 L66 65 M74 65 L77 72 L80 65" fill="#FFFFFF" style="stroke-width:2"/></svg>',
    kissy: '<svg class="tb-art tb-mascot" viewBox="0 0 140 100" aria-hidden="true">' +
      '<circle cx="62" cy="52" r="40" fill="#F9C6D6"/>' +
      '<path d="M40 40 Q46 34 52 40 M72 40 Q78 34 84 40" fill="none"/>' +
      '<circle cx="36" cy="56" r="7" fill="#F28FA8" class="n" opacity=".8"/><circle cx="88" cy="56" r="7" fill="#F28FA8" class="n" opacity=".8"/>' +
      '<ellipse cx="62" cy="68" rx="13" ry="12" fill="#D93A62"/><ellipse cx="62" cy="68" rx="4.5" ry="4" fill="#5A1428" class="n"/>' +
      '<path d="M116 34 C116 27 106 27 106 34 C106 40 116 45 116 47 C116 45 126 40 126 34 C126 27 116 27 116 34 Z" fill="#D93A62" style="stroke-width:2.5"/>' +
      '<path d="M108 66 C108 61 101 61 101 66 C101 70 108 74 108 75 C108 74 115 70 115 66 C115 61 108 61 108 66 Z" fill="#D93A62" style="stroke-width:2.5"/></svg>',
    tippy: '<svg class="tb-art tb-mascot" viewBox="0 0 140 100" aria-hidden="true">' +
      '<circle cx="70" cy="52" r="42" fill="#9ED8B4"/>' +
      '<circle cx="54" cy="32" r="4.5" fill="#2B2420" class="n"/><circle cx="86" cy="32" r="4.5" fill="#2B2420" class="n"/>' +
      '<path d="M42 46 Q70 42 98 46 Q98 84 70 84 Q42 84 42 46 Z" fill="#6E1F2E"/>' +
      '<path d="M47 46 Q70 42 93 46 L92 54 Q70 51 48 54 Z" fill="#FFFFFF" style="stroke-width:2.5"/>' +
      '<path d="M54 80 Q56 60 70 56 Q84 60 86 80 Q70 87 54 80 Z" fill="#F0788C"/><path d="M70 64 V78" fill="none" style="stroke-width:2.5"/></svg>',
    smiley: '<svg class="tb-art tb-mascot" viewBox="0 0 140 100" aria-hidden="true">' +
      '<circle cx="70" cy="52" r="42" fill="#FFD84F"/>' +
      '<circle cx="54" cy="38" r="4.5" fill="#2B2420" class="n"/><circle cx="86" cy="38" r="4.5" fill="#2B2420" class="n"/>' +
      '<circle cx="40" cy="52" r="6" fill="#F7A35C" class="n" opacity=".75"/><circle cx="100" cy="52" r="6" fill="#F7A35C" class="n" opacity=".75"/>' +
      '<path d="M42 58 Q70 66 98 58 Q92 84 70 84 Q48 84 42 58 Z" fill="#FFFFFF"/><path d="M46 70 Q70 77 94 70" fill="none" style="stroke-width:2.5"/></svg>'
  };
})(window.Toybox);
