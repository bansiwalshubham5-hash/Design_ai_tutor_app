/* app/agent/orchestrator.js — the flow decisions, kept pure so they can be tested:
   given where the sheet is, what happens on the next tick. */
(function (root) {
  const NS = root.Chalk = root.Chalk || {};
  NS.Orchestrator = {
    // What the word timer should do next.
    tick(blocks, bi, wi, canSpeak) {
      const b = blocks[bi];
      if (!b) return { action: 'stop' };
      if (NS.Context.silent(b)) return canSpeak ? { action: 'hold' } : NS.Orchestrator.dwell(blocks, bi, wi);
      const n = NS.Context.words(b).length;
      if (wi + 1 < n) return { action: 'word', wi: wi + 1 };
      if (canSpeak) return { action: 'hold' };
      return bi + 1 >= blocks.length ? { action: 'finish' } : { action: 'block', bi: bi + 1 };
    },
    dwell(blocks, bi, wi) {
      const steps = blocks[bi] && blocks[bi].k === 'fig' ? 26 : 8;
      if (wi + 1 >= steps) return bi + 1 >= blocks.length ? { action: 'finish' } : { action: 'block', bi: bi + 1 };
      return { action: 'word', wi: wi + 1 };
    },
    // Whether this block is read aloud, and how long it is held if not.
    speech(block, tuning) {
      if (NS.Context.silent(block) || !String(block.t || '').trim()) {
        return { speak: false, hold: NS.Context.hold(block, tuning) };
      }
      return { speak: true, text: String(block.t) };
    },
    // A tap on the mic is a lock; a press-and-hold is talk-while-held.
    press(heldMs) { return heldMs < 380 ? 'lock' : 'release'; },
  };
})(window);
