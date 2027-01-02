"""Visual examples used in the docs pages. HTML holds the picture, TEXT holds a plain version for AI files."""
import html, re
def cv(name, hover=False, cls=''): return f'<canvas data-opalink="{name}"{" data-on=hover" if hover else ""} class="{cls}" aria-hidden="true"></canvas>'
def fig(inner, cap='', cls=''): return f'<figure class="fig {cls}">{inner}' + (f'<figcaption>{cap}</figcaption>' if cap else '') + '</figure>'
def logo(c, cls=''): return f'<img class="wm {cls}" src="logo/opalink-logo-{c}.svg" alt="Opalink">'
def hero(T): return f'<div class="stage light tall">{cv("air")}<div class="mid"><p class="big">The <b class="glow">Opalink</b> brand system</p></div></div>'
FILES = [('opalink-brand.txt', 'The whole system in one file', 'Give this to any AI'), ('opalink-brand-short.txt', 'One page version', 'For small instruction boxes'), ('tokens.json', 'Every value', 'For design tools and code'), ('tokens.css', 'The same values as CSS', 'For websites and apps'), ('opalink-gradient.js', 'The live gradients', 'One file, no setup'), ('llms.txt', 'Index for AI tools', 'Points to every page')]
def files(T): return '<ul class="grid files">' + ''.join(f'<li><a class="card" href="{f}" target="_blank" rel="noopener">{cv("rise", True)}<h3>{t}</h3><p>{d}</p><code>{f}</code></a></li>' for f, t, d in FILES) + '</ul>'
def emphasis(T): return '<div class="grid two">' + fig('<p class="big"><b class="glow">Private AI</b> for large organisations</p>', 'Yes. One strong phrase.', 'plate') + fig('<p class="big">Built where <b class="glow">your data</b> already lives</p>', 'No. The highlight belongs on the strength.', 'plate') + '</div>'
def logos(T): return '<div class="grid two">' + fig(logo('ink', 'xl'), 'Ink on white', 'plate') + fig(cv('night') + logo('white', 'xl'), 'White on Night', 'plate dark') + '</div><p class="dl"><a class="cta" href="logo/opalink-logo-ink.svg" target="_blank" rel="noopener">Ink SVG</a> <a class="cta" href="logo/opalink-logo-white.svg" target="_blank" rel="noopener">White SVG</a></p>'
def favicon(T): return '<div class="grid two">' + fig('<img src="logo/horizon-512.png" width="120" height="120" alt="Horizon symbol">', 'Horizon, large', 'plate') + fig('<img src="logo/horizon-48.png" width="48" height="48" alt=""><img src="logo/horizon-32.png" width="32" height="32" alt=""><img src="logo/horizon-16.png" width="16" height="16" alt="">', 'Horizon at 48, 32 and 16 px. These sizes are drawn separately.', 'plate rowed') + '</div>'
def sw(T, g, title): return f'<h3 class="sub">{title}</h3><ul class="sw">' + ''.join(f'<li><button type="button" data-copy="{v["value"]}" aria-label="Copy {k} {v["value"]}"><i style="background:{v["value"]}"></i><b>{k.replace("-", " ").capitalize()}</b><code>{v["value"]}</code><span>{v["use"]}</span></button></li>' for k, v in T[g].items()) + '</ul>'
def swatches(T): return sw(T, 'color', 'Surfaces and text') + sw(T, 'gradient', 'Gradient family') + sw(T, 'bloom', 'Bloom, for highlighted words')
def gradients(T): return '<div class="grid two">' + ''.join(fig(cv(n), f'<b>{t}</b> {d}', 'plate ' + c) for n, t, d, c in [('rise', 'Rise.', 'Behind cards. The signature gradient.', ''), ('night', 'Night.', 'The dark ending, with the strip of light.', 'dark'), ('air', 'Air.', 'The first screen. Mostly white.', ''), ('panel', 'Panel light.', 'Inside the dark panel.', 'dark')]) + '</div>' + fig('<p class="huge"><b class="glow">Private AI</b></p>', '<b>Bloom.</b> Words only.', 'plate')
def typ(T):
    s = T['type']['styles']; ex = dict(headline='Private AI for large organisations', heading='What we build', logo='Opalink', label='Connected systems', sentence='Software that reads, checks and prepares work for your people to decide.')
    return '<div class="spec">' + ''.join(f'<div><p class="t-{k}">{ex[k]}</p><small>{k.capitalize()}. {v["desktop"]} on desktop, {v["phone"]} on phones, {v["weight"]}, {v["tracking"]}</small></div>' for k, v in s.items()) + '</div>'
