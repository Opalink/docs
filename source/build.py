"""Builds the Opalink brand docs. Edit sections/*.md and tokens.json, then run: python3 build.py
Needs: pip install markdown. Output: the folder above this one (the docs website and the files for AI tools)."""
import json, re, glob, html, os, sys, markdown
R = os.path.dirname(os.path.abspath(__file__)); O = os.path.dirname(R)
T = json.load(open(R + '/tokens.json'))
WORD = dict(D='Decided', B='Built', P='Proposed', O='Open', X='Never')
import blocks, enterprise
def lum(h):
    v = [int(h[i:i+2], 16)/255 for i in (1, 3, 5)]; v = [x/12.92 if x <= .04045 else ((x+.055)/1.055)**2.4 for x in v]
    return .2126*v[0]+.7152*v[1]+.0722*v[2]
def cr(a, b):
    a, b = sorted((lum(a), lum(b)), reverse=True); return f'{(a+.05)/(b+.05):.1f} to 1'
pages, rules = [], []
for f in sorted(glob.glob(R + '/sections/*.md')):
    t = open(f).read(); t = re.sub(r'\{\{cr:(#\w+):(#\w+)\}\}', lambda m: cr(m[1], m[2]), t)
    pid = re.sub(r'^\d+[a-z]?-|\.md$', '', os.path.basename(f)); n = 0; out = []
    title = re.search(r'^# (.+)', t, re.M)[1]; lead = re.search(r'^> (.+)', t, re.M)[1]
    for line in t.split('\n'):
        m = re.match(r'\[([DBPOX])\] (.+?)(?: :: "(.+)")?$', line)
        if m:
            n += 1; r = dict(code=f'{pid.upper()}-{n:02d}', s=m[1], text=m[2], quote=m[3], page=pid, title=title)
            rules.append(r); out.append(r)
        else: out.append(line)
    pages.append(dict(id=pid, title=title, lead=lead, body=out))
def md_rule(r):
    s = f"- **{r['code']} [{WORD[r['s']].upper()}]** {r['text']}"
    return s
opens = [r for r in rules if r['s'] == 'O']
def md_page(p):
    out = []
    for l in p['body']:
        if isinstance(l, dict): out.append(md_rule(l)); continue
        m = re.match(r'\{\{(\w+)\}\}', l)
        if m: out.append(blocks.TEXT.get(m[1], '') if m[1] != 'openlist' else '\n'.join(f"- **{r['code']}** ({r['title']}) {r['text']}" for r in opens)); continue
        l = re.sub(r'^```(\w+) .+', r'```\1', l)
        out.append(re.sub(r'\]\(#(\w+)\)', r'](\1.txt)', l))
    return re.sub(r'\n{3,}', '\n\n', '\n'.join(out)).strip() + '\n'
def code(kind, title, lines):
    out = []
    for l in lines:
        e = html.escape(l, quote=False)
        if kind == 'html': e = re.sub(r'(&lt;/?!?)([\w-]+)', r'\1<b>\2</b>', e)
        if kind == 'css': e = re.sub(r'(/\*.*?\*/)', r'<i>\1</i>', e)
        if kind == 'text': e = re.sub(r'(\[[^\]]+\])', r'<b>\1</b>', e)
        out.append(f'<span class="cmd">{e}</span>' if kind == 'sh' else e)
    return f'<figure class="term {kind}"><figcaption>{title}</figcaption><button class="copy" type="button" aria-label="Copy {title}">Copy</button><pre tabindex="0"><code>' + '\n'.join(out) + '</code></pre></figure>'
inline = lambda s: re.sub(r'^<p>|</p>$', '', markdown.markdown(s))
def ht_rule(r):
    q = ''
    return f'<li class="rule {r["s"]}" id="{r["code"]}"><div><p>{inline(r["text"])}</p>' + (f'<div class="src">{q}</div>' if q else '') + f'</div><span class="mark">{WORD[r["s"]] if r["s"] in "PO" else ""}</span><span class="code">{r["code"]}</span></li>'
