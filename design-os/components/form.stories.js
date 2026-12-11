// Эталон формы: www/contacts/index.html (.field, underline-input) — единственный
// живой экземпляр; здесь — изолированная витрина.

export default {
  title: "AYOCIN/Форма",
  parameters: {
    docs: {
      description: {
        component:
          "Espresso Underline Input: прозрачное поле, подчёркивание 1px, радиус 0, фокус темнит линию. Don't: скруглять поля, добавлять fill.",
      },
    },
  },
  tags: ["autodocs"],
};

const field = (label, placeholder) => `
  <div style="max-width:280px;width:100%;">
    <label style="display:block;font:500 12px/1.5 var(--font-sans);letter-spacing:.08em;text-transform:uppercase;color:var(--color-text-muted);">${label}</label>
    <input type="text" placeholder="${placeholder}" style="width:100%;background:transparent;border:0;border-bottom:1px solid var(--color-line);border-radius:0;padding:10px 0;font:400 1rem var(--font-sans);color:var(--color-text);outline:none;" />
  </div>
`;

export const UnderlineInput = () => field("Имя", "Как к вам обращаться").trim();
export const FieldGroup = () => `${field("Имя", "Как к вам обращаться")}${field("Телефон", "+7 (___) ___-__-__")}`.trim();

export const DoNotRoundedInput = {
  name: "Don't: скруглённое поле",
  parameters: { docs: { description: { story: "Анти-пример: радиусы у полей запрещены (0px)." } } },
  render: () => `
    <input type="text" placeholder="Исключение из системы" style="width:280px;background:var(--color-surface);border:1px solid var(--color-line);border-radius:10px;padding:10px 14px;font:400 1rem var(--font-sans);color:var(--color-text);" />
  `,
};

export const SmallPrint = () => `
  <p class="small-print" style="margin:0;">01 // Электромонтаж</p>
`;