def spacing(T): return '<div class="sp">' + ''.join(f'<div><i style="width:{n}px"></i><span>{n}</span></div>' for n in T['space']['steps']) + '</div>'
def corner_path(n, r=140, reach=1.528, s=300):
    import math
    e = r * reach; P = []
    for i in range(41):
        a = math.pi / 2 * i / 40; P.append((e - e * math.cos(a) ** (2 / n), e - e * math.sin(a) ** (2 / n)))
    return 'M0 %d L' % s + ' '.join(f'{x:.1f} {y:.1f}' for x, y in P) + f' L{s} 0 L{s} {s}Z'
def corners(T):
    p = '<svg viewBox="0 0 390 240" preserveAspectRatio="xMaxYMax slice" role="img" aria-label="{}"><path transform="translate(150 60)" d="{}" fill="{}"/></svg>'
    return '<div class="grid two">' + fig(p.format('Continuous corner', corner_path(3.25), '#241A2A'), 'Continuous. The bend eases in. Use this.', 'plate flush') + fig(p.format('Plain round corner', 'M0 300V140A140 140 0 0 1 140 0H300V300Z', '#A79BB0'), 'Plain radius. The bend starts suddenly. Do not use.', 'plate flush') + '</div>'
CARD = [('Private AI platforms', 'AI models that run where your security team can control them.'), ('Connected systems', 'Secure links to the finance, operations and customer systems you already use.'), ('AI agents', 'Software that reads, checks and prepares work for your people to decide.')]
def cards(T): return '<ul class="grid three">' + ''.join(f'<li><div class="card tallc" tabindex="0">{cv("rise", True)}<h3>{a}</h3><p>{b}</p></div></li>' for a, b in CARD) + '</ul><p class="note">Hover, tap or tab to a card to see the gradient rise.</p>'
def web(T):
    return '<div class="grid two">' + fig(f'<div class="mini">{cv("air")}{logo("ink")}<div class="mid"><p><b class="glow flat">Private AI</b> for large organisations, built where your data already lives</p><span>Talk to us</span></div></div>', 'First screen. Headline and one button.', 'bare') + fig(f'<div class="mini dark">{cv("night")}{logo("white")}<div class="mid"><p>Tell us what you are trying to solve</p><span class="gl">contact@opalink.ai</span></div></div>', 'Last screen. Night, and one way to reach us.', 'bare') + '</div>'
def mobile(T):
    ph = lambda c, i, k: fig(f'<div class="phone {k}">{c}{i}</div>', '', 'bare')
    return '<div class="phones">' + ph(cv('air'), logo('ink') + '<div class="mid"><p><b class="glow flat">Private AI</b> for<br>large organisations,<br>built where your<br>data already lives</p><span>Talk to us</span></div>', '') + ph('', logo('ink') + '<div class="mid hi"><p>What we build</p></div><div class="pc">' + cv('rise') + '<h3>Connected systems</h3></div>', '') + ph(cv('night'), logo('white') + '<div class="mid"><p>Tell us what<br>you are trying<br>to solve</p><span class="gl">contact@opalink.ai</span></div>', 'dark') + '</div>'
def components(T): return '<div class="grid two">' + fig('<button class="cta" type="button">Talk to us</button>', 'Dark button', 'plate') + fig(cv('night') + '<button class="pill" type="button">contact@opalink.ai</button>', 'Glass button', 'plate dark') + '</div>' + cards(T) + f'<div class="ask">{cv("panel")}<h3>You stay in control</h3><ul><li><b>Your data</b><p>Stays in the environment you choose</p></li><li><b>Your access rules</b><p>Still apply to everything the AI can see</p></li><li><b>Your approvals</b><p>Needed where you say, and recorded</p></li></ul></div><p class="note">The Night panel.</p>'
def app(T):
    rows = [('Supplier statement check', 'Waiting', '#8A5A12'), ('Monthly report draft', 'Approved', '#2F7A5B'), ('Contract summary', 'Working', '#5B3F74'), ('Payment file', 'Stopped', '#A3324A')]
    return fig(f'<div class="appx"><nav>{logo("ink")}<b>Today</b><span>Agents</span><span>Approvals</span><span>Sources</span></nav><div><div class="num">{cv("panel")}<strong>4</strong><p>pieces of work need your people today</p></div><ul>' + ''.join(f'<li><b>{a}</b><span style="color:{c}">{s}</span></li>' for a, s, c in rows) + '</ul></div></div>', 'A sketch of the dashboard with example content, to show the rules in use. Proposed.', 'bare')
