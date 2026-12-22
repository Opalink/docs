# Opalink docs

The Opalink brand and design system, live at https://docs.opalink.ai

- The files in this folder are the website. It needs no server and nothing from other sites.
- `opalink-brand.txt` is the whole system in one file, for AI tools. `llms.txt` lists everything.
- `source/` is where the content is edited. Change a page in `source/sections` or a value in `source/tokens.json`, then run `pip install markdown` once and `python3 source/build.py`.

In `source/sections`, a line that starts with [D], [B], [P], [O] or [X] is a rule: Decided, Built, Proposed, Open, Never.

Inter and Geist Mono are used under the SIL Open Font License, see `licenses`.
