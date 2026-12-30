"""The Opalink Enterprise section of the docs. build.py calls it. Pages are source/sections/30a-enterprise.md to 30q-*.md, pictures are in enterprise/.

Three things you can write in those pages, on top of the usual Markdown:
  {{shot:chat|What the picture shows|The caption under it}}   a screenshot, from enterprise/chat.webp
  {{app:slack|Slack}}                                         an app's logo beside its name, from enterprise/apps/slack.svg
  {{entanswer}}                                               a drawing, from FLOWS below
"""
import html, os, re
import blocks

NAME = 'Opalink Enterprise'
PAGES = ['enterprise', 'entstart', 'entchat', 'entprojects', 'entauto', 'entskills', 'entagents', 'entapps', 'entsettings', 'entadmin', 'entknow', 'entmodels', 'enttools', 'entsecurity', 'entinstall', 'entbuild', 'enthelp']
MENU = dict(enterprise='Overview', entstart='Get started', entauto='Automations', entsettings='Settings and feedback', entadmin='Set up your company', entknow='Company knowledge', entmodels='AI models', enttools='Integrations and bots', entsecurity='Security and privacy', entinstall='Install and update', entbuild='Build on it', enthelp='Fix a problem')

# One card: (small words, what happens, tools, look). A tool is (logo file or None, name). look: '' | 'end' | 'person'
# One step: (card, None) or (card, ('If ...', card)) for a branch below it
FLOWS = dict(
    entanswer=('How one answer is made', [
        (('Start here', 'You ask', [(None, 'Chat')], ''), None),
        (('Opalink', 'Searches your work', [('google-drive', 'Google Drive'), ('slack', 'Slack')], ''), ('If web search is on', ('Opalink', 'Reads the web', [(None, 'Web search')], ''))),
        (('AI model', 'Writes the answer', [('claude', 'Your chosen model')], ''), ('If an action needs approval', ('You', 'Say yes or no', [(None, 'Approval card')], 'person'))),
        (('Done', 'Answer with sources', [], 'end'), None)]),
    entthreads=('How a project shares out a big job', [
        (('Start here', 'Someone asks', [(None, 'Enterprise chat')], ''), None),
        (('Coordinator', 'Splits the job', [(None, 'Up to six threads')], ''), ('If it’s a quick question', ('Coordinator', 'Answers straight away', [(None, 'Enterprise chat')], ''))),
        (('Threads', 'Work side by side', [(None, 'Four at once')], ''), ('If a thread is stuck', ('You', 'Answer its question', [(None, 'Needs you')], 'person'))),
        (('Coordinator', 'Pulls it together', [(None, 'Enterprise chat')], ''), ('If a page should change', ('You', 'Say yes or no', [(None, 'Approval card')], 'person'))),
        (('Done', 'One clear answer', [], 'end'), None)]),
    entrun=('What happens each time an automation runs', [
        (('Start here', 'The time comes', [(None, 'Schedule')], ''), None),
        (('Opalink', 'Reads what it needs', [('gmail', 'Gmail'), ('google-calendar', 'Calendar')], ''), ('If an app is disconnected', ('You', 'Sign in again', [(None, 'Apps')], 'person'))),
        (('AI model', 'Does the job', [('claude', 'Your chosen model')], ''), ('If it wants to send something', ('You', 'Say yes within 24 hours', [('slack', 'Slack')], 'person'))),
        (('Done', 'Answer in a new chat', [], 'end'), None)]),
    entdata=('Where a question goes', [
        (('Start here', 'Your browser', [(None, 'You’re signed in')], ''), None),
        (('Your server', 'Opalink', [(None, 'Passes it on as you')], ''), None),
        (('Your server', 'Finds matching text', [(None, 'Company knowledge')], ''), ('If chat uses an app', ('Outside', 'The app itself', [('slack', 'Slack')], 'person'))),
        (('Outside, or your own', 'The AI model', [('claude', 'Your chosen model')], 'person'), None),
        (('Your server', 'Answer saved', [], 'end'), None)]),
)

def _logo(f): return f'<img class="ent-logo" src="enterprise/apps/{f}.svg" alt="" width="16" height="16">'
def _card(c):
    small, what, tools, look = c
    return f'<div class="ent-card {look}"><small>{small}</small><b>{what}</b>' + ''.join(f'<span>{_logo(f) if f else ""}{n}</span>' for f, n in tools) + '</div>'
def _flow(label, steps):
    return f'<figure class="ent-flow" aria-label="{label}"><ol>' + ''.join('<li>' + _card(c) + (f'<div class="ent-side"><em>{b[0]}</em>{_card(b[1])}</div>' if b else '') + '</li>' for c, b in steps) + f'</ol><figcaption>{label}. A dashed line means it’s waiting on a person, or happens somewhere else.</figcaption></figure>'
def _flow_text(label, steps):
    say = lambda c: f'{c[1]} ({", ".join([c[0]] + [n for _, n in c[2]])})'
    return f'{label}:\n\n' + '\n'.join(f'{i}. {say(c)}.' + (f' {b[0]}: {say(b[1])}.' if b else '') for i, (c, b) in enumerate(steps, 1))
SEARCH = '<form class="ent-find" role="search"><label for="ent-q">Search these docs</label><input id="ent-q" type="search" placeholder="Try “approval” or “share a project”" autocomplete="off"><div class="ent-found" aria-live="polite"></div></form>'
for k, v in FLOWS.items(): blocks.HTML[k] = lambda T, v=v: _flow(*v); blocks.TEXT[k] = _flow_text(*v)
blocks.HTML['entsearch'] = lambda T: SEARCH; blocks.TEXT['entsearch'] = ''

def _shot(m):
    n, alt, cap = m.groups(); assert os.path.exists(os.path.join(os.path.dirname(__file__), '..', 'enterprise', n + '.webp')), n
    return f'<figure class="fig bare ent-shot"><a href="enterprise/{n}.webp" target="_blank" rel="noopener" aria-label="Open this picture full size"><img src="enterprise/{n}.webp" alt="{html.escape(alt)}" width="1920" height="1200" loading="lazy"></a><figcaption>{cap}</figcaption></figure>'
SHOT, APP = re.compile(r'\{\{shot:([\w-]+)\|([^|}]+)\|([^}]+)\}\}'), re.compile(r'\{\{app:([\w-]+)\|([^}]+)\}\}')
def _each(p, fn): return {**p, 'body': [fn(l) if isinstance(l, str) else l for l in p['body']]} if p['id'] in PAGES else p
def for_page(p): return _each(p, lambda l: APP.sub(lambda m: f'<span class="ent-app">{_logo(m[1])}{m[2]}</span>', SHOT.sub(_shot, l)))
def for_text(p): return _each(p, lambda l: APP.sub(r'\2', SHOT.sub(r'(Picture: \2)', l)))
def anchors(pid, h):
    """Gives every heading an address, so search and links can go straight to it."""
    if pid not in PAGES: return h
    n = iter(range(1, 999)); return re.sub(r'<h2>', lambda m: f'<h2 id="{pid}-{next(n)}">', h)