def layers(rows, label):
    return f'<figure class="show layers" aria-label="{label}"><ul>' + ''.join(f'<li><{t} {a}><b>{n}</b><span>{d}</span></{t.split()[0]}></li>' for n, d, t, a in rows) + '</ul><div class="iso" aria-hidden="true">' + ''.join(f'<i style="--n:{k}">{cv("rise")}</i>' for k in range(len(rows))) + '</div></figure>'
def parts(T):
    P = [('Film', 'Look, words, sound and briefs', 'film'), ('Digital', 'Website, phone and app', 'web'), ('Identity', 'Logo, colour, gradient and type', 'logo'), ('Foundation', 'What we believe, and how we say it', 'philosophy')]
    return layers([(n, d, 'a', f'href="#{i}"') for n, d, i in P], 'The four layers of the system, from Foundation at the bottom to Film on top')
def sits(T):
    P = [('Your people', 'Decide and approve'), ('AI agents', 'Read, check and prepare the work'), ('Private AI platform', 'Runs where your security team can control it'), ('Your data', 'Stays where it already lives')]
    return layers([(n, d, 'button', 'type="button"') for n, d in P], 'Where private AI sits: on top of your data, below your people')
def loop(T):
    P = [('Find it', 'Measured before we build'), ('Build small', 'A system you can test'), ('Expand', 'Only what works'), ('Hand over', 'Your people run it')]
    return f'<figure class="show loop" aria-label="How we work, in four steps"><div class="core">{cv("night")}</div><p class="say1">One costly problem</p><ol>' + ''.join(f'<li><b>{a}</b><span>{d}</span></li>' for a, d in P) + '</ol></figure>'
def swap(T):
    P = [('Leverage cutting-edge AI', 'AI that runs in your own systems'), ('Unlock your true potential', 'Start with one costly problem'), ('Seamless end-to-end solutions', 'Connect finance and operations'), ('Supercharge your workforce', 'Train your people to run it')]
    return '<figure class="show swap" aria-label="Four vague lines and the clear lines that replace them"><ul>' + ''.join(f'<li><span class="old">{o}</span><span class="new">{n}</span></li>' for o, n in P) + '<li class="beam" aria-hidden="true"></li></ul><input type="range" min="0" max="100" value="100" aria-label="Move from vague to clear"></figure>'
BEATS = [('Promise', 'What the reader gets, in one line, with one button.'), ('Offer', 'What we build, in three short cards.'), ('Method', 'How it works, step by step, as they scroll.'), ('Reassurance', 'What stays under their control. The answer to the question they are already asking.'), ('Action', 'The same promise again, and one way to reach us.')]
def strip(rows, label):
    return f'<figure class="show strip" aria-label="{label}"><ol>' + ''.join(f'<li data-say="{d}"><button type="button">{cv("rise")}<b>{n}</b></button></li>' for k, (n, d) in enumerate(rows)) + f'</ol><p aria-live="off">{rows[0][1]}</p></figure>'
def beats(T): return strip(BEATS, 'The five parts of the page and the job of each')
LAUNCH = [('Outcome', '0 to 3 seconds. The result they want.'), ('Old way', '3 to 8 seconds. The slow, painful version they know.'), ('The work', '8 to 20 seconds. The product doing it.'), ('Proof', '20 to 25 seconds. Something real.'), ('Next step', '25 to 30 seconds. One reason to act, and one action.')]
def launch(T): return strip(LAUNCH, 'Thirty seconds in five scenes')
def frames(T):
    return f'<figure class="show frames"><div class="f h">{cv("night")}<i></i><b>The checking runs in your own systems.</b></div><div class="f v">{cv("panel")}<i></i><b>We tried it on<br>one statement</b></div><figcaption>Horizontal is composed. Vertical is close and plain.</figcaption></figure>'
def caption(T):
    P = ['Caption', 'Title', 'Emphasis']
    return f'<figure class="show caption"><div class="f">{cv("night")}<i></i><p class="c1 on">It reads every statement as it arrives.</p><p class="c2">Every statement,<br>checked</p><p class="c3">Checked before<br>you ask</p></div><div class="picks">' + ''.join(f'<button type="button" aria-pressed="{"true" if k == 0 else "false"}">{p}</button>' for k, p in enumerate(P)) + '</div></figure>'
MOVES = [('Whip pan', 'The camera flicks away and lands somewhere else.'), ('Match cut', 'One thing swaps for another in the same place.'), ('Crash zoom', 'A sudden zoom to one detail.'), ('Dolly', 'The whole camera moves in, slowly.'), ('Focal shift', 'Soft, then sharp.'), ('Step-print', 'Few pictures a second, held longer.')]
def moves(T):
    return f'<figure class="show moves"><div class="f"><div class="s s1">{cv("rise")}<i></i></div><div class="s s2">{cv("night")}<i></i></div></div><div class="picks">' + ''.join(f'<button type="button" data-say="{d}">{n}</button>' for n, d in MOVES) + '</div><p aria-live="polite">Press a word to see it.</p></figure>'
