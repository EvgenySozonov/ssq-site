/**
 * Инварианты контрактного слоя данных (vitest, qa.md глобальный чек № 3).
 * Три уровня: схемы (фикстуры), чистые route-функции (фикстуры), живые данные
 * (реальные JSON-файлы каталога src/data — как их увидит zod fail-fast при сборке).
 * Контракты: docs/specs/ssq-site-stack-design.md §3, §4.1-§4.6.
 */
import { describe, expect, it } from "vitest";
import pricingJson from "../data/pricing.json";
import siteJson from "../data/site.json";
import {
  byOrderAsc,
  buildLineRoutePlan,
  buildServiceRoutePlan,
  getLineRoutePlan,
  getLines,
  getServices,
  getServiceRoutePlan,
  lineSchema,
  linesSchema,
  priceLabel,
  pricingItemSchema,
  pricingSchema,
  requireLineSlugs,
  serviceSchema,
  servicesSchema,
  siteSchema,
} from "./data";
import type { Line, Service } from "./data";

/** Фикстуры схем и route-тестов — вне контрактов каталога src/data. */
const lineOf = (slug: string, order: number, title = "Т"): Line => ({ slug, title, tagline: "tg", order });
const serviceOf = (slug: string, order: number, title = "T"): Service => ({
  slug,
  title,
  summary: "s",
  priceFrom: 100,
  order,
});

describe("схемы (фикстуры)", () => {
  it("lineSchema отвергает слаг вне kebab-case", () => {
    expect(lineSchema.safeParse({ slug: "Умный дом", title: "x", tagline: "x", order: 1 }).success).toBe(
      false,
    );
  });

  it("serviceSchema: priceFrom по умолчанию 0 (по смете), -1 и 1.5 отвергаются, note опционально", () => {
    const base = { slug: "a", title: "t", summary: "s", order: 1 };
    expect(serviceSchema.parse(base).priceFrom).toBe(0);
    expect(serviceSchema.safeParse({ ...base, priceFrom: -1 }).success).toBe(false);
    expect(serviceSchema.safeParse({ ...base, priceFrom: 1.5 }).success).toBe(false);
    expect(serviceSchema.parse({ ...base, priceFrom: 700 }).priceFrom).toBe(700);
    expect(serviceSchema.safeParse({ ...base, note: "ориентир" }).success).toBe(true);
  });

  it("serviceSchema: summary длиннее 199 знаков отвергается", () => {
    const long = "а".repeat(200);
    expect(
      serviceSchema.safeParse({ slug: "a", title: "t", summary: long, order: 1 }).success,
    ).toBe(false);
  });

  it("linesSchema/servicesSchema: дубли слага отвергаются схемой (superRefine)", () => {
    expect(linesSchema.safeParse([lineOf("a", 1), lineOf("a", 2)]).success).toBe(false);
    expect(servicesSchema.safeParse([serviceOf("a", 1), serviceOf("a", 2)]).success).toBe(false);
  });

  it("siteSchema: 8 полей; phoneHref без tel:, кривой email, отсутствующее поле — отвергаются", () => {
    const base = {
      name: "Умный квадрат",
      phone: "+7 900 000-00-00",
      phoneHref: "tel:+79000000000",
      endpoint: "https://example.com/cgi-bin/contact.py",
      email: "mail@smart-square.ru",
      address: "Москва и область",
      workingHours: "Пн–Сб, 9:00–20:00",
      telegram: "t.me/smart-square",
    };
    expect(siteSchema.safeParse(base).success).toBe(true);
    expect(siteSchema.safeParse({ ...base, phoneHref: "+79000000000" }).success).toBe(false);
    expect(siteSchema.safeParse({ ...base, email: "не-почта" }).success).toBe(false);
    const incomplete = { ...base } as Record<string, unknown>;
    delete incomplete.address;
    expect(siteSchema.safeParse(incomplete).success).toBe(false);
  });

  it("pricingItemSchema: priceFrom int nonnegative; note опционально", () => {
    const base = { name: "Замена розетки", unit: "шт", priceFrom: 800 };
    expect(pricingItemSchema.safeParse(base).success).toBe(true);
    expect(pricingItemSchema.safeParse({ ...base, priceFrom: -1 }).success).toBe(false);
    expect(pricingItemSchema.safeParse({ ...base, priceFrom: 10.5 }).success).toBe(false);
  });
});

describe("priceLabel (D-06/D-07, единый формат цен)", () => {
  it("0 и отсутствие цены — «по смете», цифра никогда не выводится", () => {
    expect(priceLabel(undefined)).toBe("по смете");
    expect(priceLabel(0)).toBe("по смете");
  });
  it("цена — «от … ₽» с разделителем тысяч NBSP U+00A0", () => {
    expect(priceLabel(8000)).toBe("от 8 000 ₽");
    expect(priceLabel(120000)).toBe("от 120 000 ₽");
  });
});

