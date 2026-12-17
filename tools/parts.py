# Общие SVG-части и шаблоны. Все иллюстрации векторные, нарисованы для проекта.

SPRITE = '''<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>
<symbol id="i-spark" viewBox="0 0 40 40"><path d="M20 1C21.5 13 27 18.5 39 20 27 21.5 21.5 27 20 39 18.5 27 13 21.5 1 20 13 18.5 18.5 13 20 1Z" fill="currentColor"/></symbol>
<symbol id="i-arrow" viewBox="0 0 24 24"><path d="M4 12h15m-6-6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="i-down" viewBox="0 0 24 24"><path d="M12 4v15m-6-6 6 6 6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="i-user" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4.5" fill="currentColor"/><path d="M3.5 21c.6-5 4-7 8.5-7s7.900 2 8.500 7Z" fill="currentColor"/></symbol>
<symbol id="i-phone" viewBox="0 0 24 24"><path d="M6.500 3 9.500 3.500 10.800 8 8.800 9.600c1.200 2.600 3 4.400 5.600 5.600l1.600-2 4.500 1.300.5 3c-.2 1.600-1.400 2.700-3.200 2.700C10 20.200 3.800 14 3.800 6.200 3.800 4.400 4.900 3.200 6.500 3Z" fill="currentColor"/></symbol>
<symbol id="i-mail" viewBox="0 0 24 24"><path d="M2.500 5h19v14h-19z" fill="currentColor"/><path d="m3 6 9 7 9-7" fill="none" stroke="#FBF3E3" stroke-width="1.800"/></symbol>
<symbol id="i-cal" viewBox="0 0 24 24"><path d="M3 5h18v16H3z" fill="currentColor"/><path d="M3 9.500h18" stroke="#FBF3E3" stroke-width="1.500"/><path d="M7.500 2.500v4M16.500 2.500v4" stroke="currentColor" stroke-width="2"/><g fill="#FBF3E3"><rect x="6" y="12" width="3" height="3"/><rect x="10.500" y="12" width="3" height="3"/><rect x="15" y="12" width="3" height="3"/><rect x="6" y="16.500" width="3" height="3"/><rect x="10.500" y="16.500" width="3" height="3"/></g></symbol>
<symbol id="i-brief" viewBox="0 0 24 24"><path d="M3 8h18v12H3z" fill="currentColor"/><path d="M8.500 8V5.500h7V8" fill="none" stroke="currentColor" stroke-width="2"/><path d="M3 13h18" stroke="#FBF3E3" stroke-width="1.500"/></symbol>
<symbol id="i-chat" viewBox="0 0 24 24"><path d="M12 3C6.800 3 3 6.300 3 10.500c0 2.200 1 4.100 2.700 5.400L5 20.500l4.400-2.100c.8.200 1.700.3 2.600.3 5.200 0 9-3.300 9-7.600S17.200 3 12 3Z" fill="currentColor"/><g fill="#FBF3E3"><circle cx="8" cy="10.800" r="1.200"/><circle cx="12" cy="10.800" r="1.200"/><circle cx="16" cy="10.800" r="1.200"/></g></symbol>
<symbol id="i-plane" viewBox="0 0 24 24"><path d="M21.500 3 2.500 10.500l5.500 2L10 20l3-4 4.500 3.500Z" fill="currentColor"/></symbol>
<symbol id="i-pin" viewBox="0 0 24 24"><path d="M12 2.500c-4 0-7 3-7 7 0 5 7 12 7 12s7-7 7-12c0-4-3-7-7-7Zm0 9.500a2.500 2.500 0 1 1 0-5 2.500 2.500 0 0 1 0 5Z" fill="currentColor"/></symbol>
<symbol id="i-map" viewBox="0 0 24 24"><path d="M3 6.500 9 4l6 2.500L21 4v13.500L15 20l-6-2.500L3 20Z" fill="currentColor"/></symbol>
<symbol id="i-ticket" viewBox="0 0 24 24"><path d="M2.500 6h19v4a2 2 0 0 0 0 4v4h-19v-4a2 2 0 0 0 0-4Z" fill="currentColor"/></symbol>
<symbol id="i-vk" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" fill="currentColor"/><text x="12" y="16.500" text-anchor="middle" font-size="10.500" font-weight="700" fill="#FBF3E3" font-family="Georgia,serif">ВК</text></symbol>
<symbol id="i-snow" viewBox="0 0 48 48"><g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M24 5v38M7.500 14.500l33 19M7.500 33.500l33-19"/><path d="m19 8 5 5 5-5M19 40l5-5 5 5M6 20l7 2-2 7M42 28l-7-2 2-7M42 20l-7 2 2 7M6 28l7-2-2-7"/></g></symbol>
<symbol id="i-tree" viewBox="0 0 48 48"><path d="M24 3 33 16h-5l9 13H27v11h-6V29H11l9-13h-5Z" fill="currentColor"/><circle cx="19" cy="22" r="1.600" fill="#8C0902"/><circle cx="29" cy="27" r="1.600" fill="#8C0902"/></symbol>
<symbol id="i-heart" viewBox="0 0 48 48"><path d="M24 42C6 29 3 17 10.500 11 17 6.500 22.500 10 24 14 25.500 10 31 6.500 37.500 11 45 17 42 29 24 42Z" fill="currentColor"/></symbol>
<symbol id="i-tulip" viewBox="0 0 48 48"><path d="M24 6C15.500 10.500 13 21 17.500 28c2.500 3.500 10.500 3.500 13 0C35 21 32.500 10.500 24 6Z" fill="currentColor"/><path d="M24 30v15" stroke="currentColor" stroke-width="3.500" fill="none"/><path d="M24 42C17 41 12 35 12 29c7 1 12 5 12 13ZM24 42c7-1 12-7 12-13-7 1-12 5-12 13Z" fill="currentColor"/></symbol>
<symbol id="i-sun" viewBox="0 0 48 48"><circle cx="24" cy="24" r="9" fill="currentColor"/><g stroke="currentColor" stroke-width="3.500" stroke-linecap="round"><path d="M24 4v6M24 38v6M4 24h6M38 24h6M9.900 9.900l4.200 4.200M33.900 33.900l4.200 4.200M9.900 38.100l4.200-4.200M33.900 14.100l4.200-4.200"/></g></symbol>
<symbol id="i-leaf" viewBox="0 0 48 48"><path d="M8 40C5 20 18 6 42 6c0 24-12 38-34 34Z" fill="currentColor"/><path d="M10 38C20 26 28 20 36 14" stroke="#FBF3E3" stroke-width="2" fill="none"/></symbol>
<symbol id="i-cap" viewBox="0 0 48 48"><path d="M24 9 46 19 24 29 2 19Z" fill="currentColor"/><path d="M11 25v8c6 5 20 5 26 0v-8l-13 6Z" fill="currentColor"/><path d="M42 21v13" stroke="currentColor" stroke-width="2.500"/><circle cx="42" cy="36" r="2.500" fill="currentColor"/></symbol>
<symbol id="i-reel" viewBox="0 0 48 48"><circle cx="24" cy="24" r="20" fill="currentColor"/><g fill="#FBF3E3"><circle cx="24" cy="24" r="3.500"/><circle cx="24" cy="12" r="4.500"/><circle cx="24" cy="36" r="4.500"/><circle cx="12" cy="24" r="4.500"/><circle cx="36" cy="24" r="4.500"/></g></symbol>
<symbol id="i-star" viewBox="0 0 48 48"><path d="m24 3 6.500 14 15 1.800-11 10.200 3 15L24 36.500 10.500 44l3-15L2.500 18.800 17.500 17Z" fill="currentColor"/></symbol>
<symbol id="i-bell" viewBox="0 0 48 48"><path d="M24 5c-8 0-11 7-11 15 0 9-4 11-5 14h32c-1-3-5-5-5-14 0-8-3-15-11-15Z" fill="currentColor"/><path d="M19 38a5 5 0 0 0 10 0Z" fill="currentColor"/></symbol>
<symbol id="i-maple" viewBox="0 0 48 48"><path d="m24 3 4 10 7-4-2 10 10 1-8 7 4 8-9-2-2 9-4-2-4 2-2-9-9 2 4-8-8-7 10-1-2-10 7 4Z" fill="currentColor"/><path d="M24 44V28" stroke="#FBF3E3" stroke-width="2"/></symbol>
<symbol id="i-pumpkin" viewBox="0 0 48 48"><path fill-rule="evenodd" fill="currentColor" d="M24 11C10 8 3 17 4 28c1 10 9 14 20 14s19-4 20-14c1-11-6-20-20-17ZM13 20h7l-3.500 7ZM28 20h7l-3.500 7ZM13 32l4 3 4-2 3 2 3-2 4 2 4-3-3 6H16Z"/><path d="M22 3h4v8h-4Z" fill="currentColor"/></symbol>
<symbol id="i-gift" viewBox="0 0 64 64"><rect x="8" y="24" width="48" height="12" rx="2" fill="currentColor"/><rect x="12" y="36" width="40" height="22" fill="currentColor"/><path d="M32 24v34" stroke="#FBF3E3" stroke-width="5"/><path d="M32 24c-4-12-18-12-16-5 1 4 10 5 16 5Zm0 0c4-12 18-12 16-5-1 4-10 5-16 5Z" fill="none" stroke="currentColor" stroke-width="4"/></symbol>
<symbol id="i-clap" viewBox="0 0 64 64"><path d="M6 24h52v32H6Z" fill="currentColor"/><path d="m8 10 48-7 3 12-48 7Z" fill="currentColor"/><path d="M14 8l8 10M26 6l8 10M38 4l8 10" stroke="#FBF3E3" stroke-width="4"/><path d="M6 24h52v8H6Z" fill="#FBF3E3" opacity=".25"/><path d="m32 33 3 7 7.500.6-5.700 4.900 1.800 7.300L32 49l-6.600 3.800 1.800-7.300-5.700-4.900 7.500-.6Z" fill="#FBF3E3"/></symbol>
<symbol id="i-popcorn" viewBox="0 0 64 80"><g stroke="#8C0902" stroke-width="1.500"><circle cx="18" cy="22" r="9" fill="#FFF8E6"/><circle cx="31" cy="15" r="10" fill="#FFF8E6"/><circle cx="45" cy="20" r="9" fill="#FFF8E6"/><circle cx="24" cy="29" r="8" fill="#FFF3D6"/><circle cx="38" cy="29" r="8" fill="#FFF3D6"/></g><path d="M9 30h46l-5 46H14Z" fill="#fff" stroke="#8C0902" stroke-width="2"/><path d="M17 30l1.500 46h-4.500Zm10 0 1 46h-5Zm10 0-1 46h5Zm10 0-2 46h4.500Z" fill="#C4322A"/><path d="M9 30h46" stroke="#8C0902" stroke-width="3"/></symbol>
</defs></svg>'''