def soundline(T):
    H = [22, 34, 18, 40, 28, 46, 30, 38, 24, 42, 32, 20, 36, 26, 16, 8, 4, 3, 3, 3, 3, 3, 3, 3, 96, 74, 50, 32, 20, 12, 7, 4, 3, 3, 3, 3, 3, 3, 3, 3]
    return '<figure class="show soundline" aria-label="A voice, then silence, then one sound"><div class="w" aria-hidden="true">' + ''.join(f'<i style="--h:{h}"{" class=hit" if 24 <= k < 32 else ""}></i>' for k, h in enumerate(H)) + '</div><div class="t"><span>Voice, then nothing</span><span>One sound</span></div></figure>'
def remove(T):
    return f'<figure class="show remove"><div class="page">{cv("air")}<div class="j5"></div>{logo("ink")}<div class="j1">Home About Solutions Blog</div><div class="j2">THE FUTURE OF AI</div><p class="head">Private AI for<br>large organisations</p><span class="go">Talk to us</span><p class="j3">We help forward-thinking companies leverage the power of intelligent automation at scale.</p><div class="j4"><span></span><span></span><span></span><span></span></div></div><input type="range" min="0" max="5" step="1" value="0" aria-label="Remove something"><figcaption>Slide to remove one thing at a time.</figcaption></figure>'
def curve(T):
    P = [('Feedback', '0.4 seconds', '.4s'), ('Card', '0.8 seconds', '.8s'), ('First screen', '1.4 seconds', '1.4s')]
    return '<figure class="show curve">' + ''.join(f'<div class="lane"><div><b>{n}</b><span>{d}</span></div><div class="run"><i style="--t:{t}">{cv("rise")}</i></div></div>' for n, d, t in P) + '<div><button class="act" type="button">Play the move</button></div></figure>'
def thirds(T):
    return f'<figure class="show thirds"><div class="page"><div class="cols" aria-hidden="true"><i></i><i></i><i></i></div><h4>What we build</h4><p class="body">The heading takes one third. The reading takes two. The empty space under the heading is part of the design.</p><div class="pic">{cv("rise")}</div></div><button class="act" type="button">Hide the grid</button></figure>'
def balance(T):
    return f'<figure class="show balance" aria-label="Balance of colour on a page"><dl><div><dt>White, about 85%</dt><dd>The page itself</dd></div><div><dt>Gradient and dark, about 10%</dt><dd>One or two moments</dd></div><div><dt>Ink and grey, about 5%</dt><dd>The words</dd></div></dl><div class="dot d1">{cv("night")}</div><div class="dot d2"></div><div class="dot d3"></div></figure>'
def working(T):
    import json
    P = [('Example: supplier statements', 'Reading 219 of 741'), ('Example: supplier statements', 'Checking against orders'), ('Example: supplier statements', '3 need a person')]
    return f'<figure class="show working" data-steps="{html.escape(json.dumps(P))}"><div class="tab"><div class="txt"><span>{P[0][0]}</span><b><i>{cv("bloom")}</i><em>{P[0][1]}</em></b></div></div><p>The working tab says what the AI is doing now, in words, and stops when a person is needed.</p></figure>'
def lib():
    import json, os
    return json.load(open(os.path.dirname(os.path.abspath(__file__)) + '/library.json'))
def groups(L):
    g = {}
    for i in L['items']: g.setdefault(i['group'], []).append(i)
    return g
def esc(s): return html.escape(s, quote=True)
CUT = ('Transitions', 'More ways to cut')
def card(i):
    a = ''.join(f' data-{k}="{esc(str(i[k]))}"' for k in ('avoid', 'sound') if i.get(k)) + (' data-loud' if i.get('loud') else '') + (' data-flash' if i.get('flash') else '')
    s = i['sh']
    return f'<li><button type="button" data-id="{i["id"]}" data-p="{",".join(map(str, i["p"]))}" data-use="{esc(i["use"])}"{a}><i style="background:url(content/stills-{s[0]}.jpg?v={ver()}) {s[1] / max(1, s[3] - 1) * 100:.3f}% {s[2] / max(1, s[4] - 1) * 100:.3f}%/{s[3] * 100}% {s[4] * 100}%"></i><b>{esc(i["name"])}</b></button>' + (f'<p>{esc(i["use"])}</p>' if i['group'] == CUT[0] else '') + '</li>'
