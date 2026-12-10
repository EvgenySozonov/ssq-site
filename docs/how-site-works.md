# Как устроен сайт: статический HTML, без сборки

С 2026-12-09 сайт — **чистые HTML-страницы в `www/`**, без Astro, без сборки, без Node.
Правка страницы = правка `.html`-файла. CGI-эндпоинт формы не зависит от фреймворка
и работает как раньше.

Прошлый каркас (Astro, `site/`) удалён; история решений — [memory.md](memory.md)
(записи 2026-12-09 и более ранние), исторические доки — [ARCHITECTURE.md](../.planning/codebase/ARCHITECTURE.md)
(частично устарели, см. шапку).

## Карта: URL ↔ файл в www/

| URL | Файл |
|---|---|
| `/` | [www/index.html](../www/index.html) |
| `/services/` | [www/services/index.html](../www/services/index.html) |
| `/services/elektromontazh/` | [www/services/elektromontazh/index.html](../www/services/elektromontazh/index.html) |
| `/services/elektromontazh/<услуга>/` | 5 страниц: щит, разводка, розетки/выключатели, замена проводки, подключение плит/техники |
| `/services/umniy-dom/` | [www/services/umniy-dom/index.html](../www/services/umniy-dom/index.html) |
| `/services/umniy-dom/<услуга>/` | 4 страницы: умный дом под ключ, умные розетки, реле освещения, термостат |
| `/contacts/` | [www/contacts/index.html](../www/contacts/index.html) |
| `/legal/privacy/` | [www/legal/privacy/index.html](../www/legal/privacy/index.html) |
| `/portfolio/` | [www/portfolio/index.html](../www/portfolio/index.html) — вне навигации, noindex (решение 2026-11-17) |
| 404 | **отсутствует** — долг каркаса, см. [qa.md](qa.md) |

Общий хедер/футер **скопирован в каждую страницу** — правка меню = правка всех
16 файлов. Проверка целостности после правок хедера/футера:
`grep -rc "href=\"/services/elektromontazh/" www --include=index.html`

Контактные данные (телефон, endpoint, telegram) — внутри HTML страниц; держать
синхронно на всех.

## Эталоны паттернов

Каждый повторяющийся паттерн имеет **один файл-эталон**: правку сверять с ним,
в другие места переносить копированием, не по памяти. Найти все вхождения:
`grep -rln "<класс>" www --include=index.html`.

| Паттерн | Маркер в HTML | Эталон | Сверять |
|---|---|---|---|
| Hero с фото-доминантой | `.hero`, `.photo-frame` | [../www/index.html](../www/index.html) | wash-фон, hairline-фото, Manrope не жирнее 500 |
| Навигатор направления «Что вы ищете?» + якоря `#<slug>` | `id="<услуга>"` | [../www/services/elektromontazh/index.html](../www/services/elektromontazh/index.html) | surface-банд, 5 якорей услуг, CTA-пиллы |
| Секция-банд Daylight Wash (широкое жёлтое поле) | `.band-day` | [../www/index.html](../www/index.html) (секция «Как идёт работа») | wash только широким бандом, цифры Azeret Mono |
| Тёмный espresso-банд + CTA | `.band-espresso`, `.btn-light` | [../www/index.html](../www/index.html) (закрытие «Обсудим ваш проект?») | текст Porcelain/70 на тёмном, пилл-CTA cream |
| Рулированная смета | `.price-row` | [../www/services/elektromontazh/index.html](../www/services/elektromontazh/index.html) | hairline-линии, цифры Manrope 500 tabular-nums, «по смете» без цифры |
| Карточка | `.card` | [../www/services/index.html](../www/services/index.html) | радиус 10px, hairline-бордер, без теней |
| Конверсионная кнопка | `.btn-primary` | [../www/contacts/index.html](../www/contacts/index.html) | пилл 20px (не 9999), стрелка-карман `::after` |
| Форма заявки | `data-contact-form`, `.field` | [../www/contacts/index.html](../www/contacts/index.html) | underline-поля, honeypot, обязательный чекбокс ПДн — **единственный экземпляр формы** |
| FAQ-аккордеон | разметка FAQ | [../www/contacts/index.html](../www/contacts/index.html) | раскрытие без JS-дёрганий (инлайн-скрипт формы) |
| Caps-мелочёвка «01 //» | `.small-print` | любой из [../www/index.html](../www/index.html) | caps 12px, muted |
| Цена услуги «по смете» | текст «по смете» | [../www/services/elektromontazh/zamena-provodki/index.html](../www/services/elektromontazh/zamena-provodki/index.html) | без цифры до подтверждения цены (честный копирайтинг) |

Хедер/футер — общий для всех 16 страниц (см. выше): правка только по всему
набору, расхождения = баг.

## Форма заявки

- POST на `/cgi-bin/contact.py`: [www/cgi-bin/contact.py](../www/cgi-bin/contact.py)
  (Python 3 stdlib → Telegram Bot API) + [www/cgi-bin/.htaccess](../www/cgi-bin/.htaccess)
- Клиентская валидация — инлайн `<script>` в [www/contacts/index.html](../www/contacts/index.html)
- Контракт (поля, honeypot, rate-limit, 400/502) — скилл `.claude/skills/ssq-form-cgi/SKILL.md`
- Контактные данные на странице — синхронно с CGI-конфигом (секреты — на хостинге, `.env-ssq`)

## Деплой

```
rsync www/ по SSH → docroot Beget
```

Сборка не нужна — содержимое `www/` и есть прод. Гейты, откат, секреты —
скилл `.claude/skills/ssq-deploy-beget/SKILL.md`; проверки — [qa.md](qa.md).

## Запуск локально

```
cd www && python3 -m http.server 8000   # → http://localhost:8000
```

## Правила правок

- Хедер/футер/контакты правятся во всех затронутых страницах — без расхождений.
- Цены: без подтверждённой цифры — «по смете» (правило честного копирайтинга).
- Ссылки на существующие файлы в доках — активные, относительные (правило CLAUDE.md).
