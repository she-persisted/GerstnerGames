/* ==========================================================================
   Toybox Layer 4: Content pack "l-y-initial"
   Pure data. Same shape as fb-initial.js (see the notes at the top of it).
   Words: the October 15, 2026 speech homework sheet, "Gliding".
   ========================================================================== */
(function (T) {
  'use strict';
  T.packs.add({
    id: 'l-y-initial',
    type: 'minimal-pairs',
    title: 'L and Y at the start of words',
    source: "Child L's speech homework, October 2026, Gliding sheet",
    sounds: [
      { label: "L", kid: "Tippy L", mascot: "tippy", cue: "Tongue tip up behind your top teeth, then let it drop. La, la, la!" },
      { label: "Y", kid: "Smiley Y", mascot: "smiley", cue: "Big smile, then start to say yes. Y, y, y!" }
    ],
    items: [
      ['lap', 'yap'],
      ['lay', 'yay'],
      ['lawn', 'yawn'],
      ['lot', 'yacht'],
      ['lose', 'use'],
      ['lung', 'young'],
      ['less', 'yes'],
      ['lamb', 'yam'],
      ['luck', 'yuck'],
      ['lip', 'yip']
    ],
    /* the line Biscuit says when the target word comes out as the other one */
    mixups: {
      lap: "Yap? The kitty is barking!",
      yap: "Lap? The puppy wants to sit on you!",
      lay: "Yay? The hen is having a party!",
      yay: "Lay? The party popper made an egg!",
      lawn: "Yawn? The grass is so sleepy!",
      yawn: "Lawn? There's grass in my mouth!",
      lot: "Yacht? You parked a boat with the cars!",
      yacht: "Lot? The boat is driving on the road!",
      lose: "Use? You can't use it if you can't find it!",
      use: "Lose? Oh no, where did the hammer go?",
      lung: "Young? My breath is just a baby!",
      young: "Lung? The baby took a big, big breath!",
      less: "Yes? More cookies? Okay!",
      yes: "Less? Just a tiny thumbs up?",
      lamb: "Yam? That yam has fuzzy wool!",
      yam: "Lamb? My dinner says baa!",
      luck: "Yuck? That clover smells like socks!",
      yuck: "Luck? That face doesn't look lucky!",
      lip: "Yip? Your mouth is barking!",
      yip: "Lip? The dog wants a kiss!"
    },
    phrases: {
      lap: ["On my lap.", "The cat naps on my lap."],
      yap: ["Yap, yap, yap!", "Little dogs yap at me."],
      lay: ["Lay an egg.", "Hens lay eggs in the nest."],
      yay: ["Yay, we won!", "Yay! It is my birthday!"],
      lawn: ["On the lawn.", "We play ball on the lawn."],
      yawn: ["A big yawn.", "I yawn when I am sleepy."],
      lot: ["A parking lot.", "The car is in the parking lot."],
      yacht: ["A big yacht.", "The yacht sails on the sea."],
      lose: ["Don't lose it.", "Did I lose my shoe?"],
      use: ["Use a spoon.", "I use a spoon to eat soup."],
      lung: ["A big lung.", "Each lung fills up with air."],
      young: ["So young.", "The puppy is very young."],
      less: ["A bit less.", "I want less soup, please."],
      yes: ["Yes, please!", "Yes, I want to play!"],
      lamb: ["A soft lamb.", "The lamb says baa!"],
      yam: ["A hot yam.", "I ate a yam for dinner."],
      luck: ["Good luck!", "The clover gives me luck."],
      yuck: ["Oh, yuck!", "Yuck, that sock is stinky!"],
      lip: ["My top lip.", "I have jam on my lip!"],
      yip: ["A loud yip.", "The puppy gave a yip."]
    }
  });
})(window.Toybox);
