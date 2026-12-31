/* ==========================================================================
   Toybox Layer 3: Game type "read-it" (Read It)
   Ported from Windy or Bouncy. The child taps letter tiles to hear each
   sound (real phonics sounds from assets/phonics.js), blends them, and reads
   the word. A grown-up taps "Read it!" or "Needed help", then the picture
   appears. Each next word in a chain swaps one tile (fox -> box), so the
   child sees F turn into B.
   Accepts packs of type "read-chains": items are chains like
   ['f.o.x', 'b.o.x'] where dots split the tiles. Needs a grown-up.
   Follows the game type contract described in listen-tap.js.
   ========================================================================== */
(function (T) {
  'use strict';
  const U = T.util;
  /* tile text -> phonics sound key */
  const PHON = { f: 'f', b: 'b', B: 'b', o: 'o', x: 'ks', a: 'a', t: 't', i: 'i', n: 'n', g: 'g', u: 'u', e: 'e', d: 'd',
    ll: 'l', l: 'l', m: 'm', M: 'm', p: 'p', P: 'p', w: 'w', wh: 'w', ee: 'ee', all: 'all' };

  T.mechanics.add({
    id: 'read-it',
    title: 'Read It',
    blurb: 'Tap the letters, say the word, then swap a letter.',
    grownUpNote: '{child} taps each letter to hear its sound, then blends the sounds into the word. Tap “Read it!” if {child} read it, or “Needed help” if you helped. Then one letter changes (fox turns into box). Let {child} try first; help slide the sounds together only if stuck.',
    icon: '🔤',
    accent: 'sun',
    accepts: ['read-chains'],
    needsGrownUp: true,

    create(ctx) {
      const host = ctx.host;
      const prompt = T.ui.promptRow(host, 'Hear all the sounds');
      const tiles = document.createElement('div');
      tiles.className = 'tb-tiles';
      const reveal = document.createElement('div');
      reveal.className = 'tb-card tb-target tb-reveal';
      reveal.hidden = true;
      const judge = document.createElement('div');
      judge.className = 'tb-judge';
      judge.innerHTML = '<span class="tb-label">Grown-up: did ' + U.esc(ctx.child || 'they') + ' read it?</span><div class="tb-judge-row">' +
        '<button type="button" class="tb-jbtn" data-act="ok"><span>⭐ Read it!</span></button>' +
        '<button type="button" class="tb-jbtn tb-soft" data-act="help">Needed help</button></div>';
      ctx.root.append(prompt.el, tiles, reveal, judge);

      let r = null, timer = null, seq = 0;

      function word() { return r.chain[r.wi].replace(/\./g, ''); }
      function parts() { return r.chain[r.wi].split('.'); }
      function tone(g) { return g[0] === 'f' ? 'tb-t-f' : (g[0] === 'b' || g[0] === 'B') ? 'tb-t-b' : ''; }

      function render(changed) {
        const g = parts();
        tiles.innerHTML = g.map((ch, i) =>
          '<button type="button" class="tb-tile ' + tone(ch) + (ch.length > 1 ? ' tb-multi' : '') + (i === changed ? ' tb-swapped' : '') +
          '" data-i="' + i + '" aria-label="sound of ' + U.esc(ch) + '">' + U.esc(ch) + '</button>').join('');
        reveal.hidden = true;
        judge.hidden = false;
        r.stage = 'tap';
        const t = (changed > -1 ? 'One letter changed! ' : '') + host.line('readPrompt');
        prompt.bubble.textContent = t;
        return t;
      }
      function next(prefix) {
        clearTimeout(timer);
        const item = ctx.nextItem();
        r = { chain: item.words, wi: 0, stage: 'tap' };
        const t = render(-1);
        host.say((prefix || []).concat([{ t: t }]));
      }
      function advance() {
        if (!r || !ctx.isActive()) return;
        if (r.wi < r.chain.length - 1) {
          const a = r.chain[r.wi].split('.'), b = r.chain[r.wi + 1].split('.');
          let idx = -1;
          for (let k = 0; k < b.length; k++) { if (a[k] !== b[k]) { idx = k; break; } }
          r.wi++;
          const t = render(idx);
          T.sfx.play('giggle');
          host.say(t);
        } else {
          next();
        }
      }
      async function playAll() {
        if (!r || r.stage !== 'tap') return;
        const my = ++seq, g = parts(), els = Array.from(tiles.children);
        for (let i = 0; i < g.length; i++) {
          if (my !== seq || !r || r.stage !== 'tap') return;
          els.forEach(t => t.classList.remove('tb-playing'));
          if (els[i]) els[i].classList.add('tb-playing', 'tb-lit');
          await T.phonics.play(PHON[g[i]]);
          await new Promise(res => setTimeout(res, 120));
        }
        els.forEach(t => t.classList.remove('tb-playing'));
      }
      function finish(ok) {
        if (!r || r.stage !== 'tap') return;
        seq++;
        r.stage = 'shown';
        const w = word();
        ctx.progress.log('read-it', w, ok);
        Array.from(tiles.children).forEach(t => t.classList.add('tb-lit'));
        reveal.innerHTML = T.art.picture(w) + '<span class="tb-word">' + U.esc(w) + '</span>';
        reveal.hidden = false;
        judge.hidden = true;
        U.restart(reveal, 'tb-poof');
        const t = host.line(ok ? 'readOk' : 'readHelp', { word: w, Word: U.cap(w) });
        prompt.bubble.textContent = t; host.say(t);
        if (ok) {
          T.sfx.play('chime'); T.fx.sparkle(reveal); prompt.mood('happy');
          ctx.reward(reveal, () => { timer = setTimeout(advance, 1500); });
        } else {
          timer = setTimeout(advance, 2400);
        }
      }

      tiles.addEventListener('click', e => {
        const b = e.target.closest('.tb-tile');
        if (!b || !r || r.stage !== 'tap') return;
        seq++;
        b.classList.add('tb-lit');
        U.restart(b, 'tb-hop');
        T.phonics.play(PHON[parts()[Number(b.getAttribute('data-i'))]]);
      });
      judge.addEventListener('click', e => {
        const b = e.target.closest('[data-act]');
        if (b) finish(b.getAttribute('data-act') === 'ok');
      });
      prompt.speak.addEventListener('click', () => {
        if (r && r.stage === 'tap') playAll(); else if (r) host.say(word());
      });

      return {
        start(prefix) { next(prefix); },
        stop() { clearTimeout(timer); seq++; if (T.phonics) T.phonics.stop(); }
      };
    }
  });
})(window.Toybox);
