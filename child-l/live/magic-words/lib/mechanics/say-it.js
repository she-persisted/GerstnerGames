/* ==========================================================================
   Toybox Layer 3: Game type "say-it" (Magic Word Game)
   Speaking practice, judged by a grown-up. The child says the word on the
   card; the grown-up taps the word they actually heard. Hearing the other
   word of the pair makes the host's magic produce that thing instead, which
   shows the child that the sound changes the word.
   Grown-up steps (from Windy or Bouncy): Word, Phrase ("I see a fox."),
   Sentence ("The fox is in my bed!"). Phrase and Sentence are said first so
   the child copies them. Uses pack.phrases and pack.mixups when present.
   Accepts packs of type "minimal-pairs". Needs a grown-up.
   Follows the game type contract described in listen-tap.js, plus
   ctx.store for remembering the chosen step.
   ========================================================================== */
(function (T) {
  'use strict';
  const U = T.util;
  const STEPS = [
    { id: 'word', label: 'Word' },
    { id: 'phrase', label: 'Phrase' },
    { id: 'sentence', label: 'Sentence' }
  ];

  T.mechanics.add({
    id: 'say-it',
    title: 'Magic Word Game',
    blurb: 'You say the word. A grown-up listens.',
    grownUpNote: '{child} says the word on the card, and you tap the word you actually heard. If the other word comes out, {host}’s magic makes that thing instead, with a silly line about it. The mix-up shows that the sound changes the word. When words are easy, use the Phrase and Sentence steps at the bottom of the screen: {host} says it first and {child} copies.',
    icon: '🪄',
    accent: 'candy',
    accepts: ['minimal-pairs'],
    needsGrownUp: true,

    create(ctx) {
      const host = ctx.host;
      const prompt = T.ui.promptRow(host, 'Hear it again');
      const target = document.createElement('div');
      target.className = 'tb-card tb-target';
      const cue = document.createElement('p');
      cue.className = 'tb-cue';
      cue.hidden = true;
      const judge = document.createElement('div');
      judge.className = 'tb-judge';
      judge.innerHTML = '<span class="tb-label">Grown-up: what did you hear?</span><div class="tb-judge-row"></div>' +
        '<div class="tb-steps" role="group" aria-label="Practice step"><span class="tb-label">Step</span>' +
        STEPS.map(s => '<button type="button" class="tb-step" data-step="' + s.id + '">' + s.label + '</button>').join('') +
        '</div>';
      const row = judge.querySelector('.tb-judge-row');
      const stepBox = judge.querySelector('.tb-steps');
      ctx.root.append(prompt.el, target, cue, judge);

      let step = (ctx.store && ctx.store.get('sayStep', 'word')) || 'word';
      if (!STEPS.some(s => s.id === step)) step = 'word';
      let r = null, timer = null;

      function paintSteps() {
        stepBox.querySelectorAll('[data-step]').forEach(b => b.setAttribute('aria-pressed', String(b.getAttribute('data-step') === step)));
      }
      /* what the child says for a word at the current step */
      function textFor(word) {
        const ph = r && r.pack && r.pack.phrases && r.pack.phrases[word];
        if (step === 'phrase' && ph && ph[0]) return ph[0];
        if (step === 'sentence' && ph && ph[1]) return ph[1];
        return word;
      }
      function markWord(text, word) {
        const i = text.toLowerCase().indexOf(word.toLowerCase());
        if (i < 0) return U.esc(text);
        return U.esc(text.slice(0, i)) + '<mark class="tb-tw">' + U.esc(text.slice(i, i + word.length)) + '</mark>' + U.esc(text.slice(i + word.length));
      }
      function show(word, poof) {
        target.classList.remove('tb-right');
        const text = r && r.words[r.target] === word ? textFor(word) : word;
        const long = text !== word;
        target.classList.toggle('tb-target-phrase', long);
        target.innerHTML = T.art.picture(word) + '<span class="tb-word">' + (long ? markWord(text, word) : U.esc(word)) + '</span>';
        if (poof) U.restart(target, 'tb-poof');
      }
      function showCue() {
        const s = r.sounds && r.sounds[r.target];
        if (!s || !s.cue) return;
        const m = s.mascot && T.mascots && T.mascots[s.mascot];
        cue.innerHTML = (m ? '<span class="tb-cue-mascot">' + m + '</span>' : '') +
          '<span><strong>' + U.esc(s.kid || (s.label + ' sound')) + ':</strong> ' + U.esc(s.cue) + '</span>';
        cue.hidden = false;
      }
      function giveUpIfNeeded() {
        if (r.misses < 3) return false;
        r.locked = true;
        const t = host.line('newOne');
        prompt.bubble.textContent = t; host.say(t);
        timer = setTimeout(() => { if (ctx.isActive()) next(); }, 1900);
        return true;
      }
      function sayModel(prefix) {
        const w = r.words[r.target], text = textFor(w);
        const t = step === 'word' ? host.line('sayPrompt') : 'Copy me!';
        prompt.bubble.textContent = t;
        host.say((prefix || []).concat([{ t: t }], step === 'word' ? [] : [{ t: text, rate: 0.8 }]));
      }
      function next(prefix) {
        clearTimeout(timer);
        const item = ctx.nextItem();
        r = { words: item.words, sounds: item.sounds, pack: item.pack, target: Math.random() < 0.5 ? 0 : 1, misses: 0, locked: false };
        show(r.words[r.target]);
        cue.hidden = true;
        row.innerHTML = r.words.map((w, i) =>
          '<button type="button" class="tb-jbtn" data-i="' + i + '">' + T.art.picture(w) + '<span>' + U.esc(w) + '</span></button>'
        ).join('') +
          '<button type="button" class="tb-jbtn tb-soft" data-act="close">Not quite</button>' +
          '<button type="button" class="tb-jbtn tb-soft" data-act="skip">New word</button>';
        sayModel(prefix);
      }

      row.addEventListener('click', e => {
        const b = e.target.closest('.tb-jbtn');
        if (!b || !r || r.locked) return;
        const w = r.words[r.target];
        const act = b.getAttribute('data-act');
        if (act === 'skip') { next(); return; }
        if (act === 'close') {
          r.misses++;
          ctx.progress.log('say-it', w, false);
          showCue();
          prompt.mood('oops');
          if (!giveUpIfNeeded()) { const t = host.line('close'); prompt.bubble.textContent = t; host.say(t); }
          return;
        }
        const i = Number(b.getAttribute('data-i'));
        if (i === r.target) {
          r.locked = true;
          ctx.progress.log('say-it', w, true);
          target.classList.add('tb-right');
          cue.hidden = true;
          T.sfx.play('chime'); T.fx.sparkle(target); prompt.mood('happy');
          const t = host.line('abracadabra', { word: w, Word: U.cap(w) });
          prompt.bubble.textContent = t; host.say(t);
          ctx.reward(target, () => { timer = setTimeout(() => { if (ctx.isActive()) next(); }, 1100); });
        } else {
          r.misses++; r.locked = true;
          ctx.progress.log('say-it', w, false);
          const other = r.words[i];
          show(other, true);
          T.sfx.play('boing'); prompt.mood('oops');
          showCue();
          const silly = r.pack && r.pack.mixups && r.pack.mixups[w];
          const t = host.line('mixup', { other: other }) + (silly ? ' ' + silly : '');
          prompt.bubble.textContent = t; host.say(t);
          timer = setTimeout(() => {
            if (!ctx.isActive()) return;
            show(w);
            r.locked = false;
            if (!giveUpIfNeeded()) {
              const again = host.line('tryAgain'), text = textFor(w);
              prompt.bubble.textContent = again + ' Say “' + text + '”';
              host.say([{ t: again }, { t: text, rate: 0.72 }]);
            }
          }, silly ? 4600 : 2700);
        }
      });

      stepBox.addEventListener('click', e => {
        const b = e.target.closest('[data-step]');
        if (!b) return;
        step = b.getAttribute('data-step');
        if (ctx.store) ctx.store.set('sayStep', step);
        paintSteps();
        if (r && !r.locked) { show(r.words[r.target]); sayModel(); }
      });

      prompt.speak.addEventListener('click', () => { if (r) host.say([{ t: textFor(r.words[r.target]), rate: 0.7 }]); });
      paintSteps();

      return {
        start(prefix) { next(prefix); },
        stop() { clearTimeout(timer); }
      };
    }
  });
})(window.Toybox);
