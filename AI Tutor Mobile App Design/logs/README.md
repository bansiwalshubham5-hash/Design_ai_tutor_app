# logs/

Nothing is written to disk from a browser prototype. `Chalk.boot()` keeps the last
forty events in memory (`agent.log`) — lesson starts, interruptions, model calls,
microphone failures — and this folder is where that trail would be persisted once
the agent runs outside the page.

To read the trail while the prototype is open, evaluate `Chalk.__agent.log` in the console.