def icon(name, cls="", size=None):
    s = f' width="{size}" height="{size}"' if size else ''
    c = f' class="{cls}"' if cls else ''
    return f'<svg{c}{s} aria-hidden="true" focusable="false"><use href="#i-{name}"/></svg>'

LOGO = '''<svg viewBox="0 0 84 54" aria-hidden="true" focusable="false"><ellipse cx="40" cy="42" rx="31" ry="8" fill="#FBF3E3" stroke="currentColor" stroke-width="2"/><ellipse cx="40" cy="41" rx="19" ry="4.500" fill="none" stroke="currentColor" stroke-width="1.500"/><path d="M14 36C8 20 22 8 40 14c12 4 22 2 30-6l2 9c-9 8-20 9-34 5-9-3-17 1-17 10Z" fill="currentColor"/><g fill="#FBF3E3"><rect x="22" y="15" width="4" height="5" transform="rotate(-24 24 17)"/><rect x="31" y="14" width="4" height="5" transform="rotate(-6 33 16)"/><rect x="42" y="17" width="4" height="5" transform="rotate(10 44 19)"/><rect x="53" y="17" width="4" height="5" transform="rotate(14 55 19)"/><rect x="63" y="12" width="4" height="5" transform="rotate(-32 65 14)"/></g><path d="m6 10 1.200 3 3 1.200-3 1.200L6 18.400 4.800 15.400 1.800 14.200l3-1.200ZM72 28l1 2.500 2.500 1-2.500 1L72 35l-1-2.500-2.500-1 2.500-1Z" fill="currentColor"/></svg>'''

