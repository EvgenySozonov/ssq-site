# Оригиналы изображений — склад

Полноразмерные исходники, из которых получены файлы в `www/images/`. Сайт отдаётся
из `www/` ([vercel.json](../../vercel.json): `outputDirectory`), поэтому здесь ничего не публикуется
и не попадает в деплой.

| Файл | Размер | Что это | Куда идёт |
|---|---|---|---|
| [hero-living-room-full.jpg](hero-living-room-full.jpg) | 5824×3264, 4,7 МБ | 3D-визуализация кухни-гостиной с сенсорной панелью | hero главной: [hero-living-room.jpg](../../www/images/hero-living-room.jpg), 1920×1076 |
| [approach-smart-home-full.jpg](approach-smart-home-full.jpg) | 3584×5376, 4,9 МБ | 3D-визуализация кухни (портрет), та же серия, что hero | **архив**: в работе не используется — секцию «Один подрядчик» с 2026-12-24 занимает фото плана |
| [approach-plan-review-full.jpg](approach-plan-review-full.jpg) | 3952×3952, 5,3 МБ | фото: двое рассматривают план дома на стене | секция «Один подрядчик, две инженерии»: [approach-smart-home.jpg](../../www/images/approach-smart-home.jpg), 1200×900 |

## Как получены рабочие файлы

```bash
# hero: ширина 1920, качество 82
sips -Z 1920 -s format jpeg -s formatOptions 82 hero-living-room-full.jpg --out ../../www/images/hero-living-room.jpg

# подход: обрезка квадрата по центру до 4:3, затем 1200×900
sips -c 2964 3952 approach-plan-review-full.jpg --out /tmp/crop.jpg
sips -Z 1200 -s format jpeg -s formatOptions 82 /tmp/crop.jpg --out ../../www/images/approach-smart-home.jpg
```

Кадрирование 4:3 выбрано под окно секции (`aspect-ratio: 4/3`, `object-cover`) — оно совпадает
с тем, что показывал браузер до сжатия.

## Правила

- Сюда кладём только исходники для пересборки кадров; рабочие версии — в `www/images/`.
- Не ссылаться на этот каталог из HTML/CSS: файлы не обслуживаются сайтом.
- Источники и лицензии — [docs/references/landing-images-sources.md](../../docs/references/landing-images-sources.md).