def ver():
    import hashlib, os
    return hashlib.sha1(open(os.path.dirname(os.path.abspath(__file__)) + '/library.json', 'rb').read()).hexdigest()[:8]
def wall(G, chips=True):
    n = sum(map(len, G.values())); o = f'<div class="lib" data-v="{ver()}">'
    if chips: o += f'<div class="picks tools"><button type="button" data-f="" aria-pressed="true">All {n}</button>' + ''.join(f'<button type="button" data-f="g{k}" aria-pressed="false">{g}</button>' for k, g in enumerate(G)) + '</div>'
    o += '<div class="short" hidden><b></b><button type="button" class="act">Copy shortlist</button></div>'
    for k, (g, I) in enumerate(G.items()):
        o += f'<div class="fam{" cuts" if g == CUT[0] else ""}" data-g="g{k}">' + (f'<h3>{g}</h3>' if len(G) > 1 and g != CUT[0] else '')
        for tall in (False, True):
            S = [i for i in I if (i['h'] > i['w']) == tall]
            if S: o += f'<ul class="{"tall" if tall else "wide"}">' + ''.join(map(card, S)) + '</ul>'
        o += '</div>'
    return o + '</div>'
def pieces(T): return wall({g: I for g, I in groups(lib()).items() if g not in CUT})
def cuts(T): return wall({g: I for g, I in groups(lib()).items() if g in CUT}, False)
def films(T):
    F = lib()['films']; out = ''
    for tall in (False, True):
        S = [f for f in F if (f['h'] > f['w']) == tall]
        if S: out += f'<ul class="films {"tall" if tall else "wide"}">' + ''.join(f'<li><div class="scr"><video src="content/{f["id"]}.mp4" poster="content/{f["id"]}.jpg" preload="none" playsinline aria-label="{esc(f["name"])}"></video><button type="button" aria-label="Play {esc(f["name"])}">Play</button></div><b>{esc(f["name"])}</b><p>{esc(f["use"])}</p></li>' for f in S) + '</ul>'
    return out
def photos():
    L = lib(); s = {}
    for i in L['items'] + L['films']:
        for p in i.get('photos', []): s[p['url']] = p
    return sorted(s.values(), key=lambda p: p['who'].lower())
def credits(T): return '<p>Photos are by the people below, used under <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>. All of them have been changed. Animals in motion are by Eadweard Muybridge, and the horse race is by Théodore Géricault. Both are in the public domain.</p><p class="who">' + ' '.join(f'<a href="{esc(p["url"])}">{esc(p["who"])}</a>' for p in photos()) + '</p>'
def pieces_text():
    return '\n\n'.join(f'### {g}\n' + '\n'.join(f'- {i["id"]} {i["name"]} ({"vertical" if i["h"] > i["w"] else "horizontal"}): {i["use"]}' for i in I) for g, I in groups(lib()).items() if g not in CUT)
def cuts_text():
    return '\n\n'.join(f'### {g}\n' + '\n'.join(f'- {i["id"]} {i["name"]}: {i["use"]}' + (f' Keep in mind: {i["avoid"]}' if i.get('avoid') else '') + (f' Sound: {i["sound"]}' if i.get('sound') else '') for i in I) for g, I in groups(lib()).items() if g in CUT)
def films_text(): return '\n'.join(f'- {f["name"]} ({"vertical" if f["h"] > f["w"] else "horizontal"}, {f["s"]:.0f} seconds): {f["use"]} https://docs.opalink.ai/content/{f["id"]}.mp4' for f in lib()['films'])
def credits_text(): return 'Photos, CC BY 2.0, changed: ' + ', '.join(f'{p["who"]} {p["url"]}' for p in photos()) + '. Eadweard Muybridge and Théodore Géricault, public domain.'
def signature(T):
    field = lambda n, label, hint, kind='text': f'<label class="f">{label}<input name="{n}" type="{kind}" placeholder="{hint}" maxlength="80" required autocomplete="off"></label>'
    return ('<form id="signature-form" class="maker"><div class="fields">' + field('person', 'Name', 'Your name') + field('role', 'Role', 'Role, Private AI infrastructure') + field('address', 'Email', 'you@opalink.ai', 'email')
      + '<p class="say" role="status"></p><button class="cta" type="submit">Copy signature</button></div><div id="signature-view" aria-label="Preview of the signature"></div></form>')
