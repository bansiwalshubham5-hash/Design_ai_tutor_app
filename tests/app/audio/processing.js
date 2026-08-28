/* app/audio/processing.js — audio maths only. No devices, no DOM, fully testable. */
(function (root) {
  const NS = root.Chalk = root.Chalk || {};
  NS.Processing = {
    rms(buf) {
      let sum = 0;
      for (let i = 0; i < buf.length; i++) { const v = (buf[i] - 128) / 128; sum += v * v; }
      return Math.sqrt(sum / buf.length);
    },
    level(buf, gain) { return Math.min(1, NS.Processing.rms(buf) * (gain || 1)); },
    history(n) {
      const a = new Array(n).fill(0);
      return { values: () => a.slice(), push(v) { a.push(v); a.shift(); return a[a.length - 1]; } };
    },
  };
})(window);
