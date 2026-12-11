// Витрина паттернов SSQ. Статус: educational — истина в живых страницах
// (docs/design-system/patterns.md), здесь же — изолированные экземпляры.
// Эталон: www/contacts/index.html (.btn-primary), www/index.html (.btn-light).

const primary = (label) => `
  <a href="#" class="btn btn-primary">${label}<span class="btn-arrow" aria-hidden="true">→</span></a>
`;

export default {
  title: "AYOCIN/Buttons",
  parameters: {
    docs: {
      description: {
        component:
          "Конверсионный пилл: fill --color-text (Espresso), текст --color-accent-contrast (Porcelain), радиус --radius-btn (20px, никогда 9999px), стрелка в правом кармане. Don't: скруглять до 9999px, добавлять тени, красить в статусные цвета.",
      },
    },
  },
  tags: ["autodocs"],
};

export const Primary = () => primary("Заказать бесплатный замер").trim();
export const PrimaryLong = () => primary("Рассчитать смету проекта").trim();

export const DoNotRounded9999 = {
  name: "Don't: радиус 9999px у кнопки",
  parameters: { docs: { description: { story: "Анти-пример: 9999px — только пиллы/теги, кнопки — 20px." } } },
  render: () => `
    <a href="#" class="btn" style="display:inline-flex;align-items:center;border-radius:9999px;background:var(--color-text);color:var(--color-accent-contrast);padding:.625rem 3.75rem .625rem 1.25rem;border:1px solid var(--color-text);text-decoration:none;">Заказать замер</a>
  `,
};

export const DoNotShadow = {
  name: "Don't: drop-shadow",
  parameters: { docs: { description: { story: "Анти-пример: глубина в AYOCIN создаётся полями цвета, не тенями." } } },
  render: () => `
    <a href="#" class="btn" style="display:inline-flex;align-items:center;border-radius:20px;background:var(--color-text);color:var(--color-accent-contrast);padding:.625rem 3.75rem .625rem 1.25rem;border:1px solid var(--color-text);text-decoration:none;box-shadow:0 8px 24px rgba(0,0,0,.35);">Заказать замер</a>
  `,
};
