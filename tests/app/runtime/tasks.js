/* app/runtime/tasks.js — every timer and animation frame held by NAME.
   Two bugs in this prototype were orphaned timers; a named registry makes them visible. */
(function (root) {
  const NS = root.Chalk = root.Chalk || {};
  function Tasks() { this.slots = {}; }
  Tasks.prototype.clear = function (name) {
    const s = this.slots[name];
    if (!s) return;
    if (s.kind === 'interval') clearInterval(s.id);
    else if (s.kind === 'timeout') clearTimeout(s.id);
    else cancelAnimationFrame(s.id);
    delete this.slots[name];
  };
  Tasks.prototype.interval = function (name, fn, ms) {
    this.clear(name);
    this.slots[name] = { kind: 'interval', id: setInterval(fn, ms) };
  };
  Tasks.prototype.timeout = function (name, fn, ms) {
    this.clear(name);
    this.slots[name] = { kind: 'timeout', id: setTimeout(() => { delete this.slots[name]; fn(); }, ms) };
  };
  Tasks.prototype.frame = function (name, fn) {
    this.clear(name);
    this.slots[name] = { kind: 'frame', id: requestAnimationFrame(t => { delete this.slots[name]; fn(t); }) };
  };
  Tasks.prototype.has = function (name) { return !!this.slots[name]; };
  Tasks.prototype.clearAll = function () { Object.keys(this.slots).forEach(n => this.clear(n)); };
  Tasks.prototype.running = function () { return Object.keys(this.slots); };
  NS.Tasks = { Tasks };
})(window);
