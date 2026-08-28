/* app/runtime/errors.js — one code per failure, and the sentence the learner reads.
   Nothing else in the app writes failure copy. */
(function (root) {
  const NS = root.Chalk = root.Chalk || {};
  const COPY = {
    denied: 'The preview window blocks microphone access. Open this in its own browser tab and allow the mic — then holding the button will hear you properly.',
    nodevice: 'No microphone was found on this device. Type the question instead and nothing else changes.',
    nospeech: 'I did not catch any sound. Hold the button, speak, then release — or type it.',
    network: 'Speech recognition could not reach the network. Type the question and I will carry on.',
    unsupported: 'This browser has no speech recognition. Chrome or Edge can hear you — or type the question and I will answer it the same way.',
    model: 'Nothing came back from the model. Try again, or open one of the sheets already written.',
  };
  NS.Errors = {
    COPY,
    message(code) { return COPY[code] || COPY.unsupported; },
    fromRecognition(err) {
      if (err === 'not-allowed' || err === 'service-not-allowed') return 'denied';
      if (err === 'no-speech') return 'nospeech';
      if (err === 'network') return 'network';
      return 'unsupported';
    },
    fromMedia(e) {
      const name = e && e.name;
      if (name === 'NotFoundError' || name === 'OverconstrainedError') return 'nodevice';
      if (name === 'NotAllowedError' || name === 'SecurityError') return 'denied';
      return 'unsupported';
    },
  };
})(window);
