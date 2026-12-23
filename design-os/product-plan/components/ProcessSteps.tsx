/**
 * Компонент секции «Как идёт работа» (process-steps, вариант 8 «фото-карточки
 * ч/б → цвет») — Design OS, ADR-011, ssq-design-screen. Витрина логики, не прод.
 * Спека: ../sections/process-steps/spec.md.
 *
 * Сетка 1 → 2 колонки, карточка min-height 256px: фото на hover раскрашивается
 * и приближается (только pointer-fine), заголовок уезжает вверх по буквам,
 * номер шага в правом верхнем углу. Сплит заголовка на буквы делает JS-остров
 * в проде; в компоненте разметка цельная — ролл без JS не нужен.
 */

import type { ProcessSectionData } from '../sections/process-steps/data-shape';

export default function ProcessSteps({ data }: { data: ProcessSectionData }) {
  return (
    <section class="band band-day mt-32" aria-labelledby="process-heading">
      <div class="shell">
        <h2 id="process-heading" data-anim>{data.heading}</h2>

        <ol class="pflow mt-10" data-pflow>
          {data.steps.map((step, i) => (
            <li key={step.id} class="pflow-card">
              <div class="pflow-media">
                <img
                  src={step.image.src}
                  alt={step.image.alt}
                  width={step.image.width}
                  height={step.image.height}
                  loading="lazy"
                />
              </div>
              <div class="pflow-body">
                <span class="pflow-num" aria-hidden="true">{i + 1}</span>
                <div class="pflow-bottom">
                  <h3 class="pflow-title" data-pflow-title>{step.title}</h3>
                  <p class="pflow-desc">{step.description}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