def ht_page(p):
    chunks, buf, rl = [], [], []
    def flush():
        if buf: chunks.append(markdown.markdown('\n'.join(buf), extensions=['tables', 'fenced_code'])); buf.clear()
    def frules():
        if rl: chunks.append('<ul class="rules">' + ''.join(map(ht_rule, rl)) + '</ul>'); rl.clear()
    block = None
    for l in p['body']:
        if block:
            if l == '```': chunks.append(code(*block)); block = None
            else: block[2].append(l)
            continue
        if isinstance(l, dict): flush(); rl.append(l); continue
        if not l.strip() and rl: continue
        frules(); m = re.match(r'```(\w+) (.+)', l)
        if m: flush(); block = [m[1], m[2], []]; continue
        m = re.match(r'\{\{(\w+)\}\}', l)
        if m:
            flush()
            chunks.append('<ul class="rules">' + ''.join(f'<li class="rule O"><span class="mark">{r["title"]}</span><div><p>{inline(r["text"])}</p></div><a class="code" href="#{r["page"]}">{r["code"]}</a></li>' for r in opens) + '</ul>' if m[1] == 'openlist' else blocks.HTML[m[1]](T))
        else: buf.append(l)
    frules(); flush(); h = ''.join(chunks)
    h = re.sub(r'<h1>(.*?)</h1>\s*<blockquote>\s*<p>(.*?)</p>\s*</blockquote>', r'<header class="ph"><h1>\1</h1><p>\2</p></header>', h, flags=re.S)
    h = h.replace('<table>', '<div class="tw"><table>').replace('</table>', '</table></div>')
    first, *rest = re.split(r'(?=<h2>)', h)
    return first + ''.join('<section>' + re.sub(r'^(<h2>.*?</h2>)', r'\1<div class="body">', x, flags=re.S) + '</div></section>' for x in rest)
GROUPS = [('', ['start', 'setup']), (enterprise.NAME, enterprise.PAGES), ('Foundation', ['philosophy', 'message', 'voice']), ('Identity', ['logo', 'signature', 'colour', 'gradients', 'type', 'layout', 'shape', 'motion']),
  ('Digital', ['web', 'mobile', 'components', 'drawings', 'workflows', 'app']), ('Film', ['film', 'screenwords', 'explainers', 'sound', 'devices', 'filmwords', 'brief']), ('Content', ['content', 'pieces', 'transitions']), ('Use', ['access', 'never', 'prompts', 'maker', 'open'])]
