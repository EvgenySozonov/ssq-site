---
title: "Фото карточек «Как идёт работа» — в цвете по умолчанию, hover только приближает"
author: EvgenySozonov
date: 2026-12-23
branch: main
cost: { minutes: 17, tokens: 3584588 }
id: l-d9afbbb7
scope: repo
status: active
src: agent
touches:
  - www/styles/app.css
  - design-os/product-plan/sections/process-steps/spec.md
  - docs/memory.md
  - www/images/process-osmotr.jpg
  - www/images/process-smeta.jpg
  - www/images/process-montazh.jpg
  - www/images/process-sdacha.jpg
  - design-os/product-plan/preview/process-steps/screenshot-1280-hover.png
  - design-os/product-plan/preview/process-steps/index.html
  - design-os/product-plan/preview/process-steps/screenshot-1280.png
---

## Decided
Владелец (2026-12-24) отменил ч/б-старт у фото-карточек секции: цвет натуральный, без палитровой коррекции; hover оставляет только scale(1.1) и ролл заголовка. Скрим (эспрессо-градиент на карточке) по решению владельца НЕ трогаем, даже если цвет под ним выглядит тёмным: контраст кремового текста важнее насыщенности. Объём правки — прод-CSS + спека/тесты/превью-комментарий + скриншоты превью + запись в логе решений.
Проверять контраст текста, лежащего на фото со скримом, так: снять текстовый слой (`.pflow-body{visibility:hidden}`), сделать кроп карточки — это чистый фон; отдельно снять тот же кроп с текстом; в каждом пикселе, где покрытие штриха ≥0.5, посчитать WCAG-контраст между эффективным цветом текста (cream 84% `--color-bg` поверх фона) и этим же фоном. Отчитываться медианой и минимумом, а не одним числом. Сравнение «до/после» делать инъекцией `page.addStyleTag('.pflow-media{filter:saturate(0)}')` в живую страницу: файлы не меняются, состояние воспроизводится точно.
Проверка «на проде не то» начинается с `git status`, а не с кода: hero-фото было заменено только в рабочем дереве (5824×3264, 4.7 МБ), в git — старый файл, поэтому прод и отдавал старое (`md5 498ec0d1…`, 1024×694).
Тот же случай закрыт восстановлением файла, а не правкой разметки: `git checkout -- www/images/direction-umniy-dom.jpg` вернул его к HEAD (644 072 байт, md5 `ee6e85b7…`, совпадает с продом), карточка `www/services/index.html` грузит 960×640 без 4xx. Удаление было незакоммиченным, поэтому восстановление не потребовало ни коммита, ни изменения HTML.

## Tried and ruled out
- Лёгкий палитровый грейд (saturate ≈0.9 + тёплый слой) — отклонён: владелец хочет честный цвет, риск «грязных» светлых фото.
- Убрать hover-эффекты совсем — отклонён: теряется отклик на десктопе.
- Точечное приглушение только «пёстрых» фото (синяя спецовка) — отклонено: разнобой между карточками одной сетки.
- Перекомпоновка карточки (текст на сплошной эспрессо-плашке, фото сверху без затемнения) — отклонено: это другая композиция и правка разметки; скрим оставлен как есть.
- Считать min по всему прямоугольнику бокса (`getBoundingClientRect` заголовка/описания) — отклонено: даёт 1.5–2.7:1 там, где текста нет (яркие пятна фото между строк), и завышает проблему.
- Оценка «на глаз» по скриншоту и сравнение площадей — отклонено: не воспроизводится и не годится как приёмка.
- PIL/numpy для пикселей — в системном python3 их нет; PNG разбирается stdlib-ом (zlib + распаковка фильтров строк), скрипт ставился в /tmp, не в репо.
- Коммитить замену как есть — отклонено: 4.7 МБ на LCP-элементе; нужен ресайз до ~1920 px.
- Ставить новый кадр без правки alt — отклонено: alt описывает камин, которого на новом кадре нет.

## Watch out
Ч/б-состояние жило только в `@media (hover:hover) and (pointer:fine)` — на тач-устройствах фото уже были цветными, то есть правка выравнивает десктоп с мобилкой, а не меняет всю секцию.

In the code: механика — `www/styles/app.css` (блок `@media (hover:hover) and (pointer:fine)`, правило `.pflow-media{filter:saturate(0)}` и hover `.pflow-card:hover .pflow-media`); эталон — `design-os/product-plan/preview/process-steps/` (тянет прод-CSS); спека — `design-os/product-plan/sections/process-steps/spec.md` таблица состояний и строка про transition; приёмка — `tests.md` п.6; лог — `docs/memory.md` запись 2026-12-24 про v8.
Браузер Playwright MCP держит профиль `~/Library/Caches/ms-playwright-mcp/mcp-chrome-*` и при параллельной сессии отдаёт «Browser is already in use» — тогда запускать playwright из npx-кеша напрямую (пакет `~/.npm/_npx/*/node_modules/playwright`), но версию браузера сверять с `playwright-core/browsers.json`: у разных кешей chromium-сборки 1247/1254/1259, несовпадение даёт «Executable doesn't exist». Скрим секции не менялся, поэтому у карточек 2 и 3 («Смета», «Монтаж») контраст заголовка остаётся ~2.3–2.8:1 — это осознанный выбор владельца, а не недосмотр.

In the code: прод-CSS — `www/styles/app.css` (`.pflow-card::after` — скрим, `.pflow-media`, `.pflow-body{color:color-mix(in oklab, var(--color-bg) 84%, transparent)}`); замер шёл на превью `design-os/product-plan/preview/process-steps/index.html` через `python3 -m http.server 8010 --directory <корень репо>`; локальные серверы после замеров гасить (`pkill -f "http.server 8010"`).
`www/images/direction-umniy-dom.jpg` удалён локально, но карточка «Умный дом» в `www/services/index.html` всё ещё ссылается на него. Коммит удаления без правки разметки даёт 404 на проде (сейчас файл там отдаётся, 200).

In the code: hero — `<img src="/images/hero-living-room.jpg">` в `www/index.html`, стиль `height: clamp(300px, 40dvh, 640px)` в `www/styles/app.css`; провенанс ассетов — `docs/references/landing-images-sources.md` (строка на новое hero отсутствует).
Если файл всё же решено удалить (например, под новое фото), правка `src`/`alt` карточки «Умный дом» должна идти тем же коммитом: прод сейчас отдаёт файл, но разметка на него завязана.

In the code: `www/services/index.html` (карточка «Умный дом», `src="/images/direction-umniy-dom.jpg"`), ассет `www/images/direction-umniy-dom.jpg`.
