/* app/runtime/cancellation.js — interruption. Anything async carries a token;
   when the learner interrupts, the token moves and stale callbacks fall on the floor. */
(function (root) {
  const NS = root.Chalk = root.Chalk || {};
  function Cancellation() { this.n = 0; }
  Cancellation.prototype.token = function () { return this.n; };
  Cancellation.prototype.cancel = function () { this.n += 1; return this.n; };
  Cancellation.prototype.valid = function (t) { return t === this.n; };
  NS.Cancel = { Cancellation };
})(window);
