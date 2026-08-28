/* app/audio/microphone.js — the only place that asks for the microphone. */
(function (root) {
  const NS = root.Chalk = root.Chalk || {};
  NS.Microphone = {
    supported() { return !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia); },
    async permission() {
      try { return (await navigator.permissions.query({ name: 'microphone' })).state; } catch (e) { return 'unknown'; }
    },
    async open() {
      if (!NS.Microphone.supported()) throw Object.assign(new Error('no media devices'), { name: 'NotSupportedError' });
      return navigator.mediaDevices.getUserMedia({ audio: true });
    },
    meter(stream) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      const ctx = new AC();
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 512;
      ctx.createMediaStreamSource(stream).connect(analyser);
      const buf = new Uint8Array(analyser.fftSize);
      return {
        read() { analyser.getByteTimeDomainData(buf); return buf; },
        close() { try { ctx.close(); } catch (e) {} },
      };
    },
    stop(stream) { if (stream) stream.getTracks().forEach(t => t.stop()); },
  };
})(window);
