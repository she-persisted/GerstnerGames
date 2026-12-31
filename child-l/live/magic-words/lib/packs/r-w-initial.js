/* ==========================================================================
   Toybox Layer 4: Content pack "r-w-initial"
   Pure data. Same shape as fb-initial.js (see the notes at the top of it).
   Words: the October 15, 2026 speech homework sheet, "Gliding".
   ========================================================================== */
(function (T) {
  'use strict';
  T.packs.add({
    id: 'r-w-initial',
    type: 'minimal-pairs',
    title: 'R and W at the start of words',
    source: "Child L's speech homework, October 2026, Gliding sheet",
    sounds: [
      { label: "R", kid: "Tiger R", mascot: "tiger", cue: "Growl like a tiger! Tongue pulls back, lips stay open, no kiss. Rrrr!" },
      { label: "W", kid: "Kissy W", mascot: "kissy", cue: "Kissy lips, then open them. W, w, w!" }
    ],
    items: [
      ['ring', 'wing'],
      ['rag', 'wag'],
      ['read', 'weed'],
      ['rake', 'wake'],
      ['rail', 'whale'],
      ['ripe', 'wipe'],
      ['rock', 'walk'],
      ['rich', 'witch'],
      ['reel', 'wheel'],
      ['run', 'one']
    ],
    /* the line Biscuit says when the target word comes out as the other one */
    mixups: {
      ring: "Wing? A wing on your finger? Flap flap!",
      wing: "Ring? The bird can't fly with a ring!",
      rag: "Wag? The cleaning cloth is wagging like a tail!",
      wag: "Rag? The puppy has a rag for a tail!",
      read: "Weed? There's a plant growing in my book!",
      weed: "Read? That plant is telling a story!",
      rake: "Wake? Shh, the rake was sleeping!",
      wake: "Rake? The clock is sweeping up leaves!",
      rail: "Whale? The train is riding on a whale!",
      whale: "Rail? A train track is swimming in the sea!",
      ripe: "Wipe? The banana is cleaning the table!",
      wipe: "Ripe? You can't eat a sponge!",
      rock: "Walk? That stone grew legs!",
      walk: "Rock? Did somebody turn into a stone?",
      rich: "Witch? She flew off with the money bag!",
      witch: "Rich? The witch found a pile of gold!",
      reel: "Wheel? You can't catch a fish with a wheel!",
      wheel: "Reel? The car is rolling on a fishing rod!",
      run: "One? One what? One banana?",
      one: "Run? The number ran away!"
    },
    phrases: {
      ring: ["A gold ring.", "The ring is on my toe!"],
      wing: ["A big wing.", "The bird has a soft wing."],
      rag: ["A wet rag.", "I clean the mud with a rag."],
      wag: ["See it wag.", "Dogs wag when they are happy."],
      read: ["Read to me.", "I can read this book!"],
      weed: ["A tall weed.", "I pull a weed in the garden."],
      rake: ["A big rake.", "I rake the leaves in a pile."],
      wake: ["Wake up!", "I wake up when the sun is up."],
      rail: ["A train rail.", "The train zooms on the rail."],
      whale: ["A blue whale.", "The whale can make a big splash!"],
      ripe: ["It is ripe.", "The banana is ripe now."],
      wipe: ["Wipe it up.", "I wipe the milk off the table."],
      rock: ["A big rock.", "A bug is under the rock."],
      walk: ["Go for a walk.", "The dog wants to go for a walk."],
      rich: ["So rich!", "The pirate is very rich!"],
      witch: ["A funny witch.", "The witch flies on a broom."],
      reel: ["A fishing reel.", "I spin the reel to get the fish."],
      wheel: ["A round wheel.", "The wheel goes round and round."],
      run: ["I can run.", "I can run so fast!"],
      one: ["Just one.", "I want one more cookie!"]
    }
  });
})(window.Toybox);
