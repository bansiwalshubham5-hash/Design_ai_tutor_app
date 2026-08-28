/* config/tutor.js — every tunable number in one place. Data only, no behaviour. */
(function (root) {
  const NS = root.Chalk = root.Chalk || {};
  NS.Tuning = {
    sim: { mu: 0.28, g: 9.8, pxPerM: 22.6, originPx: 12, maxM: 10.4, maxDt: 0.04 },
    voice: { base: 0.82, perPace: 1 / 200, min: 0.6, max: 1.35, wordsPerSec: 2.9 },
    reveal: { figHold: 2800, simHold: 6200, plateHold: 2200, noteHold: 1500 },
    vad: { gain: 3.4, bars: 9, speakingAt: 0.06, barMin: 2, barMax: 16 },
    memory: { key: 'chalk.v1', maxSheets: 24 },
    model: { lessonTokens: 1400, answerTokens: 260, minBlocks: 3 },
  };
})(window);
