#!/usr/bin/env python3
"""Refresh the crawlable (static) parts of BLOXBURST pages from the data files.

Run from the repo root after changing data/games.json or data/game-guides.json:
    python3 scripts/build_static.py

It updates:
  * every data-stat="games|codes|guides" number (rounded down to hundreds, e.g. 399 -> 300+)
  * index.html  -> Recently Updated Games, Recently Updated Guides (pre-rendered HTML)
  * pages/gamecode.html -> full A-Z game list (pre-rendered HTML)
  * pages/guides.html   -> full game guide list (pre-rendered HTML)
The JavaScript on each page still refreshes these sections in the browser.
"""
import html, json, os, re
from datetime import datetime

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December']

def read_json(rel):
    with open(os.path.join(ROOT, rel), 'rb') as f:
        return json.loads(f.read().decode('utf-8-sig'))

def load(rel):
    with open(os.path.join(ROOT, rel), 'rb') as f:
        b = f.read()
    bom = b.startswith(b'\xef\xbb\xbf')
    s = b.decode('utf-8-sig')
    crlf = '\r\n' in s
    return s.replace('\r\n', '\n'), bom, crlf

def save(rel, s, bom, crlf):
    if crlf:
        s = s.replace('\n', '\r\n')
    with open(os.path.join(ROOT, rel), 'wb') as f:
        f.write((b'\xef\xbb\xbf' if bom else b'') + s.encode('utf-8'))

