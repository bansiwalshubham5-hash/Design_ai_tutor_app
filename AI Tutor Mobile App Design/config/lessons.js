/* config/lessons.js — written lesson content and the video's chapter list. Data only. */
(function (root) {
  const NS = root.Chalk = root.Chalk || {};
  NS.Lessons = {
    force: {
      title: 'Force', meta: 'Class 9 · Laws of motion',
      blocks: [
        { k: 'h1', t: 'Force' },
        { k: 'p', t: 'Put your palm on a book lying still on the table and push. The book moves. That much you already knew — the useful part is what changed at the moment you pushed.' },
        { k: 'h2', t: 'The rule, arriving late' },
        { k: 'p', t: 'A force is any push or pull that changes how something moves. Not what keeps it moving. What changes the moving.' },
        { k: 'formula', t: 'F = m a', cap: 'force = mass × acceleration' },
        { k: 'fig', cap: 'One push, one direction, and a speed that keeps climbing.' },
        { k: 'sim' },
        { k: 'p', t: 'Two kilograms, six newtons, and the trolley gains three metres per second every second. Double the push and the gain doubles. Double the mass and it halves. Nothing else in the sentence matters.' },
        { k: 'h2', t: 'Where it hides' },
        { k: 'p', t: 'Friction is a force. Gravity is a force. The seatbelt that holds you when the bus brakes is a force. Nothing starts moving, stops moving or turns without one, which is why the chapter is really about spotting them.' },
        { k: 'plate', slot: 'force-lab', hint: 'Drop a photo of a trolley or a lab bench', cap: 'The same experiment, done with hands — the numbers above came from a bench like this.' },
      ],
      asks: [
        { q: 'But then why does the book stop moving on its own?', a: 'Because a second force is already there. Friction between the cover and the table pushes backwards the whole time you push forwards. Take your hand away and friction is the only one left, so the book loses speed until it has none.' },
        { q: 'Is weight the same thing as mass?', a: 'No. Mass is how much of the thing there is, and it does not change. Weight is the force gravity applies to that mass, so it changes with where you stand. Same you, one sixth the weight on the Moon.' },
      ],
      quiz: {
        q: 'You push two trolleys with the same force. One is empty, one is loaded. Which speeds up faster?',
        opts: ['The empty one', 'The loaded one', 'Both the same — the force is the same'],
        correct: 0,
        good: 'Yes. Same F, bigger m, smaller a. The empty trolley has less to move.',
        bad: 'Not quite — go back to F = ma and hold F still. If m goes up, a has to come down, so the loaded one gains speed more slowly.',
      },
      threads: ['What happens when two forces are exactly equal?', 'Where does the third law fit into this?'],
    },
    dl: {
      title: 'Deep learning', meta: 'Foundations · How training works',
      blocks: [
        { k: 'h1', t: 'Deep learning' },
        { k: 'p', t: 'Start with a network that is confidently wrong. Show it a photograph, let it guess, and measure how wrong the guess was. Then nudge every number inside it slightly in the direction that would have made the guess less wrong. Do that a few million times.' },
        { k: 'h2', t: 'The correction' },
        { k: 'formula', t: 'w ← w − η ∇L', cap: 'each weight steps down the error slope' },
        { k: 'p', t: 'The gradient says which way is uphill in error; the minus sign turns that into a step downhill. Eta is how big a step you dare take. Too small and training crawls, too large and it staggers past the bottom.' },
        { k: 'h2', t: 'Why deep' },
        { k: 'p', t: 'One layer can only draw a straight line through the data. Stack layers and each one works on what the previous one noticed, so edges become textures, textures become parts, and parts become a face. Nobody wrote those stages down. They fell out of the corrections.' },
      ],
      asks: [
        { q: 'How does it know which way is downhill?', a: 'Calculus, run backwards. Each layer can report how much a small change in its own numbers would change the final error, and it passes that message back to the layer before it. That backward pass is all backpropagation is.' },
        { q: 'What stops it from just memorising the training set?', a: 'Nothing, unless you arrange it. That is what a held-out set is for: if it keeps improving on data it trained on while getting worse on data it has never seen, it has started memorising rather than learning.' },
      ],
      quiz: {
        q: 'Training error keeps falling but validation error has started to rise. What is happening?',
        opts: ['The learning rate is too small', 'The model is overfitting', 'The gradient has vanished'],
        correct: 1,
        good: 'Right. It is now learning the training set rather than the pattern behind it.',
        bad: 'Look at the gap instead of either curve alone: better on seen data, worse on unseen data is the signature of overfitting.',
      },
      threads: ['Show me what one neuron actually computes.', 'Why do bigger models need less feature engineering?'],
    },
  };

  NS.Video = {
    title: 'Newton\u2019s laws, explained in 14 minutes',
    meta: '14:02 · transcript read · five things it teaches',
    steps: ['Fetching the transcript', 'Reading 14:02 of it', 'Finding what it teaches', 'Laying out the pieces'],
    chapters: [
      { time: '0:00', title: 'What a force actually is', note: 'Push, pull, and the word “change”' },
      { time: '2:40', title: 'First law, without the jargon', note: 'Why a moving thing keeps moving' },
      { time: '5:18', title: 'F = ma, worked twice', note: 'Trolley example, then a lift' },
      { time: '9:04', title: 'Action and reaction', note: 'The pair that is always equal' },
      { time: '11:47', title: 'Three exam-shaped questions', note: 'He skips the third — I will not' },
    ],
  };
})(window);
