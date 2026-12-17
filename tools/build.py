#!/usr/bin/env python3
"""Сборка статического сайта: подставляет общие части в страницы из src/pages."""
import pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "tools"))
from parts import *

FAQ_MAIN = [
 ("Как забронировать столик?", "<p>На главной странице в разделе «Фильмы и бронирование» выберите зал, фильм, дату, сеанс и стол, затем укажите количество гостей и нажмите «Перейти к оформлению». Дальше заполните анкету. Оплаты в прототипе нет.</p>"),
 ("Есть ли у вас вегетарианские блюда?", "<p>Меню ещё не утверждено, поэтому точный ответ дать нельзя. При оформлении брони можно поставить галочку «Нужны корректировки блюд» и указать, что не добавлять, и на сколько персон. Причину и диагнозы указывать не нужно.</p>"),
 ("Как отменить бронь?", "<p>Правила возврата и сроки отмены пока не утверждены. До запуска отмена и перенос обрабатываются через чат поддержки; он появится вместе с рабочей версией сайта.</p>"),
 ("Можно ли прийти с питомцем?", "<p>Информации пока нет: правила для гостей с животными будут определены вместе с санитарными требованиями к залу. Мы обновим ответ.</p>"),
 ("Работаете ли вы в праздничные дни?", "<p>Режим показов по плану команды — с 16:00 до 23:00, график уточняется. Праздничные программы смотрите на странице <a href=\"seasonal.html\">«Сезонные предложения»</a>.</p>"),
 ("Как оставить отзыв?", "<p>Напишите нам через форму «Обратная связь» рядом. Отзывы на сторонних площадках появятся, когда заведение откроется.</p>"),
]
FAQ_MORE = [
 ("Не пришёл билет или напоминание", "<p>Напишите в чат поддержки на сайте. Мы попросим номер заказа (он указан в чеке при оплате), отправим SMS со ссылкой на оформленный билет и предложим указать другую почту. Это планируемый процесс; в прототипе чат ведёт на страницу «Сайт в разработке».</p>"),
 ("Как исправить почту или телефон?", "<p>Через чат поддержки или форму «Исправить почту или телефон» на этой странице: понадобятся номер заказа, имя оформителя и верные контакты. Заявку обрабатывает дежурный сотрудник.</p>"),
 ("Детский билет", "<p>Да: детский билет до 12 лет включительно стоит на 25% дешевле. С 13 лет — только взрослый билет. Выбор «Взрослый / Детский» есть в анкете бронирования.</p>"),
 ("Как подаются блюда во время фильма?", "<p>Залы организованы так, чтобы официанты были незаметны. Грязную посуду не забирают, под столом есть зоны для неё; у некоторых фильмов предусмотрены короткие паузы на подачу.</p>"),
 ("Можно ли заказать блюда самому?", "<p>Мы показываем кино и предлагаем готовую программу вечера. При оформлении можно поставить галочку «Нужны корректировки» и указать, что не добавлять.</p>"),
 ("Есть ли парковка?", "<p>Открытая парковка рядом, 25 машиномест, только для гостей (учебное допущение).</p>"),
 ("Есть ли акции?", "<p>Да, смотрите страницу <a href=\"seasonal.html\">«Сезонные предложения»</a>. Все условия пока предварительные.</p>"),
]
def acc(items):
    out = ""
    for i, (q, a) in enumerate(items):
        out += f'<div class="acc-i"><button type="button" aria-expanded="false">{q}</button><div class="a"><div>{a}</div></div></div>'
    return out

def sub(tpl, repl):
    for k, v in repl.items():
        tpl = tpl.replace("{{%s}}" % k, v)
    return tpl

ARROW = '<svg class="arrow" aria-hidden="true"><use href="#i-arrow"/></svg>'
COMMON = {"ARROW": ARROW, "SP": '<svg aria-hidden="true"><use href="#i-spark"/></svg>',
          "FAQ_SHORT": acc(FAQ_MAIN[:4]), "FAQ_MAIN": acc(FAQ_MAIN), "FAQ_MORE": acc(FAQ_MORE)}

