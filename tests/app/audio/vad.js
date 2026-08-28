/* app/audio/vad.js — is there speech, and what should the meter look like. */
(function (root) {
  const NS = root.Chalk = root.Chalk || {};
  NS.VAD = {
    speaking(level, at) { return level >= (at === undefined ? NS.Tuning.vad.speakingAt : at); },
    bars(history, tuning) {
      const t = (tuning || NS.Tuning).vad;
      return (history || []).map(v => ({ h: Math.max(t.barMin, Math.round(t.barMin + v * (t.barMax - t.barMin))) + 'px' }));
    },
    ring(level) { return { scale: 1 + level * 0.42, opacity: 0.35 + level * 0.65 }; },
  };
})(window);