describe("byOrderAsc — детерминированная сортировка (тай-брейк title, ru)", () => {
  it("сортирует по order, при равном order — по title localeCompare ru", () => {
    const input = [lineOf("b", 2, "Ббб"), lineOf("c", 2, "Ааа"), lineOf("a", 1)];
    expect([...input].sort(byOrderAsc).map((l) => l.slug)).toEqual(["a", "c", "b"]);
  });
});

describe("route-планы (чистые функции, тест добавляемости REQ-growth-extensibility)", () => {
  it("buildLineRoutePlan: params только строки, порядок по byOrderAsc", () => {
    const routes = buildLineRoutePlan([lineOf("solnechnye-paneli", 3), lineOf("elektromontazh", 1)]);
    expect(routes.map((r) => r.params.line).every((p) => typeof p === "string")).toBe(true);
    expect(routes.map((r) => r.params.line)).toEqual(["elektromontazh", "solnechnye-paneli"]);
  });

  it("тест добавляемости: третье направление даёт маршруты услуг без правки кода", () => {
    const lines = [lineOf("elektromontazh", 1), lineOf("solnechnye-paneli", 3)];
    const servicesByLine = new Map<string, Service[]>([
      ["solnechnye-paneli", [serviceOf("umnyy-holst", 1, "Холст")]],
    ]);
    const routes = buildServiceRoutePlan(lines, servicesByLine);
    expect(
      routes.some((r) => r.params.line === "solnechnye-paneli" && r.params.service === "umnyy-holst"),
    ).toBe(true);
  });

  it("Map без записи для направления — пустой список маршрутов, не ошибка", () => {
    expect(buildServiceRoutePlan([lineOf("solnechnye-paneli", 3)], new Map())).toEqual([]);
  });
});

describe("живые данные: lines.json и услуги направления", () => {
  it("getLines() — 2 записи, slugs каркаса, порядок byOrderAsc", () => {
    const lines = getLines();
    expect(lines).toHaveLength(2);
    expect(lines.map((l) => l.slug)).toEqual(["elektromontazh", "umniy-dom"]);
    expect(() => requireLineSlugs()).not.toThrow();
  });

  it("getServices(elektromontazh) — 5 услуг: kebab, уникальность, summary ≤ 199, order int", () => {
    const services = getServices("elektromontazh");
    expect(services).toHaveLength(5);
    for (const s of services) {
      expect(s.slug).toMatch(/^[a-z0-9-]+$/);
      expect(s.summary.length).toBeLessThanOrEqual(199);
      expect(Number.isInteger(s.order)).toBe(true);
      if (s.priceFrom > 0) expect(s.note).toContain("ориентир");
    }
    expect(new Set(services.map((s) => s.slug)).size).toBe(5);
  });

  it("getServices(umniy-dom) — 4 услуги, те же инварианты", () => {
    const services = getServices("umniy-dom");
    expect(services).toHaveLength(4);
    expect(new Set(services.map((s) => s.slug)).size).toBe(4);
    for (const s of services) {
      expect(s.slug).toMatch(/^[a-z0-9-]+$/);
      if (s.priceFrom > 0) expect(s.note).toContain("ориентир");
    }
  });

  it("getServices(solnechnye-paneli) — файл нет-такого: пустой массив, не ошибка", () => {
    expect(getServices("solnechnye-paneli")).toEqual([]);
  });

  it("glob-фильтр: ни в одном направлении нет услуги со slug lines", () => {
    for (const line of getLines()) {
      expect(getServices(line.slug).some((s) => s.slug === "lines")).toBe(false);
    }
  });

  it("getServiceRoutePlan() — 5 и 4 маршрутов услуг, params — строки", () => {
    const routes = getServiceRoutePlan();
    const byLine = (slug: string) => routes.filter((r) => r.params.line === slug);
    expect(byLine("elektromontazh")).toHaveLength(5);
    expect(byLine("umniy-dom")).toHaveLength(4);
    expect(routes.map((r) => [typeof r.params.line, typeof r.params.service]).flat().every((t) => t === "string")).toBe(
      true,
    );
  });

  it("getLineRoutePlan() соответствует /services/[line] getStaticPaths", () => {
    expect(getLineRoutePlan().map((r) => r.params.line)).toEqual(["elektromontazh", "umniy-dom"]);
  });
});

describe("живые данные: pricing.json и site.json", () => {
  it("pricing.json валиден pricingSchema; пометка «ориентир» у каждого item", () => {
    const groups = pricingSchema.parse(pricingJson);
    expect(groups.length).toBeGreaterThanOrEqual(2);
    for (const g of groups) {
      expect(g.items.length).toBeGreaterThanOrEqual(1);
      for (const item of g.items) expect(item.note).toContain("ориентир");
    }
  });

  it("site.json валиден siteSchema (8 полей §4.6), phoneHref tel:", () => {
    const site = siteSchema.parse(siteJson);
    expect(site.phoneHref.startsWith("tel:")).toBe(true);
    expect(Object.keys(siteJson).sort()).toEqual(
      ["address", "email", "endpoint", "name", "phone", "phoneHref", "telegram", "workingHours"],
    );
  });
});
