// Данные секции «Как идёт работа».
// Тексты шагов — РЕАЛЬНЫЙ контент текущей секции главной (www/index.html #process),
// синхронизированы 2026-12-24. Не видоизменять без решения владельца; правки текстов
// синхронизировать с прод-страницей.
// Фото — CC0, провенанс: docs/references/landing-images-sources.md.

import type { ProcessSectionData } from './data-shape';

export const processSectionData: ProcessSectionData = {
  heading: 'Как идёт работа',
  steps: [
    {
      id: 'request',
      title: 'Заявка и осмотр',
      description:
        'Звоните или пишете. Обсуждаем задачу, приезжаем, замеряем, предлагаем решения.',
      image: {
        src: '/images/process-osmotr.jpg',
        alt: 'Инженер осматривает открытый электрощит',
        width: 960,
        height: 639,
      },
    },
    {
      id: 'estimate',
      title: 'Смета и договор',
      description:
        'Состав работ, материалы, цену и сроки фиксируем до старта. Смета не меняется без вашего решения.',
      image: {
        src: '/images/process-smeta.jpg',
        alt: 'Подписанный договор и смета на рабочем столе',
        width: 960,
        height: 640,
      },
    },
    {
      id: 'install',
      title: 'Монтаж',
      description:
        'Работаем по графику, стыкуемся с вашим ремонтом по дням, убираем за собой.',
      image: {
        src: '/images/process-montazh.jpg',
        alt: 'Руки электрика внутри электрощита при монтаже',
        width: 960,
        height: 640,
      },
    },
    {
      id: 'handover',
      title: 'Сдача',
      description:
        'Показываем, объясняем, настраиваем сценарии. Отдаём документы и протоколы тестов линий.',
      image: {
        src: '/images/process-sdacha.jpg',
        alt: 'Связка ключей в двери сданного объекта',
        width: 800,
        height: 500,
      },
    },
  ],
};
