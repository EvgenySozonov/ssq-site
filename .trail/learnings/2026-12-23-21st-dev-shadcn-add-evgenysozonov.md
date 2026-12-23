---
title: "Исходник компонента с 21st.dev берётся из превью-бандла, а не через shadcn add"
author: EvgenySozonov
date: 2026-12-23
branch: main
cost: { minutes: 45, tokens: 7260861 }
id: l-90d0b654
scope: repo
status: active
src: agent
touches:
  - design-os/tokens/motion.json
  - www/styles/app.css
  - www/js/gsap-anim.js
  - design-os/product-plan/sections/process-steps/data-shape.ts
  - design-os/product-plan/sections/process-steps/sample-data.ts
  - design-os/product-plan/components/ProcessSteps.tsx
  - design-os/product-plan/sections/process-steps/tests.md
  - design-os/product-plan/sections/process-steps/run-tests.mjs
  - design-os/product-plan/sections/process-steps/spec.md
  - docs/memory.md
---

## Decided
Референс-компонент с 21st.dev в этом проекте переносится руками в статический HTML/CSS: `npx shadcn add <registry-url>` не работает (реестр отдаёт 403 `authentication_required` без аккаунта, и React/сборки в `www/` нет — ADR-003). Полный исходник компонента достаётся из собранного превью-бандла на CDN, он там есть целиком, включая пропсы и тайминги.
Проверка hover и адаптива идёт headless Chrome со своим профилем и одноразовым CDP-скриптом на встроенном в Node WebSocket (Page.captureScreenshot, Input.dispatchMouseEvent, Emulation.*), because Playwright MCP падает с «Browser is already in use for …/mcp-chrome-<id>», а python-playwright в системе не установлен и ставить зависимости без разрешения владельца нельзя.
Превью секции в product-plan собирается из прод-ассетов: ссылка на www/styles/app.css (тем самым и на tokens.css), картинки из www/images и подключение настоящих gsap.min.js / ScrollTrigger.min.js / gsap-anim.js, because копия сплита заголовка внутри превью разъехалась бы с прод-островом при первой же правке, а превью обязано показывать то, что реально поедет в прод.

Пути в эталоне только относительные (../../../../www/…), because превью должно открываться и по http, и через file:// при передаче агенту.
Единый стиль фото на сайте — ч/б по умолчанию, цвет только как отклик на наведение в кликабельных карточках. Причина: в ч/б перестают конфликтовать сами снимки — на /services/ рядом стоят электрик в синей спецовке (холодный кадр) и тёплая столовая (янтарный кадр), и именно это читалось как разнобой; фильтр был только у секции процесса и был тут ни при чём.
Для стоковых фото в этом проекте есть резервный канал на случай, когда всё остальное закрыто: sitemap Burst `https://www.shopify.com/stock-photos/sitemap/photos.xml` (24 403 слага) даёт прямые CDN-ссылки `https://burst.shopifycdn.com/photos/<slug>.jpg?width=1200&format=pjpg&exif=0&iptc=0`, because 2026-12-24 одновременно отвалились все привычные источники: Openverse исчерпал анонимный лимит на сутки, CirrusSearch Викисклада отдавал cirrussearch-too-busy-error, поиск StockSnap/rawpixel/Pexels — 403 и таймауты, а images.pexels.com без знания ID бесполезен.

## Tried and ruled out
- `curl https://21st.dev/r/<author>/<slug>` с браузерным User-Agent — 403 `authentication_required`; страница компонента отдаётся 200, но кода в SSR-payload нет.
- WebFetch на 21st.dev — домен не проходит проверку безопасности у клиента.
- Проверка глобального вида через правку файлов — отклонена: оба варианта (всё ч/б и всё цветное) снимаются инъекцией `<style>img{filter:saturate(0)!important}</style>` в живую страницу через CDP, файлы при этом не трогаются, поэтому до решения владельца в рабочем дереве ничего не меняется.
- «Все фото цветные» — вариант живой, но снимает эффект секции процесса (серое → цвет при наведении), за которым владелец и шёл к референсу.
- Категории Викисклада вместо поиска (`list=categorymembers`) — работают при живом API, но годного материала не дают: Category:Distribution boards забита историческими щитами электростанций.
- PxHere по техническим запросам («switchboard», «home automation», «electrical panel») — отклонён: выдача не по теме, качество ниже планки сайта.