def shell(fname, title, desc, theme, nav, content, scripts, deco=True, fab=None, full_footer=False, extra="", book_href="index.html#booking"):
    body_attr = f' data-theme="{theme}"' + (f' data-fab="{fab}"' if fab else "")
    sc = "".join(f'<script src="assets/js/{s}" defer></script>' for s in ["config.js", "data.js", "forms.js", "common.js"] + scripts + ["xmas.js"])
    html = f'''<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{title}</title>
<meta name="description" content="{desc}">
<meta name="theme-color" content="#8C0902">
<link rel="icon" href="assets/img/favicon.svg" type="image/svg+xml">
<link rel="preload" href="assets/fonts/PlayfairDisplay.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="assets/fonts/Lora.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="assets/css/main.css">
<link rel="stylesheet" href="assets/css/xmas.css">
<script src="assets/js/xmas-init.js"></script>
<meta property="og:title" content="{title}"><meta property="og:description" content="{desc}"><meta property="og:type" content="website"><meta property="og:locale" content="ru_RU">
<meta name="robots" content="noindex">
</head>
<body{body_attr}>
<a class="skip" href="#main">К содержимому</a>
{SPRITE}
<div class="progress" aria-hidden="true"></div>
<div class="page{' has-deco' if deco else ''}">
{DECOR_FULL if deco else ''}
<div class="ticket">
{header(nav, book_href)}
<main id="main">
{content}
</main>
{footer(full_footer)}
</div>
</div>
{extra}
{sc}
</body>
</html>
'''
    (ROOT / fname).write_text(html, encoding="utf-8")
    print("built", fname)

def page(n):
    return sub((ROOT / "src/pages" / n).read_text(encoding="utf-8"), COMMON)

# главная: добавим data-dot секциям
idx = page("index.html")
labels = {"s1": "Главный экран", "s2": "Концепция", "s3": "Фильмы и бронирование", "s4": "Сертификат", "s5": "Вопросы", "s6": "Карта и адрес", "s7": "Площадки"}
for k, v in labels.items():
    idx = idx.replace(f'id="{k}"', f'id="{k}" data-dot="{v}"', 1)
idx = idx.replace('<div id="s8" aria-hidden="true"></div>', '')
idx = idx.replace('</section>\n', '</section>\n', 1)
shell("index.html", "Кадр в тарелке — кино-застолье в Ростове-на-Дону", "Фильм, ужин и атмосфера — за одну бронь. Учебный проект тематического ресторана «Кадр в тарелке».", "red", "index.html",
      idx, ["booking.js", "certificate.js", "reviews.js"], fab="home", full_footer=True)
# 8-я секция (футер) для точек: пометим footer
t = (ROOT/"index.html").read_text(encoding="utf-8").replace('<footer class="foot" id="legal">', '<footer class="foot" id="s8" data-dot="Юридический блок">')
(ROOT/"index.html").write_text(t, encoding="utf-8")

shell("seasonal.html", "Сезонные предложения — Кадр в тарелке", "Акции, календарь событий и программа лояльности для студентов. Учебный проект «Кадр в тарелке».", "red", "seasonal.html", page("seasonal.html"), ["seasonal.js"], fab="other")
chat = '<a class="chat-btn chat-fab" href="coming-soon.html" aria-label="Чат поддержки"><svg class="pulse" aria-hidden="true"><use href="#i-chat"/></svg>Чат поддержки</a>'
shell("faq.html", "Вопросы и обратная связь — Кадр в тарелке", "Ответы на частые вопросы, форма обратной связи и исправление контактов. Учебный проект.", "navy", "faq.html", page("faq.html"), ["reviews.js"], extra=chat)
shell("partners.html", "Работа / Партнёрам — Кадр в тарелке", "Хотите работать с нами или есть предложение? Оставьте заявку. Учебный проект «Кадр в тарелке».", "green", "partners.html", page("partners.html"), ["partners.js"], fab="other")
qty = "".join(f'<option value="{i}">{i}</option>' for i in range(1, 11))
shell("certificate.html", "Подарочный сертификат — Кадр в тарелке", "Подарочный сертификат на 2 персоны: как выглядит лицевая и оборотная сторона, пакеты и заявка.", "red", "certificate.html", page("certificate.html").replace("%QTY%", qty), ["certificate.js"], fab="other")
shell("booking.html", "Анкета бронирования — Кадр в тарелке", "Анкета для подтверждения брони. Учебный прототип, оплаты нет.", "red", "", page("booking.html"), ["anketa.js"])
shell("coming-soon.html", "Сайт в разработке — Кадр в тарелке", "Сайт в разработке. Мы благодарны за интерес к нашей концепции заведения.", "red", "", page("coming-soon.html"), ["soon.js"], extra="")
# 404
c404 = page("coming-soon.html").replace("Сайт в разработке", "Страница не найдена").replace("Мы благодарны за интерес к нашей концепции заведения. Благодарим!", "Такой страницы нет, но вечер в кино всё равно можно забронировать.")
shell("404.html", "Страница не найдена — Кадр в тарелке", "Страница не найдена", "red", "", c404, ["soon.js"])
