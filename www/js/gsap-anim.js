/* GSAP-остров тира A (решение 2026-12-23): hero-каскад + reveal секций.
   Маркеры разметки:
   data-anim-hero — элементы hero-каскада (только на главной);
   data-anim      — элемент-блок, появляется при входе во вьюпорт (batch+stagger).
   Инварианты: без JS контент виден; prefers-reduced-motion — анимаций нет;
   kpi-зоны (телефон шапки, навигация, footer) не анимируются; только
   transform/opacity — LCP и кликабельность CTA не страдают. */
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
            overwrite: true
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
})();
