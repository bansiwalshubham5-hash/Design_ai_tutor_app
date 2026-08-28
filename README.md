# Chalk — AI tutor

A tutor that talks while a sheet of paper fills in behind it. Ask a topic and it
writes and reads a lesson; interrupt and your question is written into the margin;
paste a video link and it reads the transcript instead of playing it.

## Running it

Open `Chalk - AI Tutor.dc.html`. That file is the screen — markup and view bindings
only. Everything it *does* lives in `app/`, loaded as plain scripts and reachable
under the `Chalk` namespace. Open `tests/run.html` to exercise the pure parts.

The microphone needs a real browser tab: an embedded preview frame denies
permission, and the app says so rather than pretending to listen.

## Layout

```
AI-TUTOR/
│
├── Chalk - AI Tutor.dc.html   # the screens (entry point — "starts the agent")
│
├── app/
│   ├── main.js                # boot: wires runtime, registers tools, keeps the log ring
│   │
│   ├── audio/
│   │   ├── microphone.js      # the only place that asks for the mic
│   │   ├── playback.js        # sends audio to the speaker (speak / cancel)
│   │   ├── vad.js             # is there speech; what the meter looks like
│   │   └── processing.js      # RMS, level, rolling history
│   │
│   ├── speech/
│   │   ├── stt.js             # speech → text (and swallows the end-after-error event)
│   │   └── tts.js             # text → speech: voice, rate, word boundaries
│   │
│   ├── agent/
│   │   ├── state.js           # what is remembered, and storage
│   │   ├── context.js         # the sheet as data: words said, where a question lands
│   │   ├── reasoning.js       # every model call and prompt
│   │   └── orchestrator.js    # flow decisions: what happens on the next tick
│   │
│   ├── tools/
│   │   ├── registry.js        # what the tutor is allowed to do, by name
│   │   ├── simulation.js      # the F = ma trolley (pure physics)
│   │   └── system.js          # device frames, safe areas, open-in-tab
│   │
│   └── runtime/
│       ├── events.js          # a small bus between components
│       ├── tasks.js           # every timer and animation frame, held by name
│       ├── cancellation.js    # interruption tokens
│       └── errors.js          # one code per failure + the sentence the learner reads
│
├── config/
│   ├── tutor.js               # every tunable number
│   └── lessons.js             # written lesson content and the video chapter list
│
├── tests/run.html             # assertions over the pure modules
├── logs/                      # where the event trail would be persisted
└── README.md
```

## Where to look when something is wrong

| Symptom | File |
| --- | --- |
| It says nothing, or the voice is wrong | `app/speech/tts.js`, `app/audio/playback.js` |
| It cannot hear me | `app/audio/microphone.js`, `app/speech/stt.js`, `app/runtime/errors.js` |
| The meter does not move | `app/audio/processing.js`, `app/audio/vad.js` |
| The sheet stalls mid-sentence | `app/agent/orchestrator.js`, `app/runtime/tasks.js` |
| A question lands in the wrong place | `app/agent/context.js` |
| The lesson reads badly, or an answer is off | `app/agent/reasoning.js` |
| The trolley moves wrongly | `app/tools/simulation.js`, `config/tutor.js` |
| It forgot me, or remembers too much | `app/agent/state.js` |
| Wrong spacing on Android | `app/tools/system.js` |
| A layout, colour or copy problem on screen | `Chalk - AI Tutor.dc.html` |

## Notes on the shape

Your tree was a Python service; this prototype runs in a browser, so the modules
are `.js` with the same names and the same responsibilities. There is no
`pyproject.toml` — nothing here is packaged or installed. If you want the Python
skeleton as well, for a real voice backend, say so and I will generate it against
this same layout.

Two photograph slots are empty placeholders — drop an image on them and it sticks.
