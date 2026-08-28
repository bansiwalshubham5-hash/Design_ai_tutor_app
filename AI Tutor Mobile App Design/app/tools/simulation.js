/* app/tools/simulation.js — the F = ma trolley. Pure physics; the sheet only draws it. */
(function (root) {
  const NS = root.Chalk = root.Chalk || {};
  NS.Simulation = {
    create() { return { F: 6, M: 2, x: 0, v: 0, fric: false, run: false }; },
    friction(sim, tuning) {
      const t = (tuning || NS.Tuning).sim;
      return t.mu * sim.M * t.g;
    },
    accel(sim, tuning) {
      if (!sim.fric) return sim.F / sim.M;
      const f = NS.Simulation.friction(sim, tuning);
      return sim.F > f ? (sim.F - f) / sim.M : 0;
    },
    step(sim, dt, tuning) {
      const t = (tuning || NS.Tuning).sim;
      const f = NS.Simulation.friction(sim, tuning);
      let a = sim.F / sim.M;
      if (sim.fric) a = sim.F > f ? (sim.F - f) / sim.M : (sim.v > 0 ? -f / sim.M : 0);
      let v = Math.max(0, sim.v + a * Math.min(t.maxDt, dt));
      let x = sim.x + v * Math.min(t.maxDt, dt);
      let run = true;
      if (x >= t.maxM) { x = t.maxM; v = 0; run = false; }
      return Object.assign({}, sim, { x, v, run });
    },
    px(x, tuning) {
      const t = (tuning || NS.Tuning).sim;
      return Math.round(t.originPx + x * t.pxPerM);
    },
    caption(sim, tuning) {
      const a = NS.Simulation.accel(sim, tuning);
      if (sim.fric) {
        return a <= 0
          ? 'Not enough push to break friction — it sits there, and F = ma still holds: a is zero.'
          : 'Friction takes ' + NS.Simulation.friction(sim, tuning).toFixed(1) + ' N off the top before anything reaches the trolley.';
      }
      if (a >= 5) return 'A big push on a light trolley — it runs away from you.';
      if (a <= 1.2) return 'Barely any pickup: too much mass for that push.';
      return 'Halve the push, or double the mass, and the pickup halves.';
    },
  };
})(window);
