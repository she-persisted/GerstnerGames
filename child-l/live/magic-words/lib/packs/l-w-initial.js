/* ==========================================================================
   Toybox Layer 4: Content pack "l-w-initial"
   Pure data. Same shape as fb-initial.js (see the notes at the top of it).
   Words: the October 15, 2026 speech homework sheet, "Gliding".
   ========================================================================== */
(function (T) {
  'use strict';
  T.packs.add({
    id: 'l-w-initial',
    type: 'minimal-pairs',
    title: 'L and W at the start of words',
    source: "Child L's speech homework, October 2026, Gliding sheet",
    sounds: [
      { label: "L", kid: "Tippy L", mascot: "tippy", cue: "Tongue tip up behind your top teeth, then let it drop. La, la, la!" },
      { label: "W", kid: "Kissy W", mascot: "kissy", cue: "Kissy lips, then open them. W, w, w!" }
    ],
    items: [
      ['link', 'wink'],
      ['leak', 'week'],
      ['lizard', 'wizard'],
      ['lip', 'whip'],
      ['leather', 'weather'],
      ['light', 'white'],
      ['leap', 'weep'],
      ['lake', 'wake'],
      ['lay', 'weigh'],
      ['lock', 'walk']
    ],
    /* the line Biscuit says when the target word comes out as the other one */
    mixups: {
      link: "Wink? The chain just winked at me!",
      wink: "Link? That face has a chain for an eye!",
      leak: "Week? The tap will drip for seven days!",
      week: "Leak? The calendar is dripping!",
      lizard: "Wizard? The lizard has a magic hat!",
      wizard: "Lizard? The wizard grew a green tail!",
      lip: "Whip? There's whipped cream on your mouth!",
      whip: "Lip? The cocoa is smiling at me!",
      leather: "Weather? It's raining shoes!",
      weather: "Leather? The cloud is wearing shoes!",
      light: "White? Somebody painted the lamp!",
      white: "Light? Who turned the color on?",
      leap: "Weep? Don't cry, kangaroo!",
      weep: "Leap? The tears are jumping!",
      lake: "Wake? Shh, the fish are sleeping!",
      wake: "Lake? The clock fell in the water!",
      lay: "Weigh? How heavy is that egg?",
      weigh: "Lay? The scale made an egg!",
      lock: "Walk? The lock is going for a stroll!",
      walk: "Lock? Click! My feet are stuck!"
    },
    phrases: {
      link: ["A chain link.", "This link in the chain is gold."],
      wink: ["I can wink.", "Can you wink at me?"],
      leak: ["A big leak.", "The tap has a leak."],
      week: ["All week.", "It rained all week."],
      lizard: ["A green lizard.", "The lizard sits in the sun."],
      wizard: ["A silly wizard.", "The wizard has a magic hat."],
      lip: ["My top lip.", "I have jam on my lip!"],
      whip: ["Whip the cream.", "I whip the cream for my cocoa."],
      leather: ["Leather shoes.", "My shoes are made of leather."],
      weather: ["Sunny weather.", "I like snowy weather!"],
      light: ["Turn on the light.", "The light is so bright!"],
      white: ["White snow.", "The snow is soft and white."],
      leap: ["A big leap.", "The frog can leap so far!"],
      weep: ["Please don't weep.", "Babies weep when they are sad."],
      lake: ["In the lake.", "We swim in the lake."],
      wake: ["Wake up!", "I wake up when the sun is up."],
      lay: ["Lay an egg.", "Hens lay eggs in the nest."],
      weigh: ["Weigh the apple.", "We weigh the apples at the store."],
      lock: ["Lock the door.", "The key opens the lock."],
      walk: ["Go for a walk.", "The dog wants to go for a walk."]
    }
  });

  /* Read It chains from the same sheet. Only words whose letter sounds exist in
     assets/phonics.js can go here: it has no R, Y, S, C or K sound yet. */
  T.packs.add({
    id: 'gliding-read',
    type: 'read-chains',
    title: 'Read It words from the Gliding sheet',
    source: 'the short words whose letter sounds the game already has',
    items: [
      ['l.a.p', 'l.i.p', 'wh.i.p'],
      ['w.ee.d', 'w.ee.p'],
      ['l.o.t'],
      ['w.a.g']
    ]
  });
})(window.Toybox);
