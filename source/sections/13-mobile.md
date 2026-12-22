# Mobile
> Designed for the thumb, not shrunk from the desktop.

{{mobile}}

## Rules
[D] Phones get the same quality of experience, with their own interactions.
[D] Every known best practice for mobile web applies, always.
[D] Colour runs edge to edge behind the status bar and the browser bars. Nothing is cut off.
[D] It should feel like a native app.
[D] Nothing shakes or lags while scrolling.
[D] No visible scroll bars.
[D] Dark text over purple fades in only after the purple has passed.
[D] The page holds still like an app: no pinch or double tap zoom, and no pull past the top or the end.

## Cards on phones
[D] There is no hover on a phone, so the card in the middle of the screen lights up by itself.
[B] Cards stack. The next one slides over the last while the heading stays in view.
[D] Leave generous space around the heading so the stack does not feel crowded.

## Headline
[B] Lines break by meaning: Private AI for / large organisations, / built where your / data already lives.
[D] Fix a bad break by moving the break, not by changing the size.

## Building notes
[B] Never move anything by script to follow scrolling. Let the phone do it with sticky positioning.
[B] Tap areas are at least 44 px high.
[B] Use `svh` and `lvh` units, so nothing jumps when the browser bar hides.
[B] Fixed items stay clear of the screen edges. Safari paints a plain strip behind any that touch them.
[B] Gradients draw at about 30 frames a second on phones.
[P] Use vibration only where the device allows it. iPhone browsers do not let websites vibrate. In an app, use a light tap for confirmation.