def film_wave(d, w=62, core=42, sw=None, vb="0 0 600 300", anim=True):
    """Киноплёнка вдоль кривой: широкая полоса + перфорация по краям."""
    cls = 'fw-perf' if anim else 'fw-perf" style="animation:none'
    return (f'<svg viewBox="{vb}" aria-hidden="true" focusable="false">'
            f'<path class="fw-band" d="{d}" stroke-width="{w}"/>'
            f'<path class="{cls}" d="{d}" stroke-width="{w}"/>'
            f'<path class="fw-core" d="{d}" stroke-width="{core}"/>'
            f'<path class="fw-frame" d="{d}" stroke-width="{core-14}"/></svg>')

def sparkles(items):
    out = ''
    for x, y, s in items:
        out += f'<svg class="spark" x="{x}" y="{y}" width="{s}" height="{s}" viewBox="0 0 40 40"><path d="M20 1C21.500 13 27 18.500 39 20 27 21.500 21.500 27 20 39 18.500 27 13 21.500 1 20 13 18.500 18.500 13 20 1Z"/></svg>'
    return out

TL = film_wave("M -30 210 C 60 170 90 60 210 55 S 400 120 470 40 S 560 -10 640 -30", vb="0 0 600 260")
BR = film_wave("M 640 70 C 540 40 480 170 360 205 S 160 230 90 290 S 20 330 -30 350", vb="0 0 620 340")