def maker(T):
    opt = lambda n, xs: ''.join(f'<label><input type="radio" name="{n}" value="{v}"{" checked" if i == 0 else ""}><span>{t}</span></label>' for i, (v, t) in enumerate(xs))
    return ('<form id="maker-form" class="maker"><div class="fields"><label class="f">Headline<textarea name="text" rows="3" maxlength="140">Private AI for large organisations</textarea></label>'
      '<label class="f">Words to highlight<input name="mark" value="Private AI" maxlength="40"></label>'
      '<fieldset><legend>Look</legend><div class="opts">' + opt('look', [('white', 'White'), ('night', 'Night'), ('rise', 'Rise'), ('panel', 'Panel')]) + '</div></fieldset>'
      '<fieldset><legend>Size</legend><div class="opts">' + opt('size', [('1080x1440', 'Instagram post'), ('1080x1920', 'Story'), ('1080x1350', 'LinkedIn post'), ('1200x627', 'Link preview'), ('1600x900', 'X post')]) + '</div></fieldset>'
      '<p class="say" role="status"></p><button class="cta" type="submit">Save picture</button> <button class="again" type="button">New gradient</button></div>'
      '<div class="out"><canvas id="post" role="img" aria-label="Preview of the post"></canvas></div></form>')
STRANDS = '<canvas class="strands" aria-hidden="true"></canvas>'
def flow(T):
    P = ['Invoices', 'Contract terms', 'Delivery dockets', 'Price checks', 'Policy questions', 'Report drafts']
    return f'<figure class="show flow" aria-label="Six kinds of work go into one agent, and your people check what comes out">{STRANDS}<ul>' + ''.join(f'<li{" class=on" if k == 0 else ""}>{p}</li>' for k, p in enumerate(P)) + f'</ul><div class="agent">{cv("panel")}<b>One agent</b><span>Many skills</span></div><div class="out"><b>Your people</b><span>Check the work and decide</span></div></figure>'
def marked(T):
    return f'<figure class="show marked" aria-label="A made-up contract with three phrases marked, each linked to what was found">{cv("panel")}{STRANDS}<div class="paper"><h4>Supply agreement</h4><b>4. Delivery</b><p>Goods are delivered to the site named in the order.</p><b>5. Insurance</b><p>The supplier holds cover of <mark>at least $5 million</mark> for each event. Cover stays in place <mark>until the goods arrive</mark>. The supplier shows <mark>proof of cover when asked</mark>.</p><b>6. Payment</b><p>Each correct invoice is paid within 30 days.</p><b>7. Ending</b><p>Either side may end this agreement with 60 days of notice.</p></div><ul><li><b>Lower than your standard</b>You ask for $10 million</li><li><b>Ends too early</b>Yours runs to the end of the contract</li><li><b>Matches</b>Same as your standard wording</li><li><b>Your manager decides</b>Accept, ask for a change or reject</li></ul></figure>'
def brain(T):
    P = [('Projects', 36, 24, 0), ('Property', 53, 13, 0), ('Tax', 68, 27, 0), ('Meetings', 78, 42, 1), ('Contracts', 70, 56, 0), ('Insurance', 76, 72, 1), ('Suppliers', 60, 82, 0), ('Policies', 46, 88, 1), ('Approvals', 32, 78, 0), ('Reporting', 24, 62, 1), ('Payments', 22, 42, 0), ('Procedures', 38, 48, 1)]
    return f'<figure class="show brain" aria-label="A company brain: thousands of documents gathered around twelve subjects">{STRANDS}' + ''.join(f'<span{" class=x" if x else ""} style="left:{a}%;top:{b}%">{n}</span>' for n, a, b, x in P) + '</figure>'
def stream(T):
    return f'<figure class="show stream" aria-label="A process from order to report, with the time and money it can save">{STRANDS}<ol>' + ''.join(f'<li><b>{n}</b></li>' for n in ('Order', 'Delivery', 'Invoice', 'Payment', 'Report')) + '</ol><ol>' + ''.join(f'<li><b>{a}</b><span>{d}</span></li>' for a, d in [('Time', 'Faster checks'), ('Money', 'Prices matched'), ('Money', 'Nothing paid twice'), ('Time', 'Reports prepared')]) + '</ol></figure>'
LOGO = {'Gmail': 'gmail', 'SharePoint': 'sharepoint', 'Teams': 'teams', 'Google Drive': 'google-drive'}
def step(name, cap='', tool='', kind='', extra=''):
    return f'<div class="step {kind}">'.replace(' ">', '">') + (f'<small>{cap}</small>' if cap else '') + f'<b>{name}</b>' + (f'<span class="tool">' + (f'<img src="enterprise/apps/{LOGO[tool]}.svg" alt="">' if tool in LOGO else '') + f'{tool}</span>' if tool else '') + extra + '</div>'
