/**
 * Компонент секции «Отзывы клиентов» (Design OS, ADR-011, ssq-design-screen).
 * Витрина логики, не прод: продуктивные правки www/ не выполняются.
 * Классы сверены с класс-слоем www/styles/app.css (card / band / btn / shell).
 * Значения цветов/шрифтов — только токены AYOCIN (ADR-006), hex запрещён.
 */

import type { TestimonialsSectionData } from '../sections/testimonials/data-shape';

/** Пусто → секция не рендерится (главное правило спеки). */
export default function Testimonials({ data }: { data: TestimonialsSectionData }) {
  if (data.items.length === 0) return null;

  return (
    <section class="shell mt-32" aria-labelledby="testimonials-heading">
      {/* Головка секции: caps-мелочёвка + заголовок */}
      <div class="mb-12 max-w-[640px]">
        <p class="small-print">{data.kicker}</p>
        <h2 id="testimonials-heading" class="mt-2">{data.heading}</h2>
      </div>

      {/* Сетка карточек отзывов */}
      <ul class="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {data.items.map((t, i) => (
          <li key={i} class="card flex flex-col p-7 sm:p-8">
            <figure class="flex h-full flex-col">
              <blockquote class="text-lg leading-relaxed">
                <p>{t.quote}</p>
              </blockquote>
              <figcaption class="mt-auto pt-6">
                <p class="text-base font-medium">{t.author}</p>
                <p class="small-print mt-1">
                  {t.objectType} · {t.serviceScope} · {t.date}
                </p>
                {t.objectUrl ? (
                  <a
                    href={t.objectUrl}
                    class="mt-2 inline-block no-underline hover:text-accent motion-safe:transition-colors"
                  >
                    Смотреть объект
                  </a>
                ) : null}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>

      {/* CTA секции — как closing-блок главной */}
      <div class="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-8">
        <a href={data.ctaHref} class="btn btn-primary">{data.ctaLabel}</a>
      </div>
    </section>
  );
}