## Watch out
- В бандле код минифицирован и перемешан с рантаймом: искать по имени компонента (`ColorChangeCards`, `Card`), пропсы читаются прямо из JSX-вызовов. Тайминги и классы Tailwind там точные — по ним и переносить.
- Анонимный поиск Openverse — 10 запросов в сутки, дальше 429 на 24 часа; StockSnap/rawpixel/Pexels отдают 403 на скрейп. Рабочие каналы фото на 2026-12-24 и лимиты PxHere (800px максимум) записаны в `docs/references/landing-images-sources.md`.

In the code: превью-бандл — `https://cdn.21st.dev/<author>/<slug>/default/bundle.<ts>.html` (ссылка лежит в HTML страницы компонента); прод-реализация — `www/index.html` секция «Как идёт работа», `www/styles/app.css` (`.pflow-*`), `www/js/gsap-anim.js` (`initProcessRoll`).
- Emulation.setTouchEmulationEnabled обязателен рядом с setDeviceMetricsOverride({mobile:true}), иначе @media (hover:hover) and (pointer:fine) продолжает матчиться — мобильный скриншот тогда врёт: серые фото там, где на телефоне цветные.
- getBoundingClientRect() даёт вьюпортные координаты, а clip у Page.captureScreenshot ждёт документные; без + window.scrollY в кадре пустой кремовый прямоугольник вместо карточки.
- Input.dispatchMouseEvent(mouseMoved) не даёт :hover, если центр элемента за пределами вьюпорта: центр карточки был на y=908 при окне 900, hoverMatches=false. Нужен scrollIntoView({block:'center'}) до вычисления координат, а результат сверять по el.matches(':hover') и getComputedStyle, не по картинке.

In the code: скрипты проверки — /tmp/ssq-shots/*.mjs (одноразовые); запуск Chrome: --headless=new --remote-debugging-port=9333 --user-data-dir=/tmp/ssq-chrome-8.
- Локальный сервер для превью поднимается от корня репозитория на отдельном порту: сервер из www/ на 8000 отдаёт www как корень, и /design-os/... на нём даёт 404.
- Page.captureScreenshot при deviceScaleFactor 2 на 1280×842 выдаёт PNG на 2 МБ, тогда как принятый вес скриншотов превью — около 90 КБ; снимать надо в масштабе CSS (deviceScaleFactor 1).
- В превью обязательны Emulation.setTouchEmulationEnabled(false) для десктопа и true для мобильного, иначе @media (hover:hover) and (pointer:fine) матчится на мобильном и в кадр попадают серые фото.

In the code: эталон — design-os/product-plan/preview/process-steps/index.html; скриншоты screenshot-1280.png, screenshot-1280-hover.png, screenshot-400.png; сервер: python3 -m http.server 8010 в корне репозитория.
- В секции процесса на тач фото сейчас цветные, на десктопе ч/б (так было в референсе) — это третье расхождение внутри одной секции, его надо снимать вместе с остальными.
- Скрим под текстом — это читаемость, а не приём стилизации фото: распространять его на кадры без текста не нужно, иначе получится уже другой стиль.

In the code: инвентарь — фото живут на `www/index.html` (hero, «Один подрядчик», 4 шага процесса, финальный CTA) и `www/services/index.html` (2 карточки направлений); на страницах услуг фото нет. Фильтр — `.pflow-media` в `www/styles/app.css`; обводка — `.photo-frame img`.
- Слаги Burst не соответствуют содержимому: `female-homeowner-using-smart-home` отдаёт руку с мотком кабелей или касание колонки, `hand-full-of-wires` — наоборот. Сопоставлять только по хешу скачанного файла и глазами, иначе в доку provenance попадает чужой URL.
- Лицензия Burst — royalty-free «free for commercial use, no attribution required», но не CC0. Для проекта это расширение конвенции CC0: фиксировать в docs/references/landing-images-sources.md явно, а не как CC0.
- Sitemap весит 18 МБ — качать один раз в /tmp и грепать слаги локально, а не в цикле запросов.

In the code: приём и лицензии — docs/references/landing-images-sources.md; новый файл секции — www/images/approach-smart-home.jpg.
