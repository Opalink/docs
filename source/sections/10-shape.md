# Shape and edges
> Corners like an Apple device. Edges you feel more than see.

{{corners}}

## Corners
[D] Every rounded corner is a continuous curve. The bend eases in and out, with no point where the straight edge suddenly turns.
[B] Cards: 20 px on desktop, 24 px on phones, drawn as a superellipse. In CSS that is `corner-shape: superellipse(1.7)` with the radius multiplied by 1.528.
[B] Buttons: full pill, with the same eased curve at the ends.
[D] Icon backgrounds use the Apple app icon shape, never a circle. The icon sits exactly in the centre.
[D] Nested corners line up: outer radius equals inner radius plus padding.
[D] The same element has the same radius everywhere.

{{cards}}

## Card edges
[D] A thin highlight along the top and a thin soft shadow along the bottom.
[D] At rest, a card looks as if it has no outline.
[D] Under the mouse, a faint coloured light follows along the edge.

## Values
```css CSS
/* light card */
box-shadow: 0 1px 1px rgba(40,12,60,.05), 0 2px 5px -1px rgba(40,12,60,.09),
            inset 0 1px 0 rgba(255,255,255,.95), inset 0 -1px 0 rgba(40,12,60,.08);
/* night panel */
box-shadow: 0 1px 1px rgba(23,10,32,.16), 0 4px 8px -3px rgba(40,12,60,.22), 0 18px 30px -18px rgba(52,0,76,.5),
            inset 0 1px 0 rgba(255,255,255,.26), inset 0 -1px 0 rgba(8,2,14,.4);
```
