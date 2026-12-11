// Эталоны: www/services/index.html (.card), www/index.html (.band-*).

export default {
  title: "AYOCIN/Вёрстка",
  parameters: {
    docs: {
      description: {
        component:
          "Карточка: радиус --radius-s (10px), hairline-бордер --color-line, без теней. Банды: wash-цвета только широкими секционными полями, не бейджами.",
      },
    },
  },
  tags: ["autodocs"],
};

const cardInner = (title, lines) => `
  <div class="card" style="max-width:280px;padding:20px;background:var(--color-bg);border:1px solid var(--color-line);border-radius:var(--radius-s);">
    <p style="margin:0 0 12px;font-weight:500;">${title}</p>
    ${lines.map((l) => `<p style="margin:0 0 8px;font-size:.875rem;color:var(--color-text-muted);">${l}</p>`).join("")}
  </div>
`;

export const Card = () => cardInner("Разводка электрики", [
  "от 2 900 ₽",
  "Скрытый монтаж в штробах, от коробки до точки",
]).trim();

export const BandDay = () => `
  <section class="band band-day" style="padding:56px;">
    <div style="max-width:280px;">
      <p class="small-print" style="margin:0 0 12px;">01 //</p>
      <h3 style="margin:0;font-size:1.375rem;">Как идёт работа</h3>
      <p style="margin:12px 0 0;font-size:.875rem;color:var(--color-text-muted);">Заявка и осмотр — смета и договор — монтаж — сдача</p>
    </div>
  </section>
`;

export const BandEspresso = () => `
  <section class="band band-espresso" style="padding:56px;">
    <div style="max-width:320px;">
      <h3 style="margin:0 0 8px;font-size:1.875rem;">Обсудим ваш проект?</h3>
      <p style="margin:0 0 24px;color:rgba(252,246,236,.7);font-size:.875rem;">Начнём с бесплатного выезда и замера.</p>
      <a href="#" class="btn btn-light" style="display:inline-flex;align-items:center;gap:24px;border-radius:var(--radius-btn);background:var(--color-accent-contrast);color:var(--color-text);padding:.625rem 1.25rem;text-decoration:none;">Оставить заявку →</a>
    </div>
  </section>
`;

export const DoNotWashBadge = {
  name: "Don't: wash как бейдж",
  parameters: { docs: { description: { story: "Анти-пример: wash-цвет — широкая секция, не мелкий элемент." } } },
  render: () => `
    <span style="background:var(--color-wash-day);padding:4px 10px;border-radius:12px;font-size:12px;">бейдж на wash</span>
  `,
};
