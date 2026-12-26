# App design
> A starting point for the dashboard and any product screen. This section is a draft.

{{app}}

{{working}}

## Carried over from the brand
[P] White page, Ink text, Inter in two weights, continuous corners, no lines.
[P] Gradient appears once per screen at most: behind the most important number or on an empty state. Never behind a table.
[P] Bloom marks one thing only: what the AI has just produced or changed.

## Structure
[P] Left side: a slim navigation on white with the wordmark on top. Middle: the work. Right: details, only when asked for.
[P] Phone: a bottom bar with up to four places. Details open as a sheet from the bottom.
[P] Content grid of 12 columns, 20 px gaps, 24 px card padding, the same spacing steps as the website.

## Density
| Level | Row height | Text | Use for |
|---|---|---|---|
| Comfortable | 48 px | 14 px | Default |
| Compact | 36 px | 13 px | Long tables on desktop |

This table is proposed.

## Status colours
[P] Approved `#2F7A5B`, Waiting `#8A5A12`, Stopped `#A3324A`, Working `#5B3F74`. Always with a word, never colour alone.

## Behaviour
[P] Every AI action shows what it read, what it suggests, and who approves it. This follows the website's promise that approvals stay with the client.
[P] Approve and reject are never the same colour or next to each other without space.
[P] While the AI works, a small dark tab says what it is reading or checking now. It never shows a spinner on its own.
[P] When a person is needed, the tab says so and stops.
[P] Loading shows the shape of the content with a slow Panel shimmer, not a spinner.
[P] Empty screens say what will appear and give one button.

## Still open
[O] Whether the app is light only, or also has a dark version.
[O] What the first screen of the dashboard has to answer.
[O] The final app icon.
