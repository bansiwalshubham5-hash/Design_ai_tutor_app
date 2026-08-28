/* app/speech/stt.js — speech to text. Wraps the browser recogniser and, importantly,
   swallows the `end` event that always follows `error` so a failure is reported once. */
(function (root) {
  const NS = root.Chalk = root.Chalk || {};
  NS.STT = {
    supported() { return !!(window.SpeechRecognition || window.webkitSpeechRecognition); },
    lang() { return (navigator.language && /^en/i.test(navigator.language)) ? navigator.language : 'en-US'; },
    start(opts) {
      const R = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!R) return null;
      let rec;
      try { rec = new R(); } catch (e) { return null; }
      let failed = false;
      let final = '';
      rec.lang = NS.STT.lang();
      rec.interimResults = true;
      rec.continuous = true;
      rec.onresult = e => {
        let fin = '', tmp = '';
        for (let i = 0; i < e.results.length; i++) {
          const t = e.results[i][0].transcript;
          if (e.results[i].isFinal) fin += t; else tmp += t;
        }
        final = fin;
        opts.onHeard((fin + ' ' + tmp).trim(), fin.trim());
      };
      rec.onerror = ev => {
        failed = true;
        rec.onend = null;
        opts.onError(NS.Errors.fromRecognition(ev && ev.error), final.trim());
      };
      rec.onend = () => { if (!failed) opts.onDone(final.trim()); };
      try { rec.start(); } catch (e) { return null; }
      return {
        stop() { try { rec.stop(); } catch (e) {} },
        abort() { try { rec.abort(); } catch (e) {} },
      };
    },
  };
})(window);
