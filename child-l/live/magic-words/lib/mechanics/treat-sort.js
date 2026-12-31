/* ==========================================================================
   Toybox Layer 3: Game type "treat-sort" (Treat Sort)
   First-sound sorting. A picture treat appears and the host says its name;
   the child feeds it to the bowl for its first sound (such as Windy F or
   Bouncy B, from the pack's sounds and T.mascots). Treats pile up in the bowls.
   The child can say the word too, but no grown-up is needed.
   Accepts packs of type "minimal-pairs" whose sounds list has two entries.
   Follows the game type contract described in listen-tap.js.
   ========================================================================== */
(function (T) {
  'use strict';
  const U = T.util;

  T.mechanics.add({
    id: 'treat-sort',
    title: 'Treat Sort',
    blurb: 'Feed the treat to the bowl for its first sound.',
    grownUpNote: '{child} hears a word and feeds the picture to the bowl for its first sound, like Windy F or Bouncy B, Tiger R or Kissy W. The two bowls change every five treats. This trains hearing the first sound, which helps {child} notice it when talking. Encourage {child} to say the word while feeding it.',
    icon: '🥣',
    accent: 'mint',
    accepts: ['minimal-pairs'],
    sameSoundsFor: 5,

    create(ctx) {
      const host = ctx.host;
      const prompt = T.ui.promptRow(host, 'Hear the word again');
      const stage = document.createElement('div');
      stage.className = 'tb-sort';
      stage.innerHTML =
        '<button type="button" class="tb-card tb-treat" aria-label="Hear the word again"></button>' +
        '<div class="tb-bowls"></div>';
      const treat = stage.querySelector('.tb-treat');
      const bowls = stage.querySelector('.tb-bowls');
      ctx.root.append(prompt.el, stage);

      let r = null, timer = null, bowlKey = '';
      const piles = [[], []];

      function paintBowls(sounds) {
        const key = sounds.map(s => s.label).join('|');
        if (key === bowlKey) return;
        bowlKey = key; piles[0] = []; piles[1] = [];
        bowls.innerHTML = sounds.slice(0, 2).map((s, i) => {
          const m = s.mascot && T.mascots && T.mascots[s.mascot];
          return '<button type="button" class="tb-bowl tb-bowl-' + (s.mascot || i) + '" data-i="' + i + '" aria-label="' + U.esc(s.kid || s.label) + ' bowl">' +
            '<span class="tb-bowl-mascot">' + (m || '') + '</span>' +
            '<span class="tb-bowl-name"><span class="tb-bowl-letter">' + U.esc(s.label) + '</span>' + U.esc((s.kid || '').replace(new RegExp('\\s*' + s.label + '$'), '')) + '</span>' +
            '<span class="tb-bowl-dish"><span class="tb-bowl-pile"></span></span>' +
          '</button>';
        }).join('');
      }
      function paintPile(i) {
        const el = bowls.querySelectorAll('.tb-bowl-pile')[i];
        if (el) el.innerHTML = piles[i].slice(-5).map(w => T.art.picture(w)).join('');
      }
      function ask(prefix) {
        const w = r.words[r.target];
        host.say((prefix || []).concat([{ t: host.line('sortAsk') }, { t: w, rate: 0.72 }]));
      }
      function next(prefix) {
        clearTimeout(timer);
        const item = ctx.nextItem();
        r = { words: item.words, sounds: item.sounds || [], target: Math.random() < 0.5 ? 0 : 1, firstTry: true, locked: false };
        paintBowls(r.sounds);
        treat.classList.remove('tb-gone', 'tb-right');
        treat.innerHTML = T.art.picture(r.words[r.target]) + '<span class="tb-word tb-word-hidden">' + U.esc(r.words[r.target]) + '</span>';
        U.restart(treat, 'tb-drop');
        prompt.bubble.textContent = host.line('sortAsk');
        ask(prefix);
      }
      /* the picture hops into the bowl */
      function feed(bowl, then) {
        const a = treat.getBoundingClientRect(), b = bowl.querySelector('.tb-bowl-dish').getBoundingClientRect();
        if (U.reduced || !treat.animate) { treat.classList.add('tb-gone'); then(); return; }
        const dx = (b.left + b.width / 2) - (a.left + a.width / 2), dy = (b.top + b.height / 3) - (a.top + a.height / 2);
        const anim = treat.animate([
          { transform: 'translate(0,0) scale(1)' },
          { transform: 'translate(' + dx / 2 + 'px,' + (Math.min(0, dy) - 80) + 'px) scale(.8) rotate(-12deg)', offset: 0.5 },
          { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(.25) rotate(8deg)' }
        ], { duration: 650, easing: 'cubic-bezier(.3,.7,.4,1)' });
        anim.onfinish = () => { treat.classList.add('tb-gone'); then(); };
      }

      bowls.addEventListener('click', e => {
        const bowl = e.target.closest('.tb-bowl');
        if (!bowl || !r || r.locked) return;
        const i = Number(bowl.getAttribute('data-i'));
        const w = r.words[r.target];
        if (i === r.target) {
          r.locked = true;
          if (r.firstTry) ctx.progress.log('treat-sort', w, true);
          treat.classList.add('tb-right');
          treat.querySelector('.tb-word').classList.remove('tb-word-hidden');
          T.sfx.play('chime');
          feed(bowl, () => {
            piles[i].push(w); paintPile(i);
            U.restart(bowl, 'tb-gulp'); T.fx.sparkle(bowl); prompt.mood('happy');
            const s = r.sounds[i] || {};
            const t = host.line('nom', { word: w, Word: U.cap(w), bowl: (s.kid || s.label || '') + ' bowl' });
            prompt.bubble.textContent = t; host.say(t);
            ctx.reward(bowl, () => { timer = setTimeout(() => { if (ctx.isActive()) next(); }, 900); });
          });
        } else {
          if (r.firstTry) ctx.progress.log('treat-sort', w, false);
          r.firstTry = false;
          U.restart(bowl, 'tb-wrong'); U.restart(treat, 'tb-wrong');
          T.sfx.play('boing'); prompt.mood('oops');
          const s = r.sounds[r.target] || {};
          const hint = U.cap(w) + ' starts with ' + (s.kid || s.label) + '!';
          prompt.bubble.textContent = hint;
          host.say([{ t: host.line('sortOops', { word: w, Word: U.cap(w) }) }, { t: w, rate: 0.6 }, { t: hint }]);
          const right = bowls.querySelector('[data-i="' + r.target + '"]');
          if (right) U.restart(right, 'tb-glow');
        }
      });

      treat.addEventListener('click', () => { if (r && !r.locked) { U.restart(treat, 'tb-drop'); ask(); } });
      prompt.speak.addEventListener('click', () => { if (r) ask(); });

      return {
        start(prefix) { next(prefix); },
        stop() { clearTimeout(timer); }
      };
    }
  });
})(window.Toybox);
