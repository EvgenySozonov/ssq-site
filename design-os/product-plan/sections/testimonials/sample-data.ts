/**
 * SAMPLE, НЕ КОНТЕНТ.
 * Внимание: все отзывы ниже — вымышленные примеры для dry-run Design OS
 * (ADR-011). Реальных отзывов у компании нет; их добавляет только владелец.
 * По мере получения реальных отзывов этот файл заменяется настоящими данными
 * (или файл становится пустым массивом — секция скрывается).
 */

import type { TestimonialsSectionData, Testimonial } from './data-shape';

/** Sample-отзывы: 3 карточки, покрывают 3 типа scope и опциональность objectUrl. */
export const sampleTestimonial = (over: Partial<Testimonial> = {}): Testimonial => ({
  quote:
    'Заменили проводку в трёхкомнатной квартире под чистовой ремонт. Смету зафиксировали до старта, работу выполнили по плану, документы и протоколы тестов линий передали.',
  author: 'Анна К.',
  objectType: 'квартира',
  serviceScope: 'электромонтаж',
  date: 'сентябрь 2026',
  ...over,
});

/** Sample-данные секции: заполненное состояние. */
export const sampleTestimonialsSection: TestimonialsSectionData = {
  kicker: 'Отзывы',
  heading: 'Отзывы клиентов',
  items: [
    sampleTestimonial(),
    sampleTestimonial({
      quote:
        'Собрали щит и настроили умный дом в новостройке: свет, климат, сценарии. Обучили, как управлять, и остались на связи после сдачи.',
      author: 'Дмитрий С.',
      objectType: 'частный дом',
      serviceScope: 'электромонтаж + умный дом',
      date: 'октябрь 2026',
      objectUrl: '/services/umniy-dom/',
    }),
    sampleTestimonial({
      quote:
        'Установили умные реле и термостат: свет сценарно, температуру — с телефона. Без замены проводки, аккуратный монтаж.',
      author: 'Марина Л.',
      objectType: 'квартира',
      serviceScope: 'умный дом',
      date: 'ноябрь 2026',
    }),
  ],
  ctaLabel: 'Обсудим ваш проект?',
  ctaHref: '/contacts/',
};

/** Sample-данные секции: пустое состояние — по правилу секция НЕ рендерится. */
export const emptyTestimonialsSection: TestimonialsSectionData = {
  ...sampleTestimonialsSection,
  items: [],
};
