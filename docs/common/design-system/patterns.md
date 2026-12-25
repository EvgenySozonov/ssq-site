# Эталоны паттернов сайта

Каждый повторяющийся паттерн имеет **один файл-эталон**: правку сверять с ним,
в другие места переносить копированием, не по памяти. Найти все вхождения:
`grep -rln "<класс>" www --include=index.html`.

Карта класс-слоя и правил — [guidelines.md](guidelines.md) и [tokens.md](tokens.md).
Обязательная структура страниц принуждается контрактом anatomy ([`design-os/os.json`](../../../design-os/os.json)) — гейт lint-anatomy; осознанная перестановка секций = правка os.json + минорный бамп [CHANGELOG](../../../design-os/governance/CHANGELOG.md).

| Паттерн | Маркер в HTML | Эталон | Сверять |
|---|---|---|---|
| Hero с фото-доминантой | `.hero`, `.photo-frame` | [../../www/index.html](../../../www/index.html) | wash-фон, hairline-фото, Manrope не жирнее 500 |
| Навигатор направления «Что вы ищете?» + якоря `#<slug>` | `id="<услуга>"` | [../../www/services/elektromontazh/index.html](../../../www/services/elektromontazh/index.html) | surface-банд, 5 якорей услуг, CTA-пиллы |
| Секция-банд Daylight Wash | `.band-day` | [../../www/index.html](../../../www/index.html) («Как идёт работа») | wash только широким бандом, цифры Azeret Mono (`--font-num`) |
| Тёмный espresso-банд + CTA | `.band-espresso`, `.btn-light` | [../../www/index.html](../../../www/index.html) («Обсудим ваш проект?») | текст Porcelain/70, пилл-CTA cream |
| Рулированная смета | `.price-row` | [../../www/services/elektromontazh/index.html](../../../www/services/elektromontazh/index.html) | hairline-линии, цифры Manrope 500 tabular-nums, «по смете» без цифры |
| Карточка | `.card` | [../../www/services/index.html](../../../www/services/index.html) | радиус `--radius-s`, hairline-бордер, без теней |
| Конверсионная кнопка | `.btn-primary` | [../../www/contacts/index.html](../../../www/contacts/index.html) | пилл `--radius-btn`, стрелка-карман `::after` |
| Форма заявки | `data-contact-form`, `.field` | [../../www/contacts/index.html](../../../www/contacts/index.html) | underline-поля, honeypot, обязательный чекбокс ПДн — **единственный экземпляр формы** |
| FAQ-аккордеон | разметка FAQ | [../../www/contacts/index.html](../../../www/contacts/index.html) | статусы формы — [../ux-patterns.md](../ux-patterns.md) |
| Caps-мелочёвка «01 //» | `.small-print` | [../../www/index.html](../../../www/index.html) | caps 12px, muted |
| Цена услуги «по смете» | текст «по смете» | [../../www/services/elektromontazh/zamena-provodki/index.html](../../../www/services/elektromontazh/zamena-provodki/index.html) | без цифры до подтверждения цены (честный копирайтинг) |

Слепые пятна переписи 2026-12-09 (проверять grep'ом, не по памяти):
`.price-row` живут на главной и страницах направлений, но НЕ на страницах услуг;
`.hero`/`.band-*`/`.price-block` — только на главной; форма и эталон
`.btn-primary` — только на контактах.

Хедер/футер — общий для всех 16 страниц: правка только по всему набору,
расхождения = баг. Проверка:
`grep -rc "href=\"/services/elektromontazh/" www --include=index.html`
