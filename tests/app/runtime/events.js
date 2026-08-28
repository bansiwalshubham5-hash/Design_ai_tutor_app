/* app/runtime/events.js — one tiny emitter, so components talk without importing each other. */
(function (root) {
  const NS = root.Chalk = root.Chalk || {};
  function Bus() { this.map = {}; }
  Bus.prototype.on = function (name, fn) {
    (this.map[name] = this.map[name] || []).push(fn);
    return () => { this.map[name] = (this.map[name] || []).filter(f => f !== fn); };
  };
  Bus.prototype.emit = function (name, payload) {
    (this.map[name] || []).forEach(fn => { try { fn(payload); } catch (e) {} });
    (this.map['*'] || []).forEach(fn => { try { fn({ name, payload }); } catch (e) {} });
  };
  NS.Events = { Bus };
})(window);