def iff(t): return f'<p class="if">{t}</p>'
def workflow(T):
    back = '<div class="back"><span>Once it is fixed<i>, go on to the next step</i></span></div>'
    return '<figure class="workflow" aria-label="Workflow: an invoice arrives, is read, matched, checked and approved, then is ready to pay"><ol>' + ''.join([
      '<li><div class="step solid inputs"><span class="here">Start here</span><b>Email</b><b>Supplier form</b><b>Scanned post</b></div></li>',
      '<li>' + step('Reads the invoice', 'Within 1 minute', 'Gmail') + '<div class="down">' + iff('If it is not an invoice') + step('Ignored, nothing saved', '', '', 'end') + '</div></li>',
      '<li>' + step('Finds the order', 'Order and delivery', 'SharePoint') + '<div class="down">' + iff('If there is no order') + step('Asks the buyer', '', 'Teams', 'side') + iff('If no reply in 2 days') + step('Goes to accounts', 'A person takes over', '', 'end') + '</div></li>',
      '<li>' + step('Checks every price', 'Line by line', 'Price list') + '<div class="up">' + iff('If a price is different') + step('Asks the supplier', 'Draft, then sent', 'Gmail', 'side', back) + '</div></li>',
      '<li>' + step('Manager approves', 'A person decides', 'Teams') + '<div class="down">' + iff('If the manager says no') + step('Returned with a reason', '', 'Gmail', 'end') + '</div></li>',
      '<li>' + step('Ready to pay', '', '', 'solid') + '</li>']) + '</ol></figure>'
def chase(T):
    return '<figure class="workflow" style="--cols:5" aria-label="Workflow: reminders for a certificate, which stop as soon as it arrives"><ol>' + ''.join([
      '<li><div class="step solid"><span class="here">Start here</span><small>30 days before</small><b>Certificate runs out soon</b></div></li>',
      '<li>' + step('Sends a reminder', 'Day 1', 'Gmail') + '</li>', '<li>' + step('Sends a text', 'Day 3', 'SMS') + '</li>', '<li>' + step('Calls the supplier', 'Day 6', 'Phone') + '</li>',
      '<li class="last">' + step('Goes to the site manager', 'Day 10', 'Teams', 'end') + '</li>',
      '<li class="any" style="--from:2;--to:5"><div class="span"></div>' + iff('If it arrives at any point') + step('Files it and stops', '', 'SharePoint', 'side') + '</li>']) + '</ol></figure>'
DONE = ['A test invoice by email, form and scanned post is read each time', 'A test message that is not an invoice is ignored', 'A test invoice with a wrong price sends a query to the supplier', 'A test invoice with no order reaches a person after 2 days', 'Nothing is marked ready to pay until a manager approves it']
def done(T): return '<ul class="done">' + ''.join(f'<li>{d}</li>' for d in DONE) + '</ul>'
def kinds(T):
    P = [(step('Invoice arrives', 'Start here', '', 'solid'), 'Solid', 'Where it starts, and the result it reaches.'), (step('Finds the order', 'Order and delivery', 'SharePoint'), 'White', 'A step on the main row.'), (step('Asks the buyer', '', 'Teams', 'side'), 'Lavender', 'A side path, for when something is different.'), (step('Goes to accounts', 'A person takes over', '', 'end'), 'Dashed', 'It ends here, or is handed to a person or another workflow.')]
    return '<div class="kinds">' + ''.join(f'<div>{c}<p><b>{n}</b>{d}</p></div>' for c, n, d in P) + '</div>'
