/* ==========================================================================
   Toybox Layer 4: Content pack "kid-jokes"
   Pack type "jokes": items [{q: setup, a: punchline}, ...]
   Used as the prize when the candy jar fills. Keep them short and kind.
   ========================================================================== */
(function (T) {
  'use strict';
  T.packs.add({
    id: 'kid-jokes',
    type: 'jokes',
    title: 'Jar-full jokes',
    items: [
      { q: 'What do you call a dog who does magic?', a: 'A labracadabrador!' },
      { q: 'What do you call a bear with no teeth?', a: 'A gummy bear!' },
      { q: 'What do you call a fish with no eyes?', a: 'A fsh!' },
      { q: 'Why are fish so smart?', a: 'Because they live in schools!' },
      { q: 'What kind of key opens a banana?', a: 'A monkey!' },
      { q: 'What do you call a sleeping dinosaur?', a: 'A dino-snore!' },
      { q: 'Why do bees have sticky hair?', a: 'Because they use honeycombs!' },
      { q: 'Why did the teddy bear say no to dessert?', a: 'Because it was already stuffed!' },
      { q: 'What do bats do after school?', a: 'They hang out!' },
      { q: 'What is a bunny’s favorite music?', a: 'Hip hop!' },
      { q: 'Why did the cookie go to the doctor?', a: 'It felt crummy!' },
      { q: 'Why did the banana go to the doctor?', a: 'It wasn’t peeling well!' },
      { q: 'What do frogs eat at a restaurant?', a: 'French flies!' },
      { q: 'What kind of tree fits in your hand?', a: 'A palm tree!' },
      { q: 'Why do cows wear bells?', a: 'Because their horns don’t work!' },
      { q: 'Knock knock! Who\u2019s there? Boo. Boo who?', a: 'Don\u2019t cry, it\u2019s only a joke!' }
    ]
  });
})(window.Toybox);
