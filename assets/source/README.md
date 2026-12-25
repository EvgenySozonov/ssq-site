# Оригиналы изображений — склад

Полноразмерные исходники, из которых получены файлы в `www/images/`. Сайт отдаётся
из `www/` — это корень проекта Vercel ([www/vercel.json](../../www/vercel.json)), поэтому здесь ничего не публикуется
и не попадает в деплой.

| Файл | Размер | Что это | Куда идёт |
|---|---|---|---|
| [hero-living-room-full.jpg](hero-living-room-full.jpg) | 5824×3264, 4,7 МБ | 3D-визуализация кухни-гостиной с сенсорной панелью | hero главной: [hero-living-room.jpg](../../www/images/hero-living-room.jpg), 1920×1076 |
| [IMG_0706.HEIC](IMG_0706.HEIC) | 4032×3024, 3,5 МБ | фото со своего объекта: щит с модулями автоматизации | секция «Один подрядчик, две инженерии»: [approach-panel-automation.jpg](../../www/images/approach-panel-automation.jpg), 1200×900 |
| [approach-plan-review-full.jpg](approach-plan-review-full.jpg) | 3952×3952, 5,3 МБ | фото: двое рассматривают план дома на стене | секция «Обсудим ваш проект?»: [closing-plan-review.jpg](../../www/images/closing-plan-review.jpg), 1200×900 |

## Как получены рабочие файлы

```bash
# щит (HEIC → JPEG): ширина 1200, качество 70 — фоллбэк для браузеров без WebP
sips -s format jpeg -Z 1200 -s formatOptions 70 IMG_0706.HEIC --out ../../www/images/approach-panel-automation.jpg

# щит → WebP через libwebp (установлен в систему: brew install webp → cwebp 1.6.0)
cwebp -q 82 -m 6 -sharp_yuv ../../www/images/approach-panel-automation.jpg \
      -o ../../www/images/approach-panel-automation.webp
# Результат: 1200×900, 281 КБ (−42% к JPEG). sips писать webp не умеет;
# запасной путь без cwebp — canvas.toDataURL('image/webp', 0.82) в Chromium (даёт 294 КБ).

# hero: ширина 1920, качество 82
sips -Z 1920 -s format jpeg -s formatOptions 82 hero-living-room-full.jpg --out ../../www/images/hero-living-room.jpg

# подход: обрезка квадрата по центру до 4:3, затем 1200×900
sips -c 2964 3952 approach-plan-review-full.jpg --out /tmp/crop.jpg
sips -Z 1200 -s format jpeg -s formatOptions 82 /tmp/crop.jpg --out ../../www/images/closing-plan-review.jpg
```

Кадрирование 4:3 выбрано под окно секции (`aspect-ratio: 4/3`, `object-cover`) — оно совпадает
с тем, что показывал браузер до сжатия.

## Правила

- Сюда кладём только исходники для пересборки кадров; рабочие версии — в `www/images/`.
- Не ссылаться на этот каталог из HTML/CSS: файлы не обслуживаются сайтом.
- Источники и лицензии — [docs/site/references/landing-images-sources.md](../../docs/site/references/landing-images-sources.md).
