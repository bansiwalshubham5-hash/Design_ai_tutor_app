/* app/audio/playback.js — sending audio to the speaker. Owns cancel/pause of the voice. */
(function (root) {
  const NS = root.Chalk = root.Chalk || {};
  NS.Playback = {
    available() { return !!(typeof window !== 'undefined' && window.speechSynthesis); },
    speak(utterance) { if (NS.Playback.available()) window.speechSynthesis.speak(utterance); },
    cancel() { if (NS.Playback.available()) { try { window.speechSynthesis.cancel(); } catch (e) {} } },
    speaking() { return NS.Playback.available() && window.speechSynthesis.speaking; },
  };
})(window);