PLATE = '''<svg viewBox="0 0 380 240" aria-hidden="true" focusable="false">
<ellipse cx="180" cy="190" rx="190" ry="52" fill="#EBD9B8" stroke="var(--strip)" stroke-width="3"/>
<ellipse cx="180" cy="178" rx="170" ry="44" fill="#FBF3E3" stroke="var(--strip)" stroke-width="4"/>
<ellipse cx="180" cy="178" rx="120" ry="28" fill="none" stroke="var(--strip)" stroke-width="3" opacity=".7"/>
<path class="fw-core" d="M -10 118 C 60 112 120 150 200 205 S 300 230 330 236" stroke-width="64" style="stroke:var(--strip)"/>
<path class="fw-perf" d="M -10 118 C 60 112 120 150 200 205 S 300 230 330 236" stroke-width="64" style="stroke:var(--paper)"/>
<path class="fw-core" d="M -10 118 C 60 112 120 150 200 205 S 300 230 330 236" stroke-width="44"/>
<path d="M 52 42c8-22 28-30 40-32-2 18-16 32-40 32Zm20-4c14 4 26 18 28 30-14-2-26-12-28-30Z" fill="#6B6F4E"/></svg>'''

def popcorn_cluster(cls="float"):
    return f'''<svg class="{cls}" viewBox="0 0 70 56" aria-hidden="true" focusable="false"><g stroke="var(--strip)" stroke-width="2" fill="#FFF8E6"><circle cx="20" cy="30" r="12"/><circle cx="38" cy="22" r="13"/><circle cx="52" cy="34" r="11"/><circle cx="34" cy="40" r="11"/></g><g fill="var(--gold)" opacity=".85"><circle cx="30" cy="20" r="2.500"/><circle cx="48" cy="32" r="2.200"/><circle cx="18" cy="32" r="2"/></g></svg>'''

