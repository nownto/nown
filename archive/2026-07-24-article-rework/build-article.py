#!/usr/bin/env python3
"""Build nown-article.html (the long-form companion) from ARTICLE.md.

Reuses the whitepaper HTML shell (head, styles, design tokens, topbar, theme JS),
renders the 19 sections with their subsections and display formulas, places the six
built figures by topic, and embeds the six interactive simulations at section 19.

Usage: build-article.py
"""
import re, os, json, html

ROOT = os.path.dirname(os.path.abspath(__file__))
SP = os.path.join(ROOT, 'build')  # sim sources live in the repo (relocated 2026-07-20 from a stale temp path; reproducible, single-source)

# Figures FROZEN 2026-07-20 with the sims: the built figures encode the OLD burn/tenure model and its
# section numbering, so none is placed until they are regenerated for the finalized protocol. The article
# stands on prose. To restore, repopulate this map {figure-id: new-section-number} once figures are rebuilt.


def enc(t):
    return (t.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;').replace("'", '&rsquo;'))


# Footnotes: [^id] markers in the prose become click/hover popups; [^id]: text lines define them.
_FN = {}


def _fn_markup(word, fid):
    if fid not in _FN:
        return f'{word}[^{fid}]'
    n, text = _FN[fid]
    return (f'<span class="fnw"><button type="button" class="fnterm" aria-expanded="false">{word}'
            f'<sup class="fnnum">{n}</sup></button>'
            f'<span class="fnpop" role="note">{enc(text)}</span></span>')


# A footnote anchors to the whole TERM, never the last word before the marker.
# Niko, 2026-07-22: "block time" takes the note, not "time".
ANCHOR_WORDS = {'blocktime': 2, 'dot': 2, 'pgt': 3, 'vdf': 3, 'karma': 1, 'oracle': 1,
                'quorum': 1, 'steward': 1, 'seal': 1, 'key': 1, 'pgp': 1, 'web': 1}


def _anchor_sub(m):
    phrase, fid = m.group(1), m.group(2)
    n = ANCHOR_WORDS.get(fid, 1)
    words = phrase.split()
    if len(words) < n:
        return _fn_markup(phrase, fid)
    lead = words[:-n]
    head = (' '.join(lead) + ' ') if lead else ''
    return head + _fn_markup(' '.join(words[-n:]), fid)


ANCHOR_RE = r'((?:[^\s<>]+ ){0,3}[^\s<>]+)\[\^(\w+)\]'


def extract_footnotes(md):
    defs = dict(re.findall(r'(?m)^\[\^(\w+)\]:[ \t]*(.+)$', md))
    md = re.sub(r'(?m)^\[\^\w+\]:[ \t]*.+\n?', '', md)
    _FN.clear()
    seen = []
    for mm in re.finditer(r'\[\^(\w+)\]', md):
        fid = mm.group(1)
        if fid in defs and fid not in seen:
            seen.append(fid)
    for n, fid in enumerate(seen, 1):
        _FN[fid] = (n, defs[fid])
    return md


def is_math(p):
    return ('=' in p and len(p) < 130 and '\n' not in p
            and p.count(' ') < 22 and not p.rstrip().endswith(('.', ':', ',')))


def render_paragraph(p):
    p = re.sub(r'\s+', ' ', p.strip())
    if is_math(p):
        return f'      <p class="math">{enc(p)}</p>'
    # markdown links [text](url) survive escaping and become anchors
    links = []

    def _stash(m):
        links.append((m.group(1), m.group(2)))
        return f'\x00LINK{len(links) - 1}\x00'

    p = re.sub(r'\[([^\]]+)\]\((https?://[^)]+|[\w./-]+\.html)\)', _stash, p)
    # bold and italic passthrough
    body = enc(p)
    for i, (text, url) in enumerate(links):
        tgt = '' if not url.startswith('http') else ' target="_blank" rel="noopener noreferrer"'
        body = body.replace(f'\x00LINK{i}\x00', f'<a href="{url}"{tgt}>{enc(text)}</a>')
    body = re.sub(r'\*\*(.+?)\*\*', r'<b>\1</b>', body)
    body = re.sub(r'\*(.+?)\*', r'<i>\1</i>', body)
    body = re.sub(ANCHOR_RE, _anchor_sub, body)
    body = re.sub(r'\[\^(\w+)\]', lambda m: _fn_markup('', m.group(1)), body)
    return f'      <p>{body}</p>'


def parse_article(md):
    title = next(l[2:].strip() for l in md.split('\n') if l.startswith('# '))
    subtitle = ''
    ms = re.search(r'^### (.+)$', md, re.M)
    if ms:
        subtitle = re.sub(r'[*]', '', ms.group(1)).strip()
    abs_m = re.search(r'## Abstract\s*\n(.*?)(?=\n## )', md, re.S)
    abstract = [p.strip() for p in re.split(r'\n\n+', abs_m.group(1).strip()) if p.strip()]
    secs = []
    for m in re.finditer(r'## (\d+)\. (.+?)\n(.*?)(?=\n## \d+\. |\n## References|\Z)', md, re.S):
        num, ttl, body = int(m.group(1)), m.group(2).strip(), m.group(3)
        # split into intro paragraphs + subsections
        blocks = []
        pos = 0
        for sm in re.finditer(r'### (.+)', body):
            pre = body[pos:sm.start()].strip()
            if pre:
                blocks.append(('paras', pre))
            blocks.append(('sub', sm.group(1).strip()))
            pos = sm.end()
        tail = body[pos:].strip()
        if tail:
            blocks.append(('paras', tail))
        if not blocks:
            blocks = [('paras', body.strip())]
        secs.append((num, ttl, blocks))
    close_m = re.search(r'## Closing\s*\n(.*?)(?=\n## )', md, re.S)
    closing = [p.strip() for p in re.split(r'\n\n+', close_m.group(1).strip())] if close_m else []
    ref_m = re.search(r'## References\s*\n(.*?)(?=\n---|\Z)', md, re.S)
    refs = []
    if ref_m:
        for rl in ref_m.group(1).strip().split('\n'):
            rm = re.match(r'^\d+\.\s+(.+)', rl.strip())
            if rm:
                refs.append(rm.group(1).strip())
    return title, subtitle, abstract, secs, closing, refs


def render_paras(text):
    out = []
    for p in re.split(r'\n\n+', text):
        p = p.strip()
        if not p:
            continue
        # carousel markers: CAROUSEL-START <id> ... CARD :: title :: body ... CAROUSEL-END
        if p.startswith('CAROUSEL-START'):
            cid = p.split()[1] if len(p.split()) > 1 else 'c'
            out.append(f'      <div class="carousel" id="car-{cid}" tabindex="0">')
            continue
        if p.startswith('CAROUSEL-END'):
            out.append('      </div>')
            continue
        cm = re.match(r'^CARD\s*::\s*(.+?)\s*::\s*(.+)$', p, re.S)
        if cm:
            body = render_paragraph(cm.group(2)).strip()
            out.append('        <article class="card">')
            out.append(f'          <h3>{enc(cm.group(1))}</h3>')
            out.append(f'          {body}')
            out.append('        </article>')
            continue
        # inline figure: "FIGURE <id> :: <caption>" -> read figures/<id>.svg
        fm = re.match(r'^FIGURE\s+([\w-]+)\s*::\s*(.+)$', p, re.S)
        if fm:
            svg = open(os.path.join(ROOT, 'figures', fm.group(1) + '.svg')).read().strip()
            cap = re.sub(r'\s+', ' ', fm.group(2).strip())
            out.append('      <figure class="wpfig">')
            out.append(f'        <div class="fig-frame">{svg}</div>')
            out.append(f'        <figcaption>{enc(cap)}</figcaption>')
            out.append('      </figure>')
            continue
        # bullet list?
        if all(l.strip().startswith(('- ', '* ')) for l in p.split('\n') if l.strip()):
            out.append('      <ul>')
            for l in p.split('\n'):
                if l.strip():
                    out.append(f'        <li>{enc(re.sub(r"^[-*] ", "", l.strip()))}</li>')
            out.append('      </ul>')
        else:
            out.append(render_paragraph(p))
    return out


def build():
    md = extract_footnotes(open(os.path.join(ROOT, 'ARTICLE.md')).read())
    title, subtitle, abstract, secs, closing, refs = parse_article(md)
    shell = open(os.path.join(ROOT, 'nown-whitepaper.html')).read()

    # Simulations FROZEN 2026-07-20 (Niko: leave them out until the protocol is nailed down).
    # Sources kept in build/sim-*.txt; to restore, uncomment the three reads below.
    sim_css = sim_markup = sim_js = ''
    # sim_css = open(os.path.join(SP, 'sim-css.txt')).read()
    # sim_markup = open(os.path.join(SP, 'sim-markup.html')).read()
    # sim_js = open(os.path.join(SP, 'sim-js.txt')).read()

    # --- head: take shell head, append sim CSS before </style> (last style close in head) ---
    head_end = shell.index('</head>')
    head = shell[:head_end]
    # retarget canonical/og URLs and title to the article
    head = head.replace('nown-whitepaper.html', 'nown-article.html')
    head = re.sub(r'<title>.*?</title>',
                  '<title>Nown &middot; the article</title>', head, flags=re.S)
    head = head[:head.rindex('</style>')] + '\n/* --- embedded simulations --- */\n' + sim_css + \
        '\n#simulations .math{ display:none }\n' + head[head.rindex('</style>'):]
    # math style
    head = head.replace('</style>', ".math{ font-family:var(--mono); text-align:center; font-size:1rem; "
                        "color:var(--ink); margin:1.1rem auto; letter-spacing:.02em }\n"
                        ".subsec{ font-family:var(--serif); font-weight:600; font-size:1.16rem; "
                        "color:var(--ink); margin:2.1rem 0 .3rem; letter-spacing:-.01em }\n"
                        ".wpfig{ margin:2rem 0; }\n"
                        ".carousel{ display:grid; grid-auto-flow:column; grid-auto-columns:min(330px,82%); gap:1rem;"
                        " overflow-x:auto; scroll-snap-type:x mandatory; padding:.4rem .2rem 1.1rem; margin:1.6rem 0;"
                        " scrollbar-width:thin; scrollbar-color:transparent transparent }\n"
                        ".carousel:hover,.carousel:focus-within{ scrollbar-color:color-mix(in srgb,var(--rule-2) 60%,transparent) transparent }\n"
                        ".carousel::-webkit-scrollbar{ height:10px; background:transparent }\n"
                        ".carousel::-webkit-scrollbar-thumb{ background-color:transparent; background-clip:padding-box;"
                        " border:3px solid transparent; border-radius:999px }\n"
                        ".carousel:hover::-webkit-scrollbar-thumb{ background-color:color-mix(in srgb,var(--rule-2) 60%,transparent) }\n"
                        ".card{ scroll-snap-align:start; border:1px solid var(--rule); border-radius:10px; background:var(--paper-2);"
                        " padding:1.15rem 1.25rem; display:flex; flex-direction:column; gap:.45rem }\n"
                        ".card h3{ font-family:var(--serif); font-size:1.06rem; font-weight:600; margin:0; color:var(--ink); letter-spacing:-.01em }\n"
                        ".card p{ font-size:.92rem; line-height:1.52; color:var(--ink-2); margin:0; text-wrap:pretty }\n"
                        ".wpfig .fig-frame svg{ display:block; width:100%; height:auto; max-width:560px; margin:0 auto }\n</style>", 1)

    # --- topbar / brand: reuse from shell (between </head> and <div class="wrap">) ---
    wrap_i = shell.index('<div class="wrap">')
    top = shell[head_end + len('</head>'):wrap_i]
    # brand nav: keep the Whitepaper link pointing to the whitepaper, mark Article as the current page
    top = top.replace('<a href="nown-whitepaper.html" class="bcur" aria-current="page">Whitepaper</a>',
                      '<a href="nown-whitepaper.html">Whitepaper</a>')
    top = top.replace('<a href="nown-article.html">Article</a>',
                      '<a href="nown-article.html" class="bcur" aria-current="page">Article</a>')
    # The article has its own typeset PDF, built from this same source by build-pdf.sh
    # with the same FIGURE markers, so the link points at the artifact rather than at
    # the browser's print dialog. Every other reader control comes through unchanged.
    pdf_btn = (
        '<a class="btn" id="pdfBtn" href="nown-article.pdf" target="_blank" rel="noopener" '
        'title="Open the typeset PDF">\n'
        '      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" '
        'stroke-linecap="round" stroke-linejoin="round"><path d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2'
        'h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2M6 14h12v7H6z"/></svg>\n'
        '      <span class="blab">PDF</span>\n'
        '    </a>')
    top = re.sub(r'<a class="btn" id="pdfBtn".*?</a>', lambda m: pdf_btn, top, count=1, flags=re.S)

    # --- TOC ---
    toc = ['      <li><a href="#abstract"><span class="n">&middot;</span> Abstract</a></li>',
           '      <li class="sepli"><span class="sep"></span></li>']
    for num, ttl, _ in secs:
        toc.append(f'      <li><a href="#s{num}"><span class="n">{num}</span> {enc(ttl)}</a></li>')
    toc.append('      <li class="sepli"><span class="sep"></span></li>')
    toc.append('      <li><a href="#notes"><span class="n">&middot;</span> Notes</a></li>')
    toc.append('      <li><a href="#refs"><span class="n">&middot;</span> References</a></li>')

    # --- title block ---
    titleblock = '''    <section class="title" id="top">
      <p class="eyebrow">Article &middot; v0.1</p>
      <h1 class="name">Nown</h1>
      <p class="thesis">How all of it <b>actually works</b>.</p>
      <p style="margin-top:1.4rem"><a href="nown-whitepaper.html">New here? Start with the whitepaper &rsaquo;</a></p>
    </section>'''

    # --- abstract ---
    parts = [titleblock, '\n    <section class="abstract" id="abstract">', '      <p class="lbl">Abstract</p>']
    for p in abstract:
        parts += render_paras(p)
    parts.append('    </section>')

    # --- sections ---
    for num, ttl, blocks in secs:
        parts.append(f'\n    <section id="s{num}">')
        parts.append(f'      <h2 class="sec"><span class="num">&sect;{num}</span> {enc(ttl)}</h2>')
        for kind, content in blocks:
            if kind == 'sub':
                parts.append(f'      <h3 class="subsec">{enc(content)}</h3>')
            else:
                # strip FIGURE/SIM marker lines
                content = '\n'.join(l for l in content.split('\n') if not l.strip().startswith('FIGURE/SIM'))
                parts += render_paras(content)
        # embed the six interactive sims inside section 19
        if num == 19:
            parts.append('    </section>')
            parts.append('\n' + sim_markup)
            continue
        parts.append('    </section>')

    # --- references ---
    if closing:
        parts.append('\n    <section id="closing" class="closing">')
        for c in closing:
            cls = ' class="exit-links"' if c.startswith('[') else ''
            parts.append(render_paragraph(c).replace('<p>', f'<p{cls}>', 1))
        parts.append('    </section>')

    if _FN:
        parts.append('\n    <section id="notes" class="notes">')
        parts.append('      <details class="endnotes">')
        parts.append(f'        <summary>Notes <span class="cnt">{len(_FN)}</span></summary>')
        parts.append('        <ol class="enlist">')
        for fid, (n, text) in sorted(_FN.items(), key=lambda kv: kv[1][0]):
            parts.append(f'          <li id="en{n}">{enc(text)}</li>')
        parts.append('        </ol>')
        parts.append('      </details>')
        parts.append('    </section>')

    parts.append('\n    <section id="refs" class="refs">')
    parts.append('      <h2 class="sec"><span class="num">&sect;</span> References</h2>')
    parts.append('      <div class="reflist">')
    for i, r in enumerate(refs, 1):
        parts.append(f'        <div class="refrow"><span class="theme">[{i}]</span><span class="src">{enc(r)}</span></div>')
    parts.append('      </div>')
    parts.append('    </section>')

    body_content = '\n'.join(parts)

    # --- assemble: shell wrap through <main>, our content, </main> + footer/scripts ---
    main_open = shell.index('<main>', wrap_i) + len('<main>')
    toc_block = re.sub(r'(<nav class="toc"[^>]*>.*?<ol>\n).*?(\n\s*</ol>)',
                       lambda m: m.group(1) + '\n'.join(toc) + m.group(2),
                       shell[wrap_i:main_open], count=1, flags=re.S)
    footer_i = shell.index('</main>')
    tail = shell[footer_i:]  # </main> ... footer ... scripts ... </html>
    # inject sim JS just before the closing </body>
    tail = tail.replace('</body>', f'<script>\n{sim_js}\n</script>\n</body>', 1)

    out = head + '</head>' + top + toc_block + '\n' + body_content + '\n\n  ' + tail
    open(os.path.join(ROOT, 'nown-article.html'), 'w').write(out)
    print(f'built nown-article.html: {len(secs)} sections, {len(refs)} refs (figures+sims frozen), {len(out):,} bytes')


if __name__ == '__main__':
    build()
