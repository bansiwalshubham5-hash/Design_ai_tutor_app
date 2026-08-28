/* app/tools/registry.js — what the tutor is allowed to do, by name.
   The sheet's controls call these; nothing calls a tool directly. */
(function (root) {
  const NS = root.Chalk = root.Chalk || {};
  function Registry() { this.tools = {}; }
  Registry.prototype.add = function (name, describe, run) { this.tools[name] = { name, describe, run }; return this; };
  Registry.prototype.has = function (name) { return !!this.tools[name]; };
  Registry.prototype.run = function (name, input) {
    const t = this.tools[name];
    if (!t) throw new Error('unknown tool: ' + name);
    return t.run(input);
  };
  Registry.prototype.list = function () { return Object.keys(this.tools).map(k => ({ name: k, describe: this.tools[k].describe })); };
  NS.Registry = { Registry };
})(window);
