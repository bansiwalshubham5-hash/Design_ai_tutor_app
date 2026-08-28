/* app/agent/state.js — what the tutor remembers, and where it is kept.
   Only this file touches storage. */
(function (root) {
  const NS = root.Chalk = root.Chalk || {};
  const FIELDS = ['style', 'tone', 'pace', 'sound', 'asked'];
  NS.Profile = {
    blank() { return { style: 'example', tone: 'Warm', pace: 95, sound: true, asked: 0, done: [], gen: {} }; },
    load(key) {
      try {
        const raw = localStorage.getItem(key || NS.Tuning.memory.key);
        if (!raw) return null;
        const p = JSON.parse(raw);
        const out = {};
        FIELDS.forEach(f => { if (p[f] !== undefined) out[f] = p[f]; });
        out.done = Array.isArray(p.done) ? p.done.slice(0, NS.Tuning.memory.maxSheets) : [];
        out.gen = p.gen && typeof p.gen === 'object' ? p.gen : {};
        return out;
      } catch (e) { return null; }
    },
    save(state, gen, key) {
      try {
        const body = { done: (state.done || []).slice(0, NS.Tuning.memory.maxSheets), gen: gen || {} };
        FIELDS.forEach(f => { body[f] = state[f]; });
        localStorage.setItem(key || NS.Tuning.memory.key, JSON.stringify(body));
        return true;
      } catch (e) { return false; }
    },
    remember(done, entry, max) {
      return [entry].concat((done || []).filter(d => d.title !== entry.title)).slice(0, max || NS.Tuning.memory.maxSheets);
    },
    line(done, asked) {
      if (!done.length) return 'Nothing yet. I start noticing after the first sheet.';
      return done.length + (done.length === 1 ? ' sheet' : ' sheets') + ' so far, and ' + asked +
        (asked === 1 ? ' question' : ' questions') + ' asked mid-lesson. I lean on both when I write the next one. It never leaves your phone.';
    },
    greeting(done, style, forgot) {
      if (forgot || !done.length) return 'What should we look at today?';
      if (style === 'exam') return 'Which question shall we take apart?';
      return 'Back to it — what are we opening?';
    },
  };
})(window);
