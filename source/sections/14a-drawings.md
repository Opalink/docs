# Explainer drawings
> Eight ways to show a system in one look.

{{sits}}

**Layers.** What rests on what.

{{loop}}

**Loop.** Steps around one idea.

{{flow}}

**Flow.** Many inputs, one agent, and a person at the end.

{{marked}}

**Marked-up document.** Each finding runs back to the words it came from. The contract is made up.

{{brain}}

**Company brain.** Each point stands for a document, and each line for a link between two of them.

{{stream}}

**Stream.** A process running past, with the gains falling out of it.

## Which one to use
| Drawing | Use it when | Do not use it when |
|---|---|---|
| Layers | Things sit on top of each other | The order does not matter |
| Loop | Steps repeat around one idea | There is a clear end |
| Swap | Something changes from before to after | The two sides are equal |
| Strip | Parts follow each other in order | There are more than five |
| Flow | Many kinds of work go into one agent | Each input takes its own path |
| Marked-up document | The answer has to point at its source | There is no real page to show |
| Company brain | The point is how much is joined up | The reader has to follow one link |
| Stream | You show where a process can save time or money | You need the exact steps |

Swap is on the [Voice](#voice) page and Strip is on the [Website](#web) page.

These drawings show an idea. To show the exact steps, and what happens when something goes wrong, use a [Workflow](#workflows).

## Rules
[P] One idea per drawing, with three to five parts. More than that needs two drawings. Flow can take up to eight inputs, because they read as one group.
[P] Depth has to mean something. Use layers only when one thing really rests on another.
[P] Show links through position, light or strands. No arrows, boxes or plain connecting lines. [Workflows](#workflows) are the one exception.
[P] Strands are bundles of fine purple lines. They fade out at the loose end, and they always lead to something with a name.
[P] One dark part holds the eye. In Flow it is the agent, and it sits where the strands meet.
[P] One part is lit with the gradient. The others are glass or white.
[P] Labels are real text beside the drawing, never tilted with it.
[P] It has to make sense standing still, for print, slides and people who ask for less motion.
[P] Colours come from the gradient family only.

## Use the code
Put these in the page after the [Setup](#setup) step. The drawings use the classes `layers`, `loop`, `swap`, `strip`, `flow`, `marked`, `brain` and `stream`.

```sh Terminal
curl -fsSL --create-dirs "https://docs.opalink.ai/{figures.css,figures.js}" -o "opalink/#1"
```
