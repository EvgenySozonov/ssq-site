/**
 * Контракт данных: линии (lines.json), услуги направления (<line>.json),
 * прайс (pricing.json), контакты (site.json) + route-планы и единый формат цен.
 * Источники: .planning/codebase/ARCHITECTURE.md «Модель данных направлений»,
 * docs/specs/ssq-site-stack-design.md §3 (тест добавляемости), §4.1-§4.6.
 * Одна схема = валидация + тип (z.infer): потребители берут типы отсюда, вторых описаний нет.
 * Формат цены — только priceLabel (D-06/D-07): «от … ₽» c NBSP-разделителем тысяч,
 * «по смете» для 0/absence. Ноль клиентского JS вне ContactForm (DEC-react-deferred).
 */
import { z } from "zod";

/** Kebab-case латиницей — единственный допустимый вид слага (D-02). */
export const KEBAB = /^[a-z0-9-]+$/;

export const lineSchema = z.object({
  slug: z.string().regex(KEBAB, "slug — kebab-case, латиница"),
  title: z.string().min(1),
  tagline: z.string().min(1),
  order: z.number().int().min(1),
});

export const serviceSchema = z.object({
  slug: z.string().regex(KEBAB, "slug — kebab-case, латиница"),
  title: z.string().min(1),
  summary: z.string().min(1).max(199),
  /** 0 = «по смете»: цифра выводится только при > 0 (правило честного копирайтинга). */
  priceFrom: z.number().int().min(0).default(0),
  order: z.number().int().min(1),
  /** Пометка ориентира цены (D-05), вне UI: «ориентир до утверждения прайса владельцем». */
  note: z.string().optional(),
});

export type Line = z.infer<typeof lineSchema>;
export type Service = z.infer<typeof serviceSchema>;

/** Прайс-контракт §4.5: группы { group, items: [{ name, unit, priceFrom, note? }] }. */
export const pricingItemSchema = z.object({
  name: z.string().min(1),
  unit: z.string().min(1),
  priceFrom: z.number().int().min(0),
  note: z.string().optional(),
});
export const pricingSchema = z.array(
  z.object({ group: z.string().min(1), items: z.array(pricingItemSchema).min(1) }),
);

export type PricingItem = z.infer<typeof pricingItemSchema>;
export type PricingGroup = z.infer<typeof pricingSchema>[number];

/** Контакты §4.6 — только публичные факты; секреты (токены бота) остаются вне docroot. */
export const siteSchema = z.object({
  name: z.string().min(1),
  phone: z.string().min(1),
  phoneHref: z.string().startsWith("tel:"),
  endpoint: z.string().min(1),
  email: z.email(),
  address: z.string().min(1),
  workingHours: z.string().min(1),
  telegram: z.string().min(1),
});

export type SiteContact = z.infer<typeof siteSchema>;

/** Массивы с fail-fast уникальностью слага внутри одного файла (SC-3, superRefine + Set). */
const slugUnique = <T extends { slug: string }>(schema: z.ZodType<T>) =>
  z.array(schema).check((ctx) => {
    const seen = new Set<string>();
    for (const [index, item] of ctx.value.entries()) {
      if (seen.has(item.slug)) {
        ctx.issues.push({
          code: "custom",
          input: item.slug,
          message: `slug «${item.slug}» повторяется в массиве`,
          path: [index, "slug"],
        });
      }
      seen.add(item.slug);
    }
  });

export const linesSchema = slugUnique(lineSchema);
export const servicesSchema = slugUnique(serviceSchema);

/** «По смете» — единая метка отсутствующей цены (D-07). */
export const NO_PRICE = "по смете";

/** Единственное место форматирования цены: цена хранится целым числом (D-06). */
export const priceLabel = (priceFrom?: number): string =>
  priceFrom === undefined || priceFrom === 0
    ? NO_PRICE
    : `от ${priceFrom.toLocaleString("ru-RU")} ₽`;

/** Сортировка по order с детерминированным тай-брейком по title (localeCompare ru). */
export const byOrderAsc = <T extends { order: number; title: string }>(a: T, b: T): number =>
  a.order === b.order ? a.title.localeCompare(b.title, "ru") : a.order - b.order;

/** Маршрутная запись getStaticPaths: params — только строки (Pitfall 1). */
export type RouteEntry<T> = { params: Record<string, string>; props: T };

/** Route-план посадочных направлений: отсортированные entries c params.line = slug. */
export const buildLineRoutePlan = (lines: Line[]): RouteEntry<Line>[] =>
  [...lines].sort(byOrderAsc).map((line) => ({ params: { line: line.slug }, props: line }));

/**
 * Route-план страниц услуг: flatMap направлений поверх услуг из Map,
 * отсутствующая запись Map = пустой список маршрутов — пустые состояния не роняют сборку.
 */
export const buildServiceRoutePlan = (
  lines: Line[],
  servicesByLine: Map<string, Service[]>,
): RouteEntry<Service>[] =>
  buildLineRoutePlan(lines).flatMap(({ props: line }) =>
    (servicesByLine.get(line.slug) ?? []).sort(byOrderAsc).map((service) => ({
      params: { line: line.slug, service: service.slug },
      props: service,
    })),
  );

/**
 * Load-слой поверх схем (plan 01-02): import.meta.glob eager только по каталогу
 * services/. Тест добавляемости §3: новый файл <slug>.json подхватывается без правки кода.
 */
const lineModules = import.meta.glob("../data/services/*.json", { eager: true }) as Record<
  string,
  { default: unknown }
>;

/** Направления из lines.json, валидация linesSchema fail-fast, порядок byOrderAsc. */
export const getLines = (): Line[] => {
  const raw = lineModules["../data/services/lines.json"];
  if (!raw) {
    throw new Error("services/lines.json — нет файла направлений (glob не увидел lines.json)");
  }
  return [...linesSchema.parse(raw.default)].sort(byOrderAsc);
};

/**
 * Услуги направления по slug <line>.json из glob-результата.
 * Отсутствующий файл = пустой массив (не ошибка) — посадочная честно показывает состояние.
 */
export const getServices = (lineSlug: string): Service[] =>
  [...(servicesMap().get(lineSlug) ?? [])].sort(byOrderAsc);

/** Служебный lines.json отфильтровывается из карт услуг (Pitfall 3). */
function servicesMap(): Map<string, Service[]> {
  const map = new Map<string, Service[]>();
  for (const [key, mod] of Object.entries(lineModules)) {
    const slug = key.replace(/^.*\//, "").replace(/\.json$/, "");
    if (slug === "lines") {
      continue;
    }
    map.set(slug, servicesSchema.parse(mod.default).sort(byOrderAsc));
  }
  return map;
}

/** Route-планы страниц: чистые функции выше + live-данные (Pitfall 2 — логика вне page-файлов). */
export const getLineRoutePlan = (): RouteEntry<Line>[] => buildLineRoutePlan(getLines());

/** Обязательные направления каркаса: защита от опечатки в slug при правке lines.json. */
export const requireLineSlugs = (slugs: readonly string[] = ["elektromontazh", "umniy-dom"]): void => {
  const present = new Set(getLines().map((line) => line.slug));
  for (const slug of slugs) {
    if (!present.has(slug)) {
      throw new Error(`lines.json: отсутствует обязательное направление «${slug}»`);
    }
  }
};

export const getServiceRoutePlan = (): RouteEntry<Service>[] =>
  buildServiceRoutePlan(getLines(), servicesMap());
