/* app/agent/reasoning.js — every call to the model, and every prompt, lives here.
   If a lesson reads badly or an answer is off, the fault is in this file. */
(function (root) {
  const NS = root.Chalk = root.Chalk || {};
  const SHAPE = '{"title":"short title","meta":"short subtitle, e.g. Class 9 · Motion","blocks":[{"k":"p","t":"..."},{"k":"h2","t":"..."},{"k":"formula","t":"E = mc²","cap":"what it reads as"}],"quiz":{"q":"one question","opts":["a","b","c"],"correct":0,"good":"one sentence","bad":"one sentence pointing back"},"threads":["a follow-up in the learner\'s voice","another"]}';

  function ready() { return !!(typeof window !== 'undefined' && window.claude && window.claude.complete); }
  function clean(s) { return String(s || '').replace(/[*#`]/g, '').trim(); }

  NS.Reasoning = {
    ready,
    matchTopic(q) {
      const t = String(q || '').toLowerCase();
      if (/force|newton|motion|inertia|momentum|friction/.test(t)) return 'force';
      if (/deep learning|neural|machine learning|gradient|backprop|overfit/.test(t)) return 'dl';
      return '';
    },
    tokens(s) { return String(s || '').toLowerCase().replace(/[^a-z0-9 ]/g, '').split(/\s+/).filter(w => w.length > 3); },
    similar(a, b) {
      const x = NS.Reasoning.tokens(a), y = NS.Reasoning.tokens(b);
      if (!x.length || !y.length) return false;
      const hits = x.filter(w => y.indexOf(w) >= 0).length;
      return hits / Math.min(x.length, y.length) >= 0.55;
    },
    opening(style) {
      if (style === 'rule') return 'Open with the precise definition, then illustrate it.';
      if (style === 'exam') return 'Shape it around what gets asked in exams.';
      return 'Open with a concrete everyday object the learner can picture, and let the rule arrive after it.';
    },
    async answer(question, lesson, tokens) {
      const known = (lesson.asks || []).find(a => NS.Reasoning.similar(a.q, question));
      if (known) return known.a;
      if (!ready()) return null;
      try {
        const out = await window.claude.complete({
          system: 'You are a patient tutor mid-lesson on ' + lesson.title + ' (' + lesson.meta + '), writing your answer onto a sheet of paper. Reply in two to four short sentences of plain prose. No markdown, no lists, no headings, no greeting, no restating the question. Use one concrete everyday example if it helps. If the question is off-topic, answer it briefly and steer back.',
          messages: [{ role: 'user', content: question }],
          max_tokens: tokens || NS.Tuning.model.answerTokens,
        });
        return clean(out) || null;
      } catch (e) { return null; }
    },
    async writeLesson(query, context, profile) {
      if (!ready()) return null;
      let out = '';
      try {
        out = await window.claude.complete({
          system: 'You write short spoken lessons that a tutor reads aloud while they appear on a sheet of paper. ' +
            NS.Reasoning.opening(profile.style) +
            ' Six to nine blocks. Every "p" is two to four sentences of plain prose, no markdown, no lists, no bullet characters, no headings inside the prose. Use "h2" for two or three short section labels of two to four words. Use at most one "formula". ' +
            (profile.asked > 3 ? 'This learner interrupts often with "why" questions, so leave the obvious question hanging for them to ask rather than answering everything. ' : '') +
            'Reply with JSON only, exactly this shape: ' + SHAPE,
          messages: [{ role: 'user', content: context ? query + '\n\nContext: ' + context : query }],
          max_tokens: NS.Tuning.model.lessonTokens,
        });
      } catch (e) { return null; }
      return NS.Reasoning.parseLesson(out, query);
    },
    parseLesson(raw, query) {
      try {
        const s = String(raw || '');
        const j = JSON.parse(s.slice(s.indexOf('{'), s.lastIndexOf('}') + 1));
        const ok = ['p', 'h2', 'formula', 'note'];
        const blocks = (j.blocks || [])
          .filter(b => b && ok.indexOf(b.k) >= 0 && String(b.t || '').trim())
          .map(b => ({ k: b.k, t: clean(b.t), cap: b.cap ? String(b.cap) : undefined }));
        if (blocks.length < NS.Tuning.model.minBlocks) return null;
        const title = String(j.title || query).slice(0, 44);
        const quiz = j.quiz && j.quiz.q && Array.isArray(j.quiz.opts) && j.quiz.opts.length > 1 ? {
          q: String(j.quiz.q), opts: j.quiz.opts.map(String).slice(0, 4),
          correct: Math.max(0, Math.min(3, Number(j.quiz.correct) || 0)),
          good: String(j.quiz.good || 'That is it.'),
          bad: String(j.quiz.bad || 'Not quite — read the middle section again.'),
        } : null;
        return {
          title, meta: String(j.meta || 'Written for you').slice(0, 44),
          blocks: [{ k: 'h1', t: title }].concat(blocks),
          asks: [], quiz, threads: (j.threads || []).map(String).slice(0, 3),
        };
      } catch (e) { return null; }
    },
  };
})(window);
