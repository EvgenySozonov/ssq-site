// Контракты секции «Как идёт работа» (process-steps). Спека: spec.md в этой папке.
// Данные описывают UI-контракт, не бэкенд. Анимации — вне data-shape:
// CSS-переходы держат класс-слой app.css, сплит заголовка — gsap-anim.js.

export interface ProcessStepImage {
  /** Путь в www/images/ (JPG, kebab-case) */
  src: string;
  /** Alt-текст: что происходит на снимке (не дублирует заголовок шага) */
  alt: string;
  /** Ширина исходника — для width/height в разметке (CLS) */
  width: number;
  /** Высота исходника */
  height: number;
}

export interface ProcessStep {
  /** Стабильный id шага (якорного значения нет по спеке); строка '1'…'4' — индекс отображения */
  id: string;
  /** Заголовок шага (h3); сплитится на буквы для ролла */
  title: string;
  /** Описание шага (текст под заголовком) */
  description: string;
  /** Фото карточки: в натуральном цвете, на hover приближается */
  image: ProcessStepImage;
}

export interface ProcessSectionData {
  /** Заголовок секции (h2) */
  heading: string;
  /** Шаги в порядке прохождения; отображение 1…4 по индексу */
  steps: ProcessStep[];
}
