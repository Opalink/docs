# Gradients
> Light moving through purple, with fine grain. This is the signature of the brand.

The gradient is drawn by code, live, at the full resolution of the screen. Pictures are exports of the same code. Load `opalink-gradient.js` and place `<canvas data-opalink="night"></canvas>` in any box.

{{gradients}}

## Rules
[D] Draw gradients with code, so they stay smooth and sharp at any size.
[D] The grain is small, slightly visible, and high definition.
[D] The grain moves gently, so the surface feels alive. The pattern itself stays the same.
[D] A thin strip of split light, the RGB line, runs through Night. Keep it to the right. Do not change it.
[D] Night falls from white through purple to near black, and most of it is dark.
[D] On the first screen, mostly white. The colour rises from the bottom edge and a little at the sides.
[D] The gradient behind the three cards is the signature one. Use it when one gradient has to stand for the brand.
[D] A little movement when still, a gentle bend while scrolling, then it settles. Never exaggerate.
[D] The gradient responds to the mouse.

## Bloom, for words only
[D] Bloom is the only gradient used inside text. It has no black side.
[D] It rolls slowly, like a wave.
[D] The strip of light never appears on words.

## Values
| Stop | Colour |
|---|---|
| 1 Mist | `#E0DBE2` |
| 2 Haze | `#A79BB0` |
| 3 Violet | `#5B3F74` |
| 4 Plum | `#2B1238` |
| 5 Dusk | `#55405F` |
| 6 Glow | `#CFC3D4` |

Bloom runs from `#9C85D2` and `#8B71CC`, through a crest of `#B07AC8`, down to `#6A4DB5` and `#503091`.

When a tool cannot run the code, use an exported picture. When it cannot use a picture either, use this flat version and add fine noise at about 6%.

```css CSS
background: linear-gradient(#fff, #e0dbe2 8%, #9484d0 17%, #241a2a 34%, #110817 60%, #0b050f);
```
