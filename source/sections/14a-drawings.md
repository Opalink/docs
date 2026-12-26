# Explainer drawings
> Four ways to show a system in one look.

{{sits}}

{{loop}}

## Which one to use
| Drawing | Use it when | Do not use it when |
|---|---|---|
| Layers | Things sit on top of each other | The order does not matter |
| Loop | Steps repeat around one idea | There is a clear end |
| Swap | Something changes from before to after | The two sides are equal |
| Strip | Parts follow each other in order | There are more than five |

Swap is on the [Voice](#voice) page and Strip is on the [Website](#web) page.

## Rules
[P] One idea per drawing, with three to five parts. More than that needs two drawings.
[P] Depth has to mean something. Use layers only when one thing really rests on another.
[P] Show links through position and light. No arrows, boxes or connecting lines.
[P] One part is lit with the gradient. The others are glass or white.
[P] Labels are real text beside the drawing, never tilted with it.
[P] It has to make sense standing still, for print, slides and people who ask for less motion.
[P] Colours come from the gradient family only.

## Use the code
Put these in the page after the [Setup](#setup) step. The drawings use the classes `layers`, `loop`, `swap` and `strip`.

```sh Terminal
curl -fsSL --create-dirs "https://docs.opalink.ai/{figures.css,figures.js}" -o "opalink/#1"
```
