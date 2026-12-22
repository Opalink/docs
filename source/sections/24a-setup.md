# Setup
> Copy a block, paste it, and start making things in the brand.

## Any AI chat
Paste this as your first message. To keep it for good, save it in the instructions of a project or a custom assistant.

```text Prompt
Read https://docs.opalink.ai/opalink-brand.txt and follow it for everything you make for Opalink.
Decided and Built rules are fixed. Say when you use a Proposed rule. Ask me about anything marked Open.
Do not invent facts, numbers, clients or logos.

Make: [what you need]
```

If your tool cannot open links, download [opalink-brand.txt](opalink-brand.txt), attach it, and change the first line to "Read the attached file".

## Add the brand to a project
Run this in the project folder. It saves the rules, values, gradients, fonts and logos in a folder called `opalink`. Run it again at any time to update them.

```sh Terminal
curl -fsSL --create-dirs "https://docs.opalink.ai/{opalink-brand.txt,tokens.css,tokens.json,opalink-gradient.js,fonts/inter-regular.woff2,fonts/inter-semibold.woff2,logo/opalink-logo-ink.svg,logo/opalink-logo-white.svg,logo/horizon-32.png}" -o "opalink/#1"
```

## AI coding tools
Many coding tools read a file called `AGENTS.md` before they start. After the step above, run this in the same folder.

```sh Terminal
echo "Read opalink/opalink-brand.txt before any design or copy work, and follow it. Use opalink/tokens.css for values and opalink/opalink-gradient.js for gradients." >> AGENTS.md
```

If your tool reads a different file, put the same sentence there.

## A page to start from
Save this as `index.html` next to the `opalink` folder, then open it.

```html index.html
<!doctype html>
<html lang="en-AU">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Opalink</title>
  <link rel="icon" href="opalink/logo/horizon-32.png">
  <link rel="stylesheet" href="opalink/tokens.css">
  <style>
    body { margin: 0; color: var(--op-ink); font: var(--op-sentence); }
    .first {
      position: relative; height: 100svh; text-align: center;
      display: grid; place-content: center; justify-items: center; gap: 24px;
    }
    .first canvas { position: absolute; inset: 0; width: 100%; height: 100%; z-index: -1; }
    .logo { position: absolute; top: 32px; left: var(--op-margin); height: 17px; }
    h1 {
      margin: 0; max-width: 12em; text-wrap: balance; word-spacing: .05em;
      font: var(--op-headline); letter-spacing: var(--op-headline-tracking);
    }
    .button {
      padding: 10px 18px; border-radius: 99px; text-decoration: none;
      background: var(--op-ink); color: #fff;
      font: var(--op-label); letter-spacing: var(--op-label-tracking);
    }
  </style>
</head>
<body>
  <main class="first">
    <canvas data-opalink="air"></canvas>
    <img class="logo" src="opalink/logo/opalink-logo-ink.svg" alt="Opalink">
    <h1>Your headline goes here</h1>
    <a class="button" href="mailto:contact@opalink.ai">Talk to us</a>
  </main>
  <script src="opalink/opalink-gradient.js"></script>
</body>
</html>
```

## Any gradient
Put the canvas in a box that has a size and `position: relative`. Load the script once per page. For a first screen with dark text use `air`, which stays white behind the words. The names are `rise`, `panel`, `night`, `air` and `bloom`.

```html HTML
<div style="position: relative; height: 360px; overflow: hidden" class="op-corner">
  <canvas data-opalink="night"
    style="position: absolute; inset: 0; width: 100%; height: 100%"></canvas>
</div>
<script src="opalink/opalink-gradient.js"></script>
```

## Check the work
Paste this when something is finished.

```text Prompt
Read https://docs.opalink.ai/opalink-brand.txt and check this work against it.
List every break of a Decided or Built rule, with its rule code and the fix.
```