used = sum((g for _, g in GROUPS), []); pages = [p for p in pages if p['id'] in used]
by = {p['id']: p for p in pages}; assert sorted(sum((g for _, g in GROUPS), [])) == sorted(by)
MENU = enterprise.MENU
nav = ''.join((f'<h2>{g}</h2>' if g else '') + '<ul>' + ''.join(f'<li><a href="#{i}">{MENU.get(i, by[i]["title"])}</a></li>' for i in ids) + '</ul>' for g, ids in GROUPS)
order = [i for g, ids in GROUPS if g != enterprise.NAME for i in ids]; follow = {a: b for l in (order, enterprise.PAGES) for a, b in zip(l, l[1:])}
main = ''.join(f'<article id="{i}"{"" if i == "start" else " hidden"}>{enterprise.anchors(i, ht_page(enterprise.for_page(by[i])))}' + (f'<a class="next" href="#{follow[i]}">{blocks.cv("rise", True)}<b>Next: {by[follow[i]]["title"]}</b><span>{by[follow[i]]["lead"]}</span></a>' if i in follow else '') + '</article>' for i in order + enterprise.PAGES)
tpl = open(R + '/kit/docs.html').read()
W = lambda n, s: open(f'{O}/{n}', 'w').write(s)
W('index.html', tpl.replace('{{nav}}', nav).replace('{{main}}', main))
os.makedirs(O + '/pages', exist_ok=True)
for p in pages: W(f'pages/{p["id"]}.txt', md_page(enterprise.for_text(p)))
for i, t in dict(social='Social', photo='Photography', video='Video', documents='Documents and decks').items(): W(f'pages/{i}.txt', f'# {t}\n> Coming soon.\n')
legend = "Rules marked DECIDED or BUILT are fixed: follow them. PROPOSED means a suggestion that is not final: use it for drafts and say so. OPEN means undecided: ask, do not guess. NEVER means leave it out."
def shift(s): return re.sub(r'^(#+ )', r'#\1', re.sub(r'\]\((\w+)\.md\)', r']', s), flags=re.M)
def unlink(s): return re.sub(r'\[([^\]]+)\]\((?!http)[^)]+\)', r'\1', s)
full = f"# Opalink brand system\n\nVersion {T['version']}, updated 26 December 2026. From https://docs.opalink.ai\n\n{legend}\nWhere a number here and tokens.json disagree, tokens.json wins.\n\n" + '\n'.join(re.sub(r'^(#+ )', r'#\1', unlink(md_page(by[i])), flags=re.M) for i in order) + '\n## Design tokens\n\n```json\n' + json.dumps(T, indent=1) + '\n```\n'
W('opalink-brand.txt', full)
W('opalink-enterprise.txt', '# Opalink Enterprise\n\nHow to use, set up and build on Opalink Enterprise. From https://docs.opalink.ai\n\n' + '\n'.join(re.sub(r'^(#+ )', r'#\1', unlink(md_page(enterprise.for_text(by[i]))), flags=re.M) for i in enterprise.PAGES))
W('opalink-brand-short.txt', open(R + '/kit/short.md').read())
W('tokens.json', json.dumps(T, indent=2))
css = [':root {', '  color-scheme: light;'] + [f'  --op-{k}: {v["value"]};' for g in ('color', 'gradient', 'bloom') for k, v in T[g].items()]
st = T['type']['styles']; css.append('  --op-font: Inter, -apple-system, "Helvetica Neue", Arial, sans-serif;')
for k, v in st.items(): css.append(f'  --op-{k}: {v["weight"]} {v["desktop"].replace("/", "px/")}px var(--op-font);\n  --op-{k}-tracking: {v["tracking"]};')
sp = T['space']; css += [f'  --op-space-{n}: {n}px;' for n in sp['steps']] + [f'  --op-column: {sp["column"]}px;'] + [f'  --op-{k}: {sp[j]["desktop"]}px;' for k, j in (('gap', 'gap'), ('margin', 'margin'), ('section', 'section'), ('head', 'headingToContent'))]
css += ['  --op-radius: 20px;', f'  --op-ease: {T["motion"]["ease"]};', '}', '@media (max-width: 768px) {', '  :root {'] + [f'    --op-{k}: {v["weight"]} {v["phone"].replace("/", "px/")}px var(--op-font);' for k, v in st.items()] + [f'    --op-{k}: {sp[j]["phone"]}px;' for k, j in (('gap', 'gap'), ('margin', 'margin'), ('section', 'section'), ('head', 'headingToContent'))] + ['    --op-radius: 24px;', '  }', '}']
css += ['@font-face { font-family: Inter; font-weight: 400; font-display: swap; src: url(fonts/inter-regular.woff2) format("woff2"); }', '@font-face { font-family: Inter; font-weight: 600; font-display: swap; src: url(fonts/inter-semibold.woff2) format("woff2"); }',
 '/* the continuous corner: add class op-corner to any box */', '.op-corner { border-radius: var(--op-radius); }', '@supports (corner-shape: superellipse(1.7)) { .op-corner { border-radius: calc(var(--op-radius) * 1.528); corner-shape: superellipse(1.7); } }']
W('tokens.css', '/* Opalink design tokens. Made from tokens.json, do not edit by hand. */\n' + '\n'.join(css) + '\n')
W('llms.txt', f"# Opalink brand system\n\n> Brand and design system for Opalink, which builds private AI infrastructure for large companies.\n\n{legend}\n\n## Start here\n\n- [Whole system in one file](https://docs.opalink.ai/opalink-brand.txt)\n- [One page version](https://docs.opalink.ai/opalink-brand-short.txt)\n- [Design tokens](https://docs.opalink.ai/tokens.json)\n- [Tokens as CSS](https://docs.opalink.ai/tokens.css)\n- [Gradient code](https://docs.opalink.ai/opalink-gradient.js)\n- [Explainer drawings, styles](https://docs.opalink.ai/figures.css)\n- [Explainer drawings, code](https://docs.opalink.ai/figures.js)\n\n## Pages\n\n" + ''.join(f"- [{by[i]['title']}](https://docs.opalink.ai/pages/{i}.txt): {by[i]['lead']}\n" for i in order) + "\n## Opalink Enterprise\n\n- [Every page in one file](https://docs.opalink.ai/opalink-enterprise.txt)\n" + ''.join(f"- [{by[i]['title']}](https://docs.opalink.ai/pages/{i}.txt): {by[i]['lead']}\n" for i in enterprise.PAGES))
for a in ('opalink-gradient.js', 'docs.css', 'docs.js', 'maker.js', 'signature.js', 'figures.css', 'figures.js', 'library.css', 'library.js', 'enterprise.css', 'enterprise.js'): W(a, open(f'{R}/kit/{a}').read())
from collections import Counter
print(len(pages), 'pages', dict(Counter(WORD[r['s']] for r in rules)))