HTML = dict(flow=flow, marked=marked, brain=brain, stream=stream, workflow=workflow, chase=chase, done=done, kinds=kinds, maker=maker, hero=hero, files=files, emphasis=emphasis, logos=logos, favicon=favicon, swatches=swatches, gradients=gradients, type=typ, spacing=spacing, corners=corners, cards=cards, web=web, mobile=mobile, components=components, app=app, signature=signature, pieces=pieces, cuts=cuts, films=films, credits=credits, parts=parts, sits=sits, loop=loop, swap=swap, beats=beats, remove=remove, curve=curve, thirds=thirds, balance=balance, working=working, launch=launch, frames=frames, caption=caption, moves=moves, soundline=soundline)
TEXT = dict(flow='Example of the Flow drawing. In: invoices (lit), contract terms, delivery dockets, price checks, policy questions, report drafts. Middle: one agent, many skills. Out: your people check the work and decide.',
 marked='Example of the Marked-up document drawing. Left: a made-up supply agreement with three phrases marked. Right: lower than your standard, ends too early, matches. All three lead to: your manager decides.',
 brain='Example of the Company brain drawing. Thousands of points gather around twelve named subjects such as Projects, Contracts and Payments, all linked to one bright centre.',
 stream='Example of the Stream drawing. Along the top: order, delivery, invoice, payment, report. Falling out of it: time (faster checks), money (prices matched), money (nothing paid twice), time (reports prepared).',
 workflow='Example, an invoice from arrival to ready to pay. A made-up company.\n\n1. Start: email, supplier form or scanned post.\n2. Reads the invoice (Gmail, within 1 minute). If it is not an invoice: ignored, nothing saved (ending).\n3. Finds the order (SharePoint). If there is no order: asks the buyer (Teams). If no reply in 2 days: goes to accounts (handoff to a person).\n4. Checks every price (price list). If a price is different: asks the supplier (Gmail). Once it is fixed: back to step 5.\n5. Manager approves (Teams). If the manager says no: returned with a reason (ending).\n6. Finish: ready to pay.',
 chase='Example, chasing a certificate. Start: it runs out in 30 days. Day 1 sends a reminder, day 3 sends a text, day 6 calls the supplier, day 10 goes to the site manager (handoff). If it arrives at any point: files it and stops.',
 done='\n'.join(f'- [ ] {d}' for d in DONE),
 kinds='| Card | Means |\n|---|---|\n| Solid Ink, white text | Where it starts, and the result it reaches |\n| White, thin outline | A step on the main row |\n| Lavender | A side path, for when something is different |\n| White, dashed Ink outline | It ends here, or is handed to a person or another workflow |',
 sits='Example of the Layers drawing, bottom to top: your data, private AI platform, AI agents, your people.',
 loop='Example of the Loop drawing. Middle: one costly problem. Around it: find it, build small, expand, hand over.',
 swap='| Vague | Clear |\n|---|---|\n| Leverage cutting-edge AI | AI that runs in your own systems |\n| Unlock your true potential | Start with one costly problem |\n| Seamless end-to-end solutions | Connect finance and operations |\n| Supercharge your workforce | Train your people to run it |',
 launch='\n'.join(f'{k + 1}. {n}: {d}' for k, (n, d) in enumerate(LAUNCH)),
 beats='\n'.join(f'{k + 1}. {n}: {d}' for k, (n, d) in enumerate(BEATS)),
 pieces=pieces_text(), cuts=cuts_text(), films=films_text(), credits=credits_text(),
 signature='The docs website has a form that fills in this signature and copies it ready to paste. The code is below.',
 maker='The post maker is a tool on the docs website. It makes pictures in four looks and the common post sizes. It has no rules of its own.',
 files='Files: `opalink-brand.txt` (everything), `opalink-brand-short.txt` (one page), `tokens.json`, `tokens.css`, `opalink-gradient.js`, `llms.txt`.',
 emphasis='Example, right: **Private AI** highlighted in "Private AI for large organisations". Example, wrong: "your data" highlighted in "Built where your data already lives".',
 logos='Files: `logo/opalink-logo-ink.svg` and `logo/opalink-logo-white.svg`.',
 favicon='Files: `logo/horizon-512.png`, `horizon-48.png`, `horizon-32.png`, `horizon-16.png`.',
 swatches='White `#FFFFFF` page. Ink `#170A20` text. Grey `#6A6470` small sentences. Panel `#F4F2F5` cards. Night `#241A2A` dark panel. Night text `#DED7E4`. Deep `#0B050F` darkest end.',
 gradients='| Name in the code | Look | Use |\n|---|---|---|\n| rise | Pale at the top, purple rising from below | Cards, news |\n| night | White at the top, through purple, to near black, with a strip of light at the right | Closing screens, banners |\n| air | White, with colour lifting from the bottom edge | First screens |\n| panel | Dark, lit softly from above | The dark panel |\n| bloom | Rolling lilac, orchid and violet | Inside highlighted words only |',
 type='| Style | Desktop size/line | Phone size/line | Weight | Letter spacing |\n|---|---|---|---|---|\n| Headline | 28/32 | 32/36 | 600 | -0.07em |\n| Heading | 28/34 | 32/37 | 600 | -0.07em |\n| Logo | 18/20 | 18/22 | 600 | -0.07em |\n| Label | 14/20 | 15/22 | 600 | -0.035em |\n| Sentence | 12/18 | 13/20 | 400 | 0 |',
 components='Dark button: Ink fill, white label, 9 x 16 px padding on desktop and 12 x 22 on phones. Glass button: white at 14%, 1 px inner line at 16%, 14 px blur, 13 x 24 px padding on desktop and 16 x 28 on phones. Card: Panel fill, 24 px padding, 352 px high. Night panel: `#241A2A`, 440 px high, 24 px padding, heading centred and slightly high, three points along the bottom.')
