/* app/speech/tts.js — text to speech: voice choice, rate, and the word-boundary
   events that drive the highlight on the sheet. */
(function (root) {
  const NS = root.Chalk = root.Chalk || {};
  const PREFERRED = ['Samantha', 'Serena', 'Google UK English Female', 'Google US English', 'Microsoft Aria', 'Daniel'];
  NS.TTS = {
    available() { return NS.Playback.available(); },
    prime() {
      if (!NS.TTS.available()) return;
      window.speechSynthesis.getVoices();
    },
    voice() {
      const all = window.speechSynthesis.getVoices() || [];
      const en = all.filter(v => /^en(-|_|$)/i.test(v.lang || ''));
      for (let i = 0; i < PREFERRED.length; i++) {
        const hit = en.find(v => String(v.name || '').indexOf(PREFERRED[i]) === 0);
        if (hit) return hit;
      }
      return en[0] || all[0] || null;
    },
    rate(pace, tuning) {
      const t = (tuning || NS.Tuning).voice;
      return Math.min(t.max, Math.max(t.min, t.base + (pace - 95) * t.perPace));
    },
    msPerWord(pace, canSpeak, tuning) {
      const t = (tuning || NS.Tuning).voice;
      if (canSpeak) return Math.round(1000 / (t.wordsPerSec * NS.TTS.rate(pace, tuning)));
      return Math.max(28, 190 - pace);
    },
    say(text, opts) {
      const u = new SpeechSynthesisUtterance(NS.TTS.spoken(text));
      const v = NS.TTS.voice();
      if (v) { u.voice = v; u.lang = v.lang; }
      u.rate = opts.rate;
      u.onboundary = e => {
        if (e.name && e.name !== 'word') return;
        const upto = text.slice(0, e.charIndex).trim();
        opts.onWord(upto ? upto.split(/\s+/).length : 0);
      };
      u.onend = opts.onEnd;
      u.onerror = opts.onError;
      NS.Playback.speak(u);
      return u;
    },
    spoken(text) { return String(text).replace('←', ' becomes ').replace('∇L', 'grad L'); },
  };
})(window);
