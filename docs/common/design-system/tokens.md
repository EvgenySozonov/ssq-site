# Токены — роли и a11y

Источники значений с 2026-12-11 — DTCG-файлы `design-os/tokens/*.json`; в
[../../www/styles/tokens.css](../../../www/styles/tokens.css) они попадают генерацией
(Style Dictionary; НЕ редактировать от руки). Здесь — только роли, соответствие референсу AYOCIN и
a11y-примечания. Названия токенов при смене темы не меняются.

## Цвета

| Токен | Роль | Референс AYOCIN |
|---|---|---|
| `--color-bg` | канва страницы, светлые карточки, текст на тёмных бандах | Porcelain Cream |
| `--color-surface` | вторичная тёплая поверхность (банды навигатора услуг) | Ivory Sand |
| `--color-text` | текст, тёмные кнопки-пиллы, hairline-правила | Espresso Ink |
| `--color-text-muted` | тёплый вторичный текст | **адаптация** (у референса нет); `#6f635a`, AA: 5,41:1 на `--color-bg`, 4,81:1 на `--color-surface` (до 2026-12-24 было 3,61/3,21 — ниже нормы) |
| `--color-line` | hairline-разделители и границы карточек | Parchment Border |
| `--color-accent` | конверсионный пилл, текст-акцент на креме | = Espresso Ink (сигнального цвета у темы нет) |
| `--color-accent-contrast` | текст на Espresso | Porcelain Cream на тёмном |
| `--color-wash-day` | широкая жёлтая секция-банд (Daylight Wash — **только широкими бандами**) | Daylight Wash |
| `--color-espresso-surface` | тёмный секционный банд/карточки | **адаптация**: Espresso Content Card — темнее ink (#2c2722) |
| `--color-danger` | функциональный цвет ошибок формы | **адаптация**, AA на крем (`#9c3324`) |

У референса есть Peach Wash `#fdc6b3`, Stone Haze `#cec1b2` и Sunlit Stone
Gradient — в коде сайта токенов нет (не реализованы); завести при первом
использовании, тогда же обновить эту строку.

## A11y-парность (проверялось при AA-адаптации 2026-11)

- текст на `--color-bg` / `--color-surface` — через `--color-text` / `--color-text-muted`
  (мuted и danger затемнены ради AA на креме)
- текст на `--color-espresso-surface` — только Porcelain (`--color-accent-contrast`),
  приглушённый — cream с прозрачностью
- wash-цвета — только широкими полями, они не несут текстовых ролей

## Радиусы

| Токен | Роль |
|---|---|
| `--radius-s` (10px) | карточки |
| `--radius-btn` (20px) | конверсионные кнопки — никогда не 9999px |
| `--radius-pill` (9999px) | только компактные пиллы/теги |
| inputs/табы | без токена — всегда 0px |

## Шрифты

| Токен | Роль |
|---|---|
| `--font-sans`, `--font-display` | Manrope 400/500 — подстановка референсного Systemia (полная кириллица); display никогда не жирнее 500 |
| `--font-num` | Azeret Mono 500 — **только цифры** (кириллицы в фонте нет) |
| `--font-mono` | системный mono-фоллбек Tailwind |

Подключение — `<link>` Google Fonts в head каждой страницы + preconnect.
Строго не `@import` в CSS: каркас Tailwind v4 глотал внешние `@import` при
сборке, Manrope терялся в проде (механика — в [ADR-006](../../adr/site/ADR-006-design-os.md)).

## Макет

| Токен | Роль |
|---|---|
| `--container` (1280px) | ширина контейнера `.shell` |
| `--gutter` (clamp(16px, 4vw, 64px)) | боковые поля страницы |

## --dur-micro и механика

`--dur-micro` (`0.12s`, [motion](../../../design-os/tokens/motion.json)) — первый
токен, добавленный по пайплайну Design OS (бывший неявный fallback в app.css).

## Остальное в tokens.css (не править от руки)

Остальной `@layer theme` (шкала `--text-*`/`--leading-*`, `--spacing`,
`--container-2xl/5xl`, `--default-*`) — механика, сгенерированная компилятором
Tailwind; utilities `app.css` ссылаются на неё по именам. Изменять
синхронно с классами, не как дизайн-значение.
