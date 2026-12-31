/* ==========================================================================
   Toybox Layer 4: Content pack "fb-initial"
   Pure data. No code, no markup.
   Pack type "minimal-pairs":
     items    [[wordA, wordB], ...]  pairs that differ by one sound
     sounds   [{label, kid, mascot, cue}, ...]  matches position A and B
                kid     the name a child hears ('Windy F')
                mascot  a T.mascots id drawn next to the sound
     mixups   optional {targetWord: 'silly line when the other word comes out'}
     phrases  optional {word: ['short phrase', 'silly sentence']}
     source   where the words came from
   New homework sheet = copy this file, change the words, give it a new id.
   ========================================================================== */
(function (T) {
  'use strict';
  T.packs.add({
    id: 'fb-initial',
    type: 'minimal-pairs',
    title: 'F and B at the start of words',
    source: "Child L's speech homework, October 2026",
    sounds: [
      { label: 'F', kid: 'Windy F', mascot: 'windy', cue: 'Bunny teeth on your bottom lip, then blow like wind. Ffff!' },
      { label: 'B', kid: 'Bouncy B', mascot: 'bouncy', cue: 'Lips together, then pop! B, b, b!' }
    ],
    items: [
      ['fox', 'box'],
      ['fat', 'bat'],
      ['fit', 'bit'],
      ['fin', 'bin'],
      ['fall', 'ball'],
      ['feed', 'bead'],
      ['phone', 'bone'],
      ['funny', 'bunny'],
      ['fridge', 'bridge'],
      ['fair', 'bear']
    ],
    /* the line Biscuit says when the target word comes out as the other one */
    mixups: {
      fox: "Box? A box can't run through the woods!",
      box: 'Fox? Put your toys in a fox? He would run off with them!',
      fat: "Bat? This round bear can't fly!",
      bat: "Fat? This bat isn't a big round bear. It flies!",
      fit: 'Bit? Did somebody take a bite out of the puzzle?',
      bit: 'Fit? The bee is a puzzle piece now!',
      fin: 'Bin? A shark with a trash can on its back? Ha!',
      bin: 'Fin? Put the trash in a shark fin? Yikes!',
      fall: "Ball? The leaves aren't bouncing. They fall!",
      ball: "Fall? Let's play catch with a falling leaf? Silly!",
      feed: "Bead? The baby can't drink a necklace!",
      bead: "Feed? You can't feed a necklace!",
      phone: 'Bone? Hello? Calling Grandma on a dog bone!',
      bone: 'Phone? Oh no, the dog is chewing a phone!',
      funny: 'Bunny? Now the laughing face has bunny ears!',
      bunny: "Funny? This bunny isn't telling jokes. Or is it?",
      fridge: "Bridge? Put the milk on a bridge? It'll get warm!",
      bridge: 'Fridge? Drive a car across the fridge? Brrr!',
      fair: 'Bear? Ride the Ferris wheel with a bear? Roar!',
      bear: "Fair? A Ferris wheel can't eat honey!"
    },
    phrases: {
      fox: ['I see a fox.', 'The fox is in my bed!'], box: ['I see a box.', 'My toys are in the box.'],
      fat: ['A fat bear.', 'My bear is so fat!'], bat: ['I see a bat.', 'The bat flies at night.'],
      fit: ['It will fit.', 'The last piece will fit!'], bit: ['It bit me.', 'The bee bit my toe!'],
      fin: ['A big fin.', 'The shark has a big fin.'], bin: ['In the bin.', 'Throw it in the bin.'],
      fall: ['Leaves fall.', 'The leaves fall on my head!'], ball: ['Kick the ball.', 'The ball bounced to the moon!'],
      feed: ['Feed the baby.', 'I feed the baby a bottle.'], bead: ['A red bead.', 'I found a bead in my sock!'],
      phone: ['My phone.', 'Grandma is on the phone.'], bone: ['A dog bone.', 'The dog hid a bone in my bed!'],
      funny: ['So funny!', 'That joke is so funny!'], bunny: ['A bunny.', 'The bunny can hop so high!'],
      fridge: ['In the fridge.', 'The milk is in the fridge.'], bridge: ['On the bridge.', 'The car drives on the bridge.'],
      fair: ['At the fair.', 'We ride the big wheel at the fair!'], bear: ['A big bear.', 'The bear wants some honey!']
    }
  });

  /* Bonus pairs (short-vowel words that are easy to read), from Windy or Bouncy.
     Pictures for these come from assets/sticker-art.js. */
  T.packs.add({
    id: 'fb-bonus',
    type: 'minimal-pairs',
    title: 'Bonus F and B words',
    source: 'extra practice words, not from the homework sheet',
    sounds: [
      { label: 'F', kid: 'Windy F', mascot: 'windy', cue: 'Bunny teeth on your bottom lip, then blow like wind. Ffff!' },
      { label: 'B', kid: 'Bouncy B', mascot: 'bouncy', cue: 'Lips together, then pop! B, b, b!' }
    ],
    items: [
      ['fig', 'big'],
      ['fun', 'bun'],
      ['fed', 'bed'],
      ['fell', 'bell']
    ],
    mixups: {
      fig: "Big? That's a fig, not a giant!", big: 'Fig? The big dog turned into a fruit!',
      fun: 'Bun? The slide is made of bread now!', bun: 'Fun? The bun is going down the slide!',
      fed: 'Bed? The puppy is eating in bed!', bed: 'Fed? The teddy is eating his blanket!',
      fell: 'Bell? The blocks are ringing! Ding dong!', bell: 'Fell? Oh no, the bell fell down! Clang!'
    },
    phrases: {
      fig: ['A purple fig.', 'I ate a fig for lunch.'], big: ['A big dog.', 'The big dog licks my face!'],
      fun: ['So much fun!', 'The slide is so much fun!'], bun: ['A hot bun.', 'I want a bun with jam.'],
      fed: ['I fed the dog.', 'I fed the puppy his dinner.'], bed: ['Go to bed.', 'Teddy is in my bed!'],
      fell: ['It fell down.', 'The blocks fell on the floor!'], bell: ['Ring the bell.', 'The bell goes ding dong!']
    }
  });

  /* Read It: word chains. Dots split the sound tiles; each next word changes
     one tile, so Child L sees F turn into B. */
  T.packs.add({
    id: 'fb-read',
    type: 'read-chains',
    title: 'Read It word chains',
    source: 'short words with F and B, from Windy or Bouncy',
    items: [
      ['f.o.x', 'b.o.x'],
      ['f.a.t', 'b.a.t'],
      ['f.i.t', 'b.i.t'],
      ['f.i.n', 'b.i.n'],
      ['f.i.g', 'b.i.g'],
      ['f.u.n', 'b.u.n'],
      ['f.e.d', 'b.e.d'],
      ['f.e.ll', 'b.e.ll'],
      ['f.i.t', 'f.i.n', 'b.i.n'],
      ['b.i.g', 'b.i.n', 'f.i.n'],
      ['f.all', 'b.all'],
      ['f.ee.d']
    ]
  });
})(window.Toybox);
