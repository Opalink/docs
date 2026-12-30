# Build on it
> For developers: how the code fits together, and how to add a page of your own.

## How it fits together
| Part | What it does |
|---|---|
| The web app | The screens. Plain JavaScript, with nothing to compile |
| Opalink’s server | A small Node server. Serves the screens and passes requests on as the signed-in person |
| The engine | Search, chat, connectors and accounts. Runs in Docker |
| Opalink’s store | One SQLite file, for what the engine has no place for |

There are no packages to install. You need Node 22.13 or newer.

## Run it
```sh Start
npm start
```

```sh Run the tests
npm test
```

```sh Use another port
PORT=3201 npm start
```

## Where things are
```text Folders
opalink-enterprise/
  web/
    core/          the frame, addresses, sign-in state
    ui/            buttons, inputs, dialogs, logos
    css/           shared styles
    brand/         logos, fonts, gradients
    features/      one folder for each part of the app
  server/
    index.js       serves everything, checks who's asking
    features/      one file for each part that needs a server
  test/            one file for each part
  data/            opalink.db, never in git
```

## The rules
- One part, one folder. Don’t reach into another part’s folder.
- Use the shared pieces in `web/ui/kit.js` before you make a new one.
- Check access on the server. Hiding a button isn’t enough.
- Never put a password or key in Opalink’s store.
- Write errors for the person reading them. Say what happened, and what to do.
- Wherever you name another app, show its logo.
- Follow the [voice](#voice), [layout](#layout) and [components](#components) pages.

## Add a page
This adds a Notices page, where admins post and everyone reads. First, the server.

```text server/features/notices.js
import { randomUUID } from 'node:crypto';

export default ({ store, Told }) => ({
  'GET notices': async () => store.all('notices'),

  'POST notices': async ctx => {
    ctx.admin();                            // admins only
    const { text } = await ctx.json(2000);  // the most it will read
    if (typeof text !== 'string' || !text.trim()) throw new Told('Write something first.', 400);
    return store.put('notices', randomUUID(), { text: text.trim(), by: ctx.me.id });
  },
});
```

Any file in that folder is picked up when the server starts. The name `GET notices` becomes the address `/api/notices`.

Next, the screen.

```text web/features/notices/index.js
import { html, useState } from '../../lib/fx.js';
import { Btn, Empty, Input, Loads, Page, Row, Rows, attempt } from '../../ui/kit.js';
import { api, useLoad } from '../../core/api.js';
import { app } from '../../core/store.js';

function Notices() {
  const load = useLoad(() => api('notices')), [text, setText] = useState('');
  const post = () => attempt(async () => {
    await api('notices', { json: { text } }); setText(''); load.reload();
  }, 'Posted');
  return html`<${Page} title="Notices" about="Short messages for everyone.">
    ${app.admin && html`<${Input} label="New notice" value=${text} onChange=${setText} />
      <div><${Btn} kind="dark" onClick=${post}>Post<//></div>`}
    <${Loads} of=${load}>${list => list.length
      ? html`<${Rows}>${list.map(n => html`<${Row} key=${n.id} icon="flag" title=${n.text} />`)}<//>`
      : html`<${Empty} title="No notices yet">They’ll show here.<//>`}<//>
  <//>`;
}
export default { notices: Notices };
```

Then one line in the list of pages, in `web/core/registry.js`. It adds the menu item and the address.

```text web/core/registry.js, inside PLACES
P('/notices', 'Notices', 'flag', 'notices', 'notices'),
```

Restart the server and open `/notices`.

## Test it
```text test/notices.test.js
import test from 'node:test';
import assert from 'node:assert/strict';
import { openStore } from '../server/store.js';
import notices from '../server/features/notices.js';

class Told extends Error { constructor(m, status) { super(m); this.status = status; } }

test('only admins can post a notice', async () => {
  const routes = notices({ store: openStore(':memory:'), Told });
  const as = admin => ({
    me: { id: 'a' }, json: async () => ({ text: 'Gate 2 is closed' }),
    admin() { if (!admin) throw new Told('Only an admin can do that.', 403); },
  });
  await assert.rejects(routes['POST notices'](as(false)), { status: 403 });
  await routes['POST notices'](as(true));
  assert.equal((await routes['GET notices']()).length, 1);
});
```

## What a server route gets
| Name | What it is |
|---|---|
| `ctx.me` | Who’s asking: `id`, `email` and `admin` |
| `ctx.admin()` | Stops anyone who isn’t an admin. Call it first |
| `ctx.json(max)` | What was sent, up to that many bytes |
| `ctx.rest` | What follows the name in the address |
| `ctx.url` | The full address, for anything after a question mark |
| `store` | `all`, `get`, `put` and `drop`, by collection |
| `Told` | An error written for the person, with a status |

What you return is sent back as JSON.

## Before you send it
1. Run the tests.
2. Try it as someone who isn’t an admin.
3. Try it on a phone, and with the keyboard alone.
4. Read every word on the screen aloud.