def fmt(n):
    n = int(n or 0)
    return str(n) if n < 100 else '{:,}+'.format(n // 100 * 100)

def esc(x):
    return html.escape(str(x or ''), quote=True)

def parse_date(v):
    if not v:
        return None
    v = str(v).replace('Z', '')
    for f in ('%Y-%m-%dT%H:%M:%S', '%Y-%m-%dT%H:%M', '%Y-%m-%d', '%B %d, %Y', '%b %d, %Y'):
        try:
            return datetime.strptime(v[:19] if 'T' in v else v, f)
        except ValueError:
            pass
    return None

def put_block(s, name, content):
    pat = re.compile(r'(<!-- STATIC:%s -->).*?(<!-- /STATIC:%s -->)' % (re.escape(name), re.escape(name)), re.S)
    if not pat.search(s):
        raise SystemExit('marker STATIC:%s not found' % name)
    return pat.sub(lambda m: m.group(1) + content + m.group(2), s, count=1)

def put_stats(s, stats):
    for key, val in stats.items():
        s = re.sub(r'(<(\w+)[^>]*\bdata-stat="%s"[^>]*>)[^<]*(</\2>)' % key,
                   lambda m: m.group(1) + val + m.group(3), s)
    return s

games = read_json('data/games.json')
guides = read_json('data/game-guides.json')
stats = {
    'games': fmt(len(games)),
    'codes': fmt(sum(int(g.get('activeCodes') or 0) for g in games)),
    'guides': fmt(len(guides)),
}

# ---- index.html
s, bom, crlf = load('index.html')
s = put_stats(s, stats)
recent = sorted(games, key=lambda g: parse_date(g.get('lastupdate')) or datetime.min, reverse=True)[:16]
cards = []
for g in recent:
    d = parse_date(g.get('lastupdate'))
    ds = '(%s %d %d)' % (MONTHS[d.month - 1], d.day, d.year) if d else ''
    cards.append(
        '<a class="game-link" href="%s"><div class="game-card"><img src="%s" class="game-thumb" alt="%s" loading="lazy">'
        '<div class="game-info"><h3>%s</h3><p><span>Code</span> Release!</p><p class="game-date-display">%s</p></div></div></a>'
        % (esc(g['url']), esc(g['image']), esc(g['name']), esc(g['name']), ds))
s = put_block(s, 'games-row', '\n' + '\n'.join(cards) + '\n')
gs = sorted(guides, key=lambda g: parse_date(g.get('releaseDate')) or datetime.min, reverse=True)
s = put_block(s, 'guides-count', 'Showing %d guide%s' % (len(gs), '' if len(gs) == 1 else 's'))
gcards = []
for g in gs[:9]:
    gcards.append(
        '<a class="home-guide-card" href="%s"><div class="home-guide-img"><img src="%s" alt="%s" loading="lazy">'
        '<span class="home-guide-date">%s</span></div><div class="home-guide-body"><span class="home-guide-tag">%s</span>'
        '<h3>%s</h3><p>%s</p><div class="home-guide-footer"><span class="home-guide-cta">Read Guide ➜</span>'
        '<span class="home-guide-time">⏱️ %s</span></div></div></a>'
        % (esc(g.get('link') or '#'), esc(g.get('thumbnail') or 'Images/FinalLogo.png'), esc(g.get('title')),
           esc(g.get('releaseDate')), esc((g.get('category') or 'GUIDE').upper()), esc(g.get('title') or 'Untitled'),
           esc(g.get('description') or g.get('desc')), esc(g.get('readTime'))))
s = put_block(s, 'guides-grid', '\n' + '\n'.join(gcards) + '\n')
save('index.html', s, bom, crlf)

# ---- pages/gamecode.html
s, bom, crlf = load('pages/gamecode.html')
s = put_stats(s, stats)
letters = ['#'] + [chr(c) for c in range(65, 91)]
groups = {k: [] for k in letters}
for g in games:
    first = (g['name'][:1] or '#').upper()
    groups[first if first in groups and first != '#' and first.isalpha() else '#'].append(g)
nav, secs = [], []
for k in letters:
    items = sorted(groups[k], key=lambda g: g['name'])
    nav.append('<a class="alpha-link%s" href="%s">%s</a>' % ('' if items else ' disabled', '#sec-' + k if items else '#', k))
    if not items:
        continue
    links = []
    for g in items:
        n = int(g.get('activeCodes') or 0)
        links.append('<a class="game-link" href="../%s"><div class="game-card"><img src="../%s" class="game-thumb" alt="%s" loading="lazy">'
                     '<div class="game-info"><h3>%s</h3><p>%s</p></div></div></a>'
                     % (esc(g['url']), esc(g['image']), esc(g['name']), esc(g['name']), '1 Active Code' if n == 1 else '%d Active Codes' % n))
    secs.append('<section class="alpha-section" id="sec-%s"><div class="alpha-head">%s</div><div class="alpha-grid">\n%s\n</div></section>'
                % (k, k, '\n'.join(links)))
s = put_block(s, 'alpha-nav', '\n' + '\n'.join(nav) + '\n')
s = put_block(s, 'alpha-sections', '\n' + '\n'.join(secs) + '\n')
save('pages/gamecode.html', s, bom, crlf)

# ---- pages/guides.html (full guide list)
s, bom, crlf = load('pages/guides.html')
s = put_block(s, 'guides-page-count', str(len(gs)))
pcards = []
for g in gs:
    pcards.append(
        '<a class="game-guide-card" href="%s"><div class="game-guide-img"><img src="../%s" alt="%s" style="width:100%%; height:100%%; object-fit:cover;" loading="lazy">'
        '<span class="game-guide-diff">%s</span></div><div class="game-guide-info"><span class="game-guide-tag">%s</span>'
        '<h3>%s</h3><p>%s</p><div class="game-guide-read"><span>Read Guide ➜</span>'
        '<span class="game-guide-time">⏱️ %s</span></div></div></a>'
        % ('../' + esc(g['link']) if g.get('link') else '#', esc(g.get('thumbnail') or 'Images/FinalLogo.png'), esc(g.get('title')),
           esc(g.get('releaseDate') or 'N/A'), esc((g.get('category') or 'Guide').upper()), esc(g.get('title') or 'Untitled Game'),
           esc(g.get('description') or g.get('desc') or 'No description available.'), esc(g.get('readTime') or 'N/A')))
s = put_block(s, 'guides-page-grid', '\n' + '\n'.join(pcards) + '\n')
save('pages/guides.html', s, bom, crlf)

# ---- other pages with live numbers
for rel in ('Terms-and-Condition/about.html', 'Wiki-Folder/wiki-how-we-check-codes.html'):
    s, bom, crlf = load(rel)
    save(rel, put_stats(s, stats), bom, crlf)

print('games %d -> %s | codes -> %s | guides -> %s' % (len(games), stats['games'], stats['codes'], stats['guides']))