DECOR_FULL = '''<div class="deco d-tl" aria-hidden="true">%(TL)s</div>
<div class="deco d-br" aria-hidden="true">%(BR)s</div>
<div class="deco d-bl" aria-hidden="true">%(PLATE)s
<div style="position:absolute;left:62%%;bottom:6%%;width:19%%">%(P1)s</div>
<div style="position:absolute;left:84%%;bottom:30%%;width:16%%">%(P2)s</div>
<div style="position:absolute;left:96%%;bottom:4%%;width:11%%">%(P3)s</div></div>
<span class="dots l" aria-hidden="true"></span><span class="dots r" aria-hidden="true"></span>''' % dict(TL=TL, BR=BR, PLATE=PLATE, P1=popcorn_cluster("float"), P2=popcorn_cluster("float d2"), P3=popcorn_cluster("float d3"))

NAV = [("index.html","Главная"),("seasonal.html","Сезонные предложения"),("faq.html","Вопросы"),("partners.html","Работа / Партнёрам")]

def header(current, book_href="index.html#booking"):
    links = ''.join(f'<a href="{h}"{" aria-current=\"page\"" if h==current else ""}>{t}</a>' for h,t in NAV)
    dr = ''.join(f'<a href="{h}">{t}</a>' for h,t in NAV)
    return f'''<header class="hdr" id="top">
<a class="logo" href="index.html" aria-label="Кадр в тарелке — на главную">{LOGO}<b>Кадр<br>в тарелке</b></a>
<nav class="nav" aria-label="Основная навигация">{links}</nav>
<a class="btn" href="{book_href}">Забронировать</a>
<button class="burger" type="button" aria-label="Открыть меню" aria-expanded="false" aria-controls="drawer"><svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"/></svg></button>
</header>
<div class="drawer" id="drawer" hidden><nav aria-label="Меню">
<button class="close" type="button" aria-label="Закрыть меню">&times;</button>{dr}
<a href="index.html#booking">Забронировать вечер</a><a href="certificate.html">Подарочный сертификат</a><a href="coming-soon.html">Контакты</a>
<p class="sub">Учебный проект. Заведение пока не открыто.</p></nav></div>'''

LEGAL = [("Пользовательское соглашение"),("Правила обработки данных"),("Политика конфиденциальности"),("Правила возврата"),("Лицензии и права на показ")]
def footer(full=False):
    if full:
        leg = ''.join(f'<a href="coming-soon.html" title="Документ в разработке">{t}</a>' for t in LEGAL)
        return f'''<footer class="foot" id="legal"><div class="legal" aria-label="Правовая информация">{leg}</div>
<nav aria-label="Нижняя навигация" style="margin-top:10px"><a href="index.html">Главная</a><a href="seasonal.html">Сезонные предложения</a><a href="faq.html">Вопросы</a><a href="partners.html">Работа / Партнёрам</a><a href="coming-soon.html">Контакты</a></nav>
<p class="note" style="margin:10px auto">Реквизиты, контакты и соцсети появятся позже. <!-- TODO: document --></p>
<p class="edu">Учебный проект. Заведение пока не открыто.</p></footer>'''
    return '''<footer class="foot"><nav aria-label="Нижняя навигация"><a href="index.html">Главная</a><a href="seasonal.html">Сезонные предложения</a><a href="faq.html">Вопросы</a><a href="partners.html">Работа / Партнёрам</a><a href="coming-soon.html">Политика конфиденциальности</a><a href="coming-soon.html">Пользовательское соглашение</a><a href="coming-soon.html">Контакты</a></nav>
<p class="edu">Учебный проект. Заведение пока не открыто.</p></footer>'''
