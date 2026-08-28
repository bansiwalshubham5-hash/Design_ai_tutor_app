/* app/main.js — starts the agent: wires the runtime, registers the tools, keeps a log ring.
   The page (Chalk - AI Tutor.dc.html) calls Chalk.boot() once and talks to what it returns. */
(function (root) {
  const NS = root.Chalk = root.Chalk || {};

  NS.boot = function (host) {
    const bus = new NS.Events.Bus();
    const tasks = new NS.Tasks.Tasks();
    const cancel = new NS.Cancel.Cancellation();
    const registry = new NS.Registry.Registry();
    const log = [];

    bus.on('*', e => {
      log.unshift({ at: new Date().toISOString(), name: e.name, payload: e.payload });
      if (log.length > 40) log.pop();
    });

    registry
      .add('simulation.push', 'start or pause the trolley', () => host.simToggle())
      .add('simulation.reset', 'put the trolley back at zero', () => host.simReset())
      .add('simulation.friction', 'turn friction on or off', () => host.simFriction())
      .add('lesson.open', 'open a written or generated sheet', input => host.openTopic(input.query, input.context, input.meta))
      .add('lesson.interrupt', 'answer a question mid-lesson', input => host.ask(input.question))
      .add('system.openInTab', 'reopen the page where the mic is allowed', () => NS.System.openInTab());

    NS.TTS.prime();

    return { bus, tasks, cancel, registry, log };
  };
})(window);
