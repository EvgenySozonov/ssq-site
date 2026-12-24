---
title: "Зум фото в «Как идёт работа» вернули: секция держится на приближении кадра"
author: EvgenySozonov
date: 2026-12-24
branch: main
cost: { minutes: 64, tokens: 15576088 }
id: l-ac02b6de
scope: repo
status: active
replaces: l-21e8edca
src: agent
touches:
  - docs/references/landing-images-sources.md
  - www/images/approach-smart-home.jpg
  - www/index.html
  - docs/design-system/guidelines.md
  - docs/memory.md
  - docs/reports/2026-12-24-hallmark-remediation-plan.md
  - www/styles/app.css
  - assets/source/README.md
  - design-os/product-plan/sections/process-steps/spec.md
  - design-os/product-plan/preview/process-steps/screenshot-1280-hover.png
---

## Decided
Владелец (2026-12-24, через час после обратного решения) вернул `scale(1.1)` у фото на hover. Итог механики секции: зум фото + ролл заголовка по буквам; смена цвета текста остаётся снятой. Гейт 11 Hallmark («один сигнал на элемент, обратная связь не на изображении») зафиксирован как осознанное исключение, а не как долг.
Владелец (2026-12-24) поставил в секцию «Один подрядчик, две инженерии» съёмку своего щита (`IMG_0706.HEIC`, 4032×3024) — Wiren Board 8, реле, дискретные входы на DIN-рейке. Это первый кадр на сайте, снятый на объекте, а не сток и не рендер; стоковый `hero-pendant-lights.jpg` удалён.
Владелец (2026-12-24) поставил libwebp (`brew install webp`, cwebp 1.6.0). Финальное кодирование фото щита — `cwebp -q 82 -m 6 -sharp_yuv`: 281 КБ против 485 КБ JPEG и 294 КБ у обходного canvas-пути. Разметка — `<picture>` с `<source type="image/webp">`, JPEG остаётся фоллбэком и не загружается современными браузерами.
Гейт аудита страниц (`npm run audit`) меряет контраст по пикселям: снимает страницу со скрытым текстом и сравнивает его цвет с фоном. Снимок — через CDP `Page.captureScreenshot` с `captureBeyondViewport` и `clip` по размеру документа: вьюпорт не меняется, координаты элементов совпадают с пикселями.

## Tried and ruled out
- Оставить только ролл заголовка (решение пакета 2) — отменено владельцем: без приближения карточка теряет «рассмотреть кадр», а ролл читается как случайная анимация текста.
- Возвращать заодно и смену цвета текста — отклонено: владелец просил только зум.
- Кадр 960 px (385 КБ) — отклонено: секция показывает картинку на 664 px, нужен запас на retina; взято 1200 px.
- q65/q75 на 1200 px — отклонено: 435 и 522 КБ, то есть разброс мал, а потери на мелкой текстуре проводов заметнее.
- WebP — не отклонено, а отложено: даст ~200 КБ без правок разметки, если владелец скажет.
- `sips -s format webp` — не работает: sips webp только читает, на запись выдаёт usage error.
- `canvas.toDataURL('image/webp', 0.82)` в Chromium — работало (294 КБ), но проигрывает cwebp 5% и не умеет `-sharp_yuv`.
- Один `<img src=...webp>` без фоллбэка — отклонено: `<picture>` ничего не стоит и оставляет JPEG для старых браузеров.
- `page.screenshot({ fullPage: true })` — отклонено: Playwright меняет высоту вьюпорта, `clamp(300px, 40dvh, 640px)` в hero пересчитывается, всё ниже съезжает. Замеры давали ложные 1:1 на кнопках и 3:1 на цифрах.
- Разбор `getComputedStyle().color` регуляркой — отклонено: цвет приходит в `oklab()`, регулярка берёт светлоту вместо канала. Резолвить цвет через canvas: закрасить им чёрный и белый, из двух замеров вывести альфу и sRGB.
- Сэмплить весь ббокс целиком — отклонено: скруглённые кнопки дают на углах фон страницы; нужна вставка 12% по ширине и 20% по высоте.
- Текст в контейнерах с `overflow:hidden` и высотой вдвое больше (ролл по буквам) — не мерить: две копии в одном боксе, координаты не соответствуют видимому штриху.

## Watch out
Зум обёрнут отдельным медиа-запросом `(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)` — под reduced-motion остаётся только ролл. Не переносите это правило обратно в общий hover-блок: тогда масштаб сработает и при выключенных анимациях. Скрим двухступенчатый, контраст под штрихами 5,9–7,8:1 — зум на него не влияет.

In the code: `www/styles/app.css` — `.pflow-media` (scale(1) + transition), блок `@media (hover:hover) and (pointer:fine)` (ролл), отдельный блок с `prefers-reduced-motion:no-preference` (зум); спека `design-os/product-plan/sections/process-steps/spec.md` — вариант 8d.
Фото детальное (провода, DIN-рейки), поэтому при 1200 px даже q70 даёт 485 КБ — вдвое тяжелее соседних. Не «оптимизируйте» его до 960 из общих соображений: потеряется смысл кадра. Стоковые фото сайта помечены как временные, а это фото — материал владельца, его не заменять.

In the code: `www/images/approach-panel-automation.jpg` (1200×900, q70), `<img>` в `www/index.html` (секция `aria-labelledby="approach"`), исходник `assets/source/IMG_0706.HEIC`, провенанс — `docs/references/landing-images-sources.md`.
Для детальных кадров с мелкой цветной текстурой (провода, DIN-рейки) включайте `-sharp_yuv`, иначе WebP «мылит» хроматические края. Качество ниже q78 на таком кадре уже заметно при зуме.

In the code: `www/images/approach-panel-automation.webp` (281 КБ) + `.jpg` (485 КБ), `<picture class="block">` в `www/index.html` (секция `aria-labelledby="approach"`), команды пересборки — `assets/source/README.md`.
`--color-text-muted` был 3,61:1 на креме и 3,21:1 на `--color-surface`, хотя токен-док утверждал «AA на крем». Стал `#6f635a` (5,41/4,81) — поэтому контраст теперь проходит. Порог ассета в гейте — 400 КБ, и JPEG-фоллбэки под `<picture>` тоже считаются: держите их ниже или переводите в WebP.

In the code: `page-audit.cjs` в `.claude/helpers/` (запуск `npm run audit` из `design-os/`), токен `textMuted` в `design-os/tokens/primitive.color.json`, `docs/qa.md` пункт 7, гейт в `design-os/os.json`.
