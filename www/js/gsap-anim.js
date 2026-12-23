/* GSAP-остров тира A (решение 2026-12-23): hero-каскад + reveal секций.
   Маркеры разметки:
   data-anim-hero — элементы hero-каскада (только на главной);
   data-anim      — элемент-блок, появляется при входе во вьюпорт (batch+stagger).
   Инварианты: без JS контент виден; prefers-reduced-motion — анимаций нет;
   kpi-зоны (телефон шапки, навигация, footer) не анимируются; только
   transform/opacity — LCP и кликабельность CTA не страдают.
   Плюс сплит заголовков секции «Как идёт работа» под CSS-ролл букв
   (initProcessRoll, GSAP не использует). */
(function () {
  if (!window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);

  gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', function () {
    var heroEls = document.querySelectorAll('[data-anim-hero]');
    if (heroEls.length) {
      gsap.from(heroEls, {
        // from: сразу opacity 0 без visibility:hidden — кликабельность CTA с первого кадра
        opacity: 0,
        y: 20,
        duration: 0.8,
        ease: 'power2.out',
        stagger: 0.09,
        delay: 0.08
      });
    }

    var revealEls = document.querySelectorAll('[data-anim]');
    if (revealEls.length) {
      gsap.set(revealEls, { opacity: 0, y: 24 });
      var revealTriggers = ScrollTrigger.batch(revealEls, {
        start: 'top 85%',
        once: true,
        onEnter: function (batch) {
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: 'power2.out',
            stagger: 0.08,
            overwrite: 'auto'
          });
        }
      });
      // Якорный прыжок мимо секций (навигация/внешние ссылки):
      // элементы, чей триггер уже пройден, показываем без анимации.
      revealTriggers.forEach(function (t) {
        if (t.progress > 0) gsap.set(t.trigger, { opacity: 1, y: 0 });
      });
      window.addEventListener('load', function () { ScrollTrigger.refresh(); });
    }

  });

  initProcessRoll();

  /* Секция «Как идёт работа» (process-steps v8 «фото-карточки ч/б → цвет»,
     решение 2026-12-24, ADR-011): заголовок карточки сплитится на слова →
     буквы, каждая буква в контейнере с двумя копиями; на hover стопка уезжает
     вверх — переход и каскад держит CSS (--i = stagger), GSAP не нужен.
     Доступность: полный текст остаётся в aria-label, буквенные спаны скрыты
     от скринридеров. Без JS заголовок не сплитится — ролла нет, текст цел. */
  function initProcessRoll() {
    var titles = document.querySelectorAll('[data-pflow-title]');
    if (!titles.length) return;
    Array.prototype.slice.call(titles).forEach(function (title) {
      if (title.querySelector('.pflow-roll')) return;
      var text = title.textContent.replace(/\s+/g, ' ').trim();
      if (!text) return;
      var i = 0;
      var frag = document.createDocumentFragment();
      text.split(' ').forEach(function (word, wi) {
        if (wi) frag.appendChild(document.createTextNode(' '));
        var w = document.createElement('span');
        w.className = 'pflow-word';
        w.setAttribute('aria-hidden', 'true');
        Array.prototype.forEach.call(word, function (ch) {
          var box = document.createElement('span');
          box.className = 'pflow-letter';
          var roll = document.createElement('span');
          roll.className = 'pflow-roll';
          roll.style.setProperty('--i', i++);
          [ch, ch].forEach(function (copy) {
            var span = document.createElement('span');
            span.textContent = copy;
            roll.appendChild(span);
          });
          box.appendChild(roll);
          w.appendChild(box);
        });
        frag.appendChild(w);
      });
      title.setAttribute('aria-label', text);
      title.textContent = '';
      title.appendChild(frag);
    });
  }
})();
