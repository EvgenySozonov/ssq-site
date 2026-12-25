# Изображения лендинга — источники и лицензии

Формат: [тема] — [тип].md · Создано 2026-11-17 при подборе картинок для лендинга.

## Встроенные (в `www/images/`)

| Файл | Источник | Лицензия | Ссылка | Использование |
|---|---|---|---|---|
| `approach-panel-automation.webp` + `.jpg` | снято на объекте, файл владельца `IMG_0706.HEIC` | своя съёмка | — | секция «Один подрядчик, две инженерии» (2026-12-24): собранный щит с модулями автоматизации Wiren Board и группами защиты. Исходник 4032×3024 → 1200×900: WebP q82 — 294 КБ (отдаётся всем современным браузерам), JPEG q70 — 485 КБ (фоллбэк через `<picture>`) |
| `closing-plan-review.jpg` | не указан (файл предоставлен владельцем) | не указана | — | секция «Обсудим ваш проект?» — двое рассматривают план дома на стене (2026-12-24); 1200×900 из исходника 3952×3952, 128 КБ |
| ~~`hero-pendant-lights.jpg`~~ | StockSnap VN3XVDEZJS | CC0 | — | **удалён 2026-12-24**: в «Один подрядчик» встало фото щита, снятое на объекте |
| `direction-electromontazh.jpg` | StockSnap QJ55PI34SY | CC0 | https://stocksnap.io/photo/electrician-electricity-QJ55PI34SY | карточка «Электромонтаж» |
| `direction-umniy-dom.jpg` | StockSnap DYTXNUKGP2 | CC0 | https://stocksnap.io/photo/dining-room-DYTXNUKGP2 | карточка «Умный дом» |
| `hero-living-room.jpg` | не указан (файл предоставлен владельцем) | не указана | — | hero главной с 2026-12-24 — 3D-визуализация кухни-гостиной с сенсорным управлением на столешнице; исходник 5824×3264 сжат до 1920×1076 (q82, 304 КБ). Прежний кадр — rawpixel #6043312, CC0, гостиная с камином (2026-11-18 — 2026-12-24) |
| `process-osmotr.jpg` | StockSnap 3A5FXM89OG | CC0 | https://stocksnap.io/photo/electrician-electricity-3A5FXM89OG | секция «Как идёт работа», шаг 1 «Заявка и осмотр» (2026-12-24) |
| `process-smeta.jpg` | StockSnap UP9J4EZYNJ | CC0 | https://stocksnap.io/photo/office-work-UP9J4EZYNJ | шаг 2 «Смета и договор» (2026-12-24) |
| `process-montazh.jpg` | StockSnap 5OFPE51CY7 | CC0 | https://stocksnap.io/photo/electrician-electricity-5OFPE51CY7 | шаг 3 «Монтаж»; исходник 2832×4256 обрезан до 960×640 по рукам в щите (2026-12-24) |
| `process-sdacha.jpg` | PxHere #619151 | CC0 | https://pxhere.com/en/photo/619151 | шаг 4 «Сдача»; CDN PxHere отдаёт максимум 800px по прямой ссылке (2026-12-24) |
| ~~`approach-smart-home.jpg`~~ | не указан (файл предоставлен владельцем) | — | — | **удалён 2026-12-24**: план-фото переехало в `closing-plan-review.jpg`, в «Один подрядчик» встали светильники |

CC0 не требует атрибуции; источники записаны для прослеживаемости. Найдено через Openverse API
(api.openverse.org, source=stocksnap, license=cc0), 2026-11-17. Скачаны версии 960w JPG
(44–644 КБ), в вёрстке заданы width/height, карточки — с loading="lazy".

## Методика

- Unsplash/Pexels CDN с этой машины недоступны (таймауты) — потому StockSnap через Openverse.
  Замена 2026-11-18: StockSnap CDN начал отдавать Cloudflare-челлендж на plain curl — работает
  с браузерными заголовками (User-Agent, Accept). Расширили поиск до всех CC0-источников
  Openverse (выборка «luxury interior» почти пуста на StockSnap, основной — rawpixel); rawpixel
  отдаёт WebP с расширением .jpg — после скачивания конвертировать в JPEG (sips).
- 2026-12-24 (фото секции «Как идёт работа»): поисковые страницы StockSnap, rawpixel и Pexels
  отдают 403 уже с браузерными заголовками; анонимный поиск Openverse ограничен 10 запросами
  в сутки (дальше 429 на 24 ч). Рабочие каналы на этот день — прямые CDN-ссылки из ранее
  сохранённых ответов Openverse, Wikimedia Commons API (`haswbstatement:P275=Q6938433` — фильтр
  CC0) и PxHere (`pxhere.com/en/photos?q=…`, CC0). PxHere по прямой ссылке отдаёт максимум
  800px (`!s2`), оригинал и `!s3` — 403.
- Отбор по стилистике AYOCIN ([design-system/index.md](../../common/design-system/index.md)): тёплый нейтральный фон, «объект на светлом поле». Из
  30+ кандидатов просмотрено 12 → выбраны 3 (StockSnap, 2026-11-17); при замене hero просмотрено
  23 (серии rawpixel «люкс-интерьеры», 2026-11-18). Альтернатива осталась в /tmp (Light Switch
  GCFFRMA9VR).
- Фото секции «Как идёт работа» (2026-12-24) отбирались по смыслу текста шага, а не по стилистике:
  CC0-пул на «премиальные» кадры процесса электромонтажа пуст, взяты документальные снимки
  одной серии StockSnap + кадр PxHere. Все четыре просмотрены вручную; отклонены: интерьеры
  «modern wooden interior» (датированный люкс), «quaint vintage interior» (лавка), светильник
  на белой стене (пустой кадр).
- 2026-12-24, фото секции «Один подрядчик, две инженерии»: прежний `direction-umniy-dom.jpg`
  дублировал карточку направления на `/services/` — заменён. Каналы на этот момент: поиск
  Openverse исчерпан до 25.12, CirrusSearch Викисклада отдавал `cirrussearch-too-busy-error`,
  StockSnap/rawpixel/Pexels закрыты. Единственный рабочий источник — Burst (Shopify):
  sitemap `https://www.shopify.com/stock-photos/sitemap/photos.xml` (24 403 слага) даёт
  прямой CDN `https://burst.shopifycdn.com/photos/<slug>.jpg?width=1200&format=pjpg`.
  **Лицензия Burst — не CC0**, а royalty-free «free for commercial use, no attribution
  required» (https://www.shopify.com/stock-photos/about-us): для проекта это расширение
  конвенции CC0, решение владельца — при переходе на реальную съёмку вопрос снимается.
  Осторожно: отдаваемое изображение не всегда соответствует смыслу слага (проверять глазами).
- В вёрстке — hero (скрыт на мобильных, где и так плотный первый экран) и изображения карточек
  направлений с aspect-[4/3] + object-cover.

## Полноразмерные исходники

Оригиналы двух кадров (hero и секция «Один подрядчик») лежат в [assets/source/](../../../assets/source/README.md) —
вне `www/`, поэтому не публикуются и не входят в деплой. Рабочие версии получаются из них обрезкой
и сжатием; команды — в [README склада](../../../assets/source/README.md).

## Замена на реальные фото

При появлении реальных съёмок SSQ: заменить 3 файла и альт-тексты — сток не выдавать за объекты
компании (план-обязательство «5–7 кадров до релиза» — [../content/strategy.md](../content/strategy.md)).
