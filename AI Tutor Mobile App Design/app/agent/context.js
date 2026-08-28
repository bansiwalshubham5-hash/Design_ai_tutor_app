/* app/agent/context.js — the sheet as data: which words have been said, and where
   an interruption gets written in. */
(function (root) {
  const NS = root.Chalk = root.Chalk || {};
  const SILENT = ['fig', 'sim', 'plate', 'note'];
  NS.Context = {
    silent(block) { return !block || SILENT.indexOf(block.k) >= 0; },
    words(block) { return String((block && block.t) || '').split(' '); },
    hold(block, tuning) {
      const t = (tuning || NS.Tuning).reveal;
      if (!block) return t.noteHold;
      if (block.k === 'sim') return t.simHold;
      if (block.k === 'fig') return t.figHold;
      if (block.k === 'plate') return t.plateHold;
      return t.noteHold;
    },
    view(blocks, bi, wi, opts) {
      const highlight = !opts || opts.highlight !== false;
      const ink = !opts || opts.ink !== false;
      return blocks.map((b, i) => {
        const past = i < bi, now = i === bi;
        const words = NS.Context.words(b);
        let head = '', tail = '';
        if (past) head = b.t || '';
        else if (now) {
          head = words.slice(0, wi).join(' ');
          if (wi < words.length) tail = (head ? ' ' : '') + words[wi];
          if (!highlight) { head = head + tail; tail = ''; }
        }
        return {
          show: (past || now) ? 'block' : 'none',
          isH1: b.k === 'h1', isH2: b.k === 'h2', isP: b.k === 'p',
          isFormula: b.k === 'formula', isNote: b.k === 'note',
          isFig: b.k === 'fig' && ink, isSim: b.k === 'sim', isPlate: b.k === 'plate',
          slot: b.slot, hint: b.hint, head, tail, t: b.t, cap: b.cap,
        };
      });
    },
    withNote(blocks, at, question) {
      const out = blocks.slice();
      out.splice(Math.min(at, out.length), 0, { k: 'note', t: question, cap: 'You asked' });
      return out;
    },
    withAnswer(blocks, at, text) {
      const out = blocks.slice();
      out.splice(Math.min(at, out.length), 0, { k: 'p', t: text });
      return out;
    },
    entry(state, lesson) {
      return {
        title: state.titleOverride || lesson.title,
        meta: state.metaOverride || lesson.meta,
        src: /From a video/.test(state.metaOverride || '') ? 'Video' : 'Spoken',
        topic: state.topic,
      };
    },
  };
})(window);
